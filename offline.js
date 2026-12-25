/* DAYFLOW offline-first layer: wraps Supabase fetch */
(()=>{
const net=window.fetch.bind(window);
let db,sb,uid=null,busy=false,tries=0,timer,state='';
const open=new Promise((ok,no)=>{const r=indexedDB.open('dayflow-offline',1);r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('ops',{keyPath:'n',autoIncrement:true});d.createObjectStore('rows');d.createObjectStore('http')};r.onsuccess=()=>ok(db=r.result);r.onerror=()=>no(r.error)});
const tx=async(s,mode,fn)=>{await open;return new Promise((ok,no)=>{const t=db.transaction(s,mode),r=fn(t.objectStore(s));t.oncomplete=()=>ok(r&&r.result);t.onerror=t.onabort=()=>no(t.error)})};
const all=s=>tx(s,'readonly',o=>o.getAll());
const put=(s,v,k)=>tx(s,'readwrite',o=>k===undefined?o.put(v):o.put(v,k));
const del=(s,k)=>tx(s,'readwrite',o=>o.delete(k));
const sub=h=>{try{return JSON.parse(atob(h.get('authorization').split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).sub||null}catch(e){return null}};
const res=(b,s=200)=>new Response(s==204?null:JSON.stringify(b),{status:s,headers:{'content-type':'application/json'}});

/* PostgREST filters */
const SKIP=['select','order','limit','offset','on_conflict','columns'];
function test(row,u){for(const[k,v]of u.searchParams){if(SKIP.includes(k))continue;let[op,...a]=v.split('.'),neg=false;if(op=='not'){neg=true;op=a.shift()}a=a.join('.');const x=row[k],s=String(x);let r;
 const c=()=>typeof x=='number'?x-Number(a):s.localeCompare(a);
 if(op=='eq')r=s===a;else if(op=='neq')r=s!==a;else if(op=='is')r=a=='null'?x==null:s===a;else if(op=='in')r=a.slice(1,-1).split(',').map(y=>y.replace(/^"|"$/g,'')).includes(s);
 else if(x==null)r=false;else if(op=='gt')r=c()>0;else if(op=='gte')r=c()>=0;else if(op=='lt')r=c()<0;else if(op=='lte')r=c()<=0;else r=true;
 if(r===neg)return false}return true}
function shape(list,u){const o=u.searchParams.get('order');if(o){const p=o.split(',').map(x=>x.split('.'));list.sort((a,b)=>{for(const[k,d]of p){const x=a[k],y=b[k];if(x===y)continue;const c=x==null?1:y==null?-1:x>y?1:-1;return d=='desc'?-c:c}return 0})}const f=+u.searchParams.get('offset')||0,l=u.searchParams.get('limit');return list.slice(f,l?f+ +l:undefined)}

/* local row mirror */
const key=(t,r)=>uid+'|'+t+'|'+(r.id??JSON.stringify(r));
const rows=async t=>{const p=uid+'|'+t+'|';return(await tx('rows','readonly',o=>o.getAll(IDBKeyRange.bound(p,p+'\uffff'))))};
async function local(op){const u=new URL(op.url),t=op.table,have=await rows(t),out=[];
 if(op.method=='POST'){const cols=(u.searchParams.get('on_conflict')||'id').split(',');
  for(const b of [].concat(JSON.parse(op.body))){const old=have.find(r=>cols.every(c=>b[c]!==undefined&&String(r[c])===String(b[c])));const row={id:old?.id??'tmp-'+crypto.randomUUID(),created_at:new Date().toISOString(),...old,...b};await put('rows',row,key(t,row));out.push(row)}}
 else for(const r of have.filter(r=>test(r,u))){if(op.method=='DELETE')await del('rows',key(t,r));else{const row={...r,...JSON.parse(op.body)};await put('rows',row,key(t,row));out.push(row)}}
 return out}
function overlay(list,u,ops){for(const op of ops){const w=new URL(op.url);if(op.method=='POST'){for(const r of op.rows||[])if(test(r,u)){const i=list.findIndex(x=>x.id===r.id);i<0?list.push(r):list[i]={...list[i],...r}}}
 else if(op.method=='DELETE')list=list.filter(r=>!test(r,w));else list=list.map(r=>test(r,w)?{...r,...JSON.parse(op.body)}:r).filter(r=>test(r,u))}return list}

async function read(req,u,t){
 const one=req.headers.get('accept')?.includes('pgrst.object'),embed=(u.searchParams.get('select')||'').includes('(');
 const ck=uid+'|'+u.href;let list,srv;
 if(navigator.onLine)try{const c=new AbortController(),id=setTimeout(()=>c.abort(),8000);srv=await net(req.clone(),{signal:c.signal});clearTimeout(id)}catch(e){srv=null}
 if(srv&&srv.ok){const d=await srv.clone().json();await put('http',d,ck);list=[].concat(d||[]);
  if(!embed){const full=(u.searchParams.get('select')||'*')=='*';if(full){if(!one&&!u.searchParams.has('limit')&&!u.searchParams.has('offset')&&list.length<1000){const ids=new Set(list.map(r=>r.id));for(const r of await rows(t))if(test(r,u)&&!ids.has(r.id))await del('rows',key(t,r))}for(const r of list)await put('rows',r,key(t,r))}}}
 else if(srv&&srv.status<500&&srv.status!=401)return srv;
 const ops=(await all('ops')).filter(o=>o.uid===uid&&o.table==t);
 if(srv&&srv.ok){if(!ops.length)return srv}
 else{const known=await rows(t);list=!embed&&known.length?known.filter(r=>test(r,u)):[].concat(await tx('http','readonly',o=>o.get(ck))||[])}
 list=shape(overlay(list,u,ops),u);
 if(one)return list[0]?res(list[0]):res({code:'PGRST116',message:'Not available offline'},406);
 return res(list)}

async function write(req,u,t){
 const upsert=(req.headers.get('prefer')||'').includes('resolution='),headers=Object.fromEntries(req.headers);
 let body=await swap(await req.text());u=new URL(await swap(u.href));
 if(req.method=='POST'&&!upsert){const a=[].concat(JSON.parse(body)).map(r=>({id:crypto.randomUUID(),...r}));body=JSON.stringify(Array.isArray(JSON.parse(body))?a:a[0]);u.searchParams.delete('columns')}
 const op={uid,table:t,method:req.method,url:u.href,headers,body,at:Date.now()};
 if(req.method=='PATCH')op.base=(await rows(t)).find(r=>test(r,u))?.updated_at;
 op.rows=await local(op);
 await put('ops',op); /* durable before the app is told "saved" */
 show('saved');setTimeout(flush,300);
 if(!(headers.prefer||'').includes('return=representation'))return res(null,204);
 return res(headers.accept?.includes('pgrst.object')?op.rows[0]??null:op.rows,req.method=='POST'?201:200)}

async function upload(req,u){
 const h=Object.fromEntries(req.headers),type=h['content-type']||'';let form,blob;
 if(type.includes('multipart'))form=[...await req.formData()];else blob=await req.blob();
 if(form)delete h['content-type'];h['x-upsert']='true';
 await put('ops',{uid,table:'file',method:req.method,url:u.href,headers:h,form,blob,at:Date.now()});
 show('saved');setTimeout(flush,300);
 return res({Key:u.pathname.split('/object/')[1],Id:crypto.randomUUID()})}

async function dfFetch(input,init){
 const req=new Request(input,init),u=new URL(req.url),p=u.pathname;
 uid=sub(req.headers)||uid;
 const m=p.match(/^\/rest\/v1\/([^/]+)$/);
 try{
  if(m&&m[1]!='rpc'){if(req.method=='GET')return await read(req,u,m[1]);if(['POST','PATCH','DELETE'].includes(req.method))return await write(req,u,m[1])}
  if(p.startsWith('/storage/v1/object/')&&!/\/object\/(sign|list|public|info)\b/.test(p)&&['POST','PUT','DELETE'].includes(req.method))return await upload(req,u);
 }catch(e){console.error('offline layer',e);if(req.method!='GET')return res({message:'Could not save on this device: '+e.message},400)}
 return net(req)}

async function send(op){
 const{data:{session}}=await sb.auth.getSession();
 if(!session||session.user.id!==op.uid)throw new Error('wait');
 const h={...op.headers,authorization:'Bearer '+session.access_token};
 let body=op.body??op.blob;
 if(op.form){body=new FormData();for(const[k,v]of op.form)body.append(k,v)}
 const u=new URL(op.url);
 if(op.method=='PATCH'&&op.base){const c=await net(op.url,{headers:{...h,accept:'application/json',prefer:''}});if(c.ok){const s=(await c.json())[0];if(s?.updated_at&&s.updated_at!==op.base)return{fail:'Conflict: changed on another device'}}}
 if(op.method=='PATCH')h.prefer='return=representation';
 const temp=op.method=='POST'&&(op.rows||[]).some(x=>String(x.id).startsWith('tmp-'));
 if(temp){h.prefer=(h.prefer||'').replace(/,?return=\w+/,'')+',return=representation';h.accept='application/json';u.searchParams.delete('select')}
 let r=await net(u,{method:op.method,headers:h,body:op.method=='DELETE'&&!body?undefined:body});
 if(r.ok){if(temp)return{ids:[].concat(await r.json())};return{data:op.method=='PATCH'?await r.json():null}}
 let e=await r.json().catch(()=>({}));
 if(r.status>=500||[401,408,429].includes(r.status))throw new Error('retry');
 if(e.code=='23505'&&op.method=='POST'){const ids=[].concat(JSON.parse(op.body)).map(x=>x.id).filter(Boolean);if(ids.length){const c=await net(u.origin+u.pathname+'?select=id&id=in.('+ids+')',{headers:{...h,accept:'application/json'}});if(c.ok&&(await c.json()).length==ids.length)return{}}}
 if(e.code=='22P02'&&op.method=='POST'){const a=[].concat(JSON.parse(op.body)).map(({id,...x})=>x);h.prefer='return=representation';r=await net(u,{method:'POST',headers:{...h,accept:'application/json'},body:JSON.stringify(a)});if(r.ok)return{ids:await r.json()};e=await r.json().catch(()=>({}))}
 return{fail:e.message||'Error '+r.status}}

/* numeric-id tables: swap temporary ids for server ids */
async function remap(op,real){const map=(op.rows||[]).map((r,i)=>[String(r.id),real[i]?.id]).filter(([a,b])=>a.startsWith('tmp-')&&b!=null);
 for(const[a,b]of map)await put('http',String(b),'map|'+a);
 for(const o of await all('ops')){if(o.n==op.n)continue;let x=JSON.stringify(o);if(!map.some(([a])=>x.includes(a)))continue;for(const[a,b]of map)x=x.split(a).join(b);const y=JSON.parse(x);if(o.form)y.form=o.form;if(o.blob)y.blob=o.blob;await put('ops',y)}
 for(const r of op.rows||[])await del('rows',key(op.table,r));for(const r of real)await put('rows',r,key(op.table,r))}
async function swap(x){for(const a of new Set(x.match(/tmp-[0-9a-f-]{36}/g)||[])){const b=await tx('http','readonly',o=>o.get('map|'+a));if(b)x=x.split(a).join(b)}return x}

async function run(){
 if(!sb||!navigator.onLine)return show();
 const list=(await all('ops')).filter(o=>!o.fail);
 if(!list.length)return show();
 show('syncing');let done=0;
 for(const{n}of list){
  const op=await tx('ops','readonly',o=>o.get(n));if(!op)continue;
  try{const r=await send(op);
   if(r.fail){op.fail=r.fail;await put('ops',op);continue}
   if(r.ids)await remap(op,r.ids);
   if(r.data?.[0]?.updated_at)for(const o of await all('ops'))if(o.n!=n&&o.url==op.url&&o.base){o.base=r.data[0].updated_at;await put('ops',o)}
   await del('ops',n);done++;tries=0;
  }catch(e){clearTimeout(timer);timer=setTimeout(flush,Math.min(60000,2000*2**tries++));break}
 }
 show(done?'ok':'')}
async function flush(){if(busy)return;busy=true;try{navigator.locks?await navigator.locks.request('df-sync',run):await run()}finally{busy=false}}

let pill,hide,last='';
const CLOUD='<path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5z"/>';
const ICON={off:CLOUD+'<path d="M3 3l18 18"/>',sync:'<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 3v5h5M4 13a8 8 0 0 0 14.5 4.500L20 16M20 21v-5h-5"/>',ok:CLOUD+'<path d="M9 13l2 2 4-4"/>',bad:CLOUD+'<path d="M12 9.500v3.500M12 15.500v.01"/>'};
function place(){const b=document.querySelector('#app .bl2');
 if(b){const h=b.parentElement;if(pill.parentElement!==h)h.insertBefore(pill,h.querySelector('.ib'))}else if(pill.parentElement!==document.body)document.body.append(pill);
 pill.classList.toggle('in',!!b)}
async function show(s){
 if(!document.body)return;const q=await all('ops'),bad=q.filter(o=>o.fail).length,n=q.length;
 if(!pill){const css=document.createElement('style');css.textContent='#dfs{position:fixed;right:12px;top:calc(env(safe-area-inset-top,0px) + 10px);z-index:99;width:36px;height:36px;border-radius:50%;border:1px solid #0001;background:#fffdf7;box-shadow:0 2px 10px #0002;display:grid;place-items:center;padding:0}#dfs[hidden]{display:none}#dfs.in{position:relative;right:auto;top:auto;flex:none;margin-right:6px}#dfs svg{width:20px;height:20px}#dfs.sync svg{animation:dfr 1s linear infinite}#dfs b{position:absolute;right:-3px;bottom:-3px;min-width:16px;height:16px;border-radius:9px;background:currentColor;font:700 10px/16px system-ui}#dfs b span{color:#fff}@keyframes dfr{to{transform:rotate(360deg)}}';document.head.append(css);
  pill=document.createElement('button');pill.id='dfs';pill.onclick=async()=>{const f=(await all('ops')).filter(o=>o.fail);if(f.length&&window.confirm('Sync failed:\n'+f.map(o=>o.table+': '+o.fail).join('\n')+'\n\nRetry?')){for(const o of f){delete o.fail;delete o.base;await put('ops',o)}}else if(f.length&&window.confirm('Remove the failed change? It will NOT be saved to the server.')){for(const o of f){for(const r of o.rows||[])if(String(r.id).startsWith('tmp-'))await del('rows',key(o.table,r));await del('ops',o.n)}}else if(!f.length)window.alert(last);tries=0;flush()};document.body.append(pill);new MutationObserver(place).observe(document.getElementById('app'),{childList:true,subtree:true})}
 const[k,color,text]=!navigator.onLine?['off','#b45309',n?'Saved Locally · Waiting for Internet':'Offline']:s=='syncing'?['sync','#2563eb','Syncing']:bad?['bad','#be123c','Sync Failed']:n?['sync','#6d28d9','Saved Locally']:['ok','#047857','Synced Successfully'];
 last=text+(n?' ('+n+')':'');pill.title=last;pill.setAttribute('aria-label',last);pill.style.color=color;pill.classList.toggle('sync',s=='syncing');
 pill.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+ICON[k]+'</svg>'+(n?'<b><span>'+n+'</span></b>':'');
 pill.hidden=false;place();clearTimeout(hide);
 if(!n&&navigator.onLine)hide=setTimeout(()=>pill.hidden=true,2500)}

window.DF={fetch:dfFetch,init(c){sb=c;
 ['online','focus','pageshow'].forEach(e=>addEventListener(e,()=>{tries=0;flush()}));
 addEventListener('offline',()=>show());document.addEventListener('visibilitychange',()=>document.hidden||flush());
 setInterval(flush,20000);setTimeout(flush,1500);
 navigator.storage?.persist?.();
 if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js')}};
})();
