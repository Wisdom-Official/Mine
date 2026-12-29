/* DAYFLOW Deeds: ticks are daily_checks rows (key deed:<id>), so offline sync already covers them.
   Format: points|deed|source. Add new lines only at the END of a category (ids depend on position). */
(()=>{
const RAW={
'നിസ്കാരം':`5|സുബ്ഹിക്ക് മുമ്പുള്ള 2 റക്അത്ത് സുന്നത്ത്|M
8|ദിവസം 12 റക്അത്ത് റവാതിബ് സുന്നത്ത്|M
5|ളുഹാ നിസ്കാരം|BM
6|വിത്ർ|BM
10|തഹജ്ജുദ്|M
3|തഹിയ്യത്തുൽ മസ്ജിദ്|BM
4|വുളൂവിന് ശേഷം 2 റക്അത്ത്|BM
10|ജമാഅത്തായി നിസ്കാരം|BM
12|ഇശാഉം സുബ്ഹിയും ജമാഅത്തായി|M
5|ഒന്നാം സ്വഫ്ഫിൽ നിൽക്കൽ|BM
2|സ്വഫ്ഫ് ശരിയാക്കൽ|BM
4|പള്ളിയിലേക്ക് നടന്നു പോകൽ|BM
4|അടുത്ത നിസ്കാരം കാത്തിരിക്കൽ|BM
3|ബാങ്കിന് മറുപടി പറയൽ|M
3|ബാങ്കിന് ശേഷമുള്ള ദുആ|B
5|ജുമുഅക്ക് കുളിക്കൽ|BM
6|ജുമുഅക്ക് നേരത്തെ പോകൽ|BM
4|ഖുത്ബ നിശ്ശബ്ദമായി കേൾക്കൽ|BM
3|നിസ്കാര ശേഷം 33 വീതം തസ്ബീഹ്, ഹംദ്, തക്ബീർ|M
4|ഇസ്തിഖാറ നിസ്കാരം|B
10|റമളാനിലെ രാത്രി നിസ്കാരം|BM
20|ലൈലത്തുൽ ഖദ്റിൽ നിന്നു നിസ്കരിക്കൽ|BM`,
'ശുദ്ധി':`4|വുളൂ പൂർണമായി ചെയ്യൽ|M
3|വുളൂവിന് ശേഷം ശഹാദത്ത്|M
3|വുളൂവോടെ ഉറങ്ങൽ|BM
3|മിസ്‌വാക്ക് ചെയ്യൽ|BM
2|നഖം വെട്ടൽ പോലുള്ള ഫിത്റത്ത് കാര്യങ്ങൾ|BM`,
'ദിക്റും ദുആയും':`5|സുബ്ഹാനല്ലാഹി വ ബിഹംദിഹി 100 തവണ|BM
6|ലാ ഇലാഹ ഇല്ലല്ലാഹു വഹ്ദഹു… 100 തവണ|BM
3|സുബ്ഹാനല്ലാഹി വ ബിഹംദിഹി, സുബ്ഹാനല്ലാഹിൽ അളീം|BM
6|സയ്യിദുൽ ഇസ്തിഗ്ഫാർ|B
4|100 തവണ ഇസ്തിഗ്ഫാർ|M
5|നബി ﷺ യുടെ മേൽ സ്വലാത്ത്|M
3|ലാ ഹൗല വലാ ഖുവ്വത്ത ഇല്ലാ ബില്ലാഹ്|BM
3|സുബ്ഹാനല്ലാഹ്, അൽഹംദുലില്ലാഹ്, ലാ ഇലാഹ ഇല്ലല്ലാഹ്, അല്ലാഹു അക്ബർ|M
2|ഭക്ഷണത്തിന് മുമ്പ് ബിസ്മി|BM
2|ഭക്ഷണ ശേഷം ഹംദ്|M
4|ഉറങ്ങുമ്പോൾ ആയത്തുൽ കുർസി|B
4|ഉറങ്ങുമ്പോൾ 3 ഖുൽ സൂറത്തുകൾ|B
4|ഉറങ്ങുമ്പോൾ 33, 33, 34 ദിക്ർ|BM
2|ഉണരുമ്പോഴുള്ള ദുആ|B
2|ടോയ്‌ലറ്റിൽ കയറുമ്പോഴുള്ള ദുആ|BM
2|തുമ്മിയാൽ അൽഹംദുലില്ലാഹ്|B
2|കോട്ടുവാ വന്നാൽ വായ പൊത്തൽ|M
2|ഒരിടത്ത് ഇറങ്ങുമ്പോൾ അഊദു ബികലിമാതില്ലാഹ്…|M
4|സഹോദരന് വേണ്ടി അവനറിയാതെ ദുആ|M
3|സുജൂദിൽ ദുആ വർധിപ്പിക്കൽ|M
6|രാത്രിയുടെ അവസാന മൂന്നിലൊന്നിൽ ദുആ|BM`,
'ഖുർആൻ':`5|ഖുർആൻ പാരായണം|M
10|ഖുർആൻ പഠിക്കൽ / പഠിപ്പിക്കൽ|B
6|പ്രയാസത്തോടെയും ഖുർആൻ ഓതൽ|BM
3|സൂറത്തുൽ ഇഖ്‌ലാസ്|B
5|അൽ-ബഖറയുടെ അവസാന 2 ആയത്ത്|BM
5|വീട്ടിൽ സൂറത്തുൽ ബഖറ ഓതൽ|M
5|അൽ-കഹ്ഫിലെ ആദ്യ 10 ആയത്ത് ഹിഫ്ള്|M
6|ഒരുമിച്ചിരുന്ന് ഖുർആൻ പഠനം|M
6|ഹിഫ്ള് ആവർത്തിച്ച് നിലനിർത്തൽ|BM`,
'നോമ്പ്, ഹജ്ജ്':`20|റമളാൻ നോമ്പ്|BM
3|അത്താഴം കഴിക്കൽ|BM
3|നേരത്തെ നോമ്പ് തുറക്കൽ|BM
12|ശവ്വാലിലെ 6 നോമ്പ്|M
15|അറഫാ നോമ്പ്|M
12|ആശൂറാ നോമ്പ്|M
8|തിങ്കളാഴ്ച നോമ്പ്|M
8|മാസത്തിൽ 3 നോമ്പ്|BM
10|ദാവൂദ് നബി(അ)യുടെ നോമ്പ്|BM
10|ദുൽഹിജ്ജ ആദ്യ 10 ദിവസത്തെ സൽകർമ്മം|B
20|ഉംറ|BM
20|സ്വീകാര്യമായ ഹജ്ജ്|BM`,
'ദാനവും സഹായവും':`20|സകാത്ത്|BM
10|രഹസ്യമായ സ്വദഖ|BM
5|കുടുംബത്തിന് വേണ്ടി ചെലവഴിക്കൽ|BM
8|അനാഥ സംരക്ഷണം|B
8|വിധവകളെയും പാവങ്ങളെയും സഹായിക്കൽ|BM
5|ഭക്ഷണം നൽകൽ|BM
5|ജീവികൾക്ക് വെള്ളം കൊടുക്കൽ|BM
6|മരം നടൽ, കൃഷി|BM
15|പള്ളി നിർമാണത്തിൽ പങ്ക്|BM
12|നിലനിൽക്കുന്ന സ്വദഖ|M
7|കടക്കാരന് ആശ്വാസം നൽകൽ|M
6|സഹോദരന്റെ ആവശ്യം നിറവേറ്റൽ|M
4|അയൽക്കാർക്ക് സമ്മാനം|BM`,
'സ്വഭാവവും ബന്ധങ്ങളും':`15|മാതാപിതാക്കൾക്ക് നന്മ ചെയ്യൽ|BM
8|കുടുംബ ബന്ധം ചേർക്കൽ|BM
6|അയൽക്കാരനോട് നന്മ|BM
5|അതിഥിയെ ആദരിക്കൽ|BM
7|ഇണയോട് നല്ല പെരുമാറ്റം|M
6|പെൺമക്കളെ നന്നായി വളർത്തൽ|BM
3|നല്ല വാക്ക്|BM
2|പുഞ്ചിരിയോടെ കണ്ടുമുട്ടൽ|M
3|സലാം പറയൽ|BM
3|സലാം മടക്കൽ|BM
5|രോഗ സന്ദർശനം|M
8|ജനാസയെ പിന്തുടരൽ|BM
2|തുമ്മിയവന് മറുപടി|B
3|ക്ഷണം സ്വീകരിക്കൽ|BM
4|ഗുണകാംക്ഷയോടെ ഉപദേശം|M
7|ദേഷ്യം അടക്കൽ|B
8|സത്യം പറയൽ|BM
8|അമാനത്ത് തിരികെ നൽകൽ|BM
4|ലജ്ജ (ഹയാഅ്)|BM
5|സൗമ്യത|M
7|വിട്ടുവീഴ്ചയും മാപ്പും|M
5|വിനയം|M
6|മറ്റുള്ളവരുടെ കുറവുകൾ മറച്ചുവെക്കൽ|M
7|നാവ് സൂക്ഷിക്കൽ|B
6|പിണക്കം 3 ദിവസത്തിനകം തീർക്കൽ|BM
5|രണ്ടുപേർക്കിടയിൽ നീതിയോടെ തീർപ്പ്|BM
3|വഴിയിലെ തടസ്സം നീക്കൽ|BM
7|തനിക്ക് ഇഷ്ടമുള്ളത് സഹോദരനും ഇഷ്ടപ്പെടൽ|BM
4|അല്ലാഹുവിന് വേണ്ടി സഹോദരനെ സന്ദർശിക്കൽ|M
4|കുട്ടികളോടും ജീവികളോടും കരുണ|BM
7|ദൃഷ്ടി താഴ്ത്തൽ|BM
8|കടം നന്നായി വീട്ടൽ|B
4|ഇടപാടുകളിൽ വിട്ടുവീഴ്ച|B`,
'അറിവും ഹൃദയവും':`10|നിയ്യത്ത് ശുദ്ധമാക്കൽ|BM
8|അറിവ് തേടി പുറപ്പെടൽ|M
5|അറിഞ്ഞ ഒരു ആയത്ത് എത്തിക്കൽ|B
6|നന്മയിലേക്ക് വഴികാട്ടൽ|M
10|പ്രയാസത്തിൽ ക്ഷമ|BM
5|അനുഗ്രഹത്തിന് നന്ദി|M
10|തൗബ|M
3|നന്മ ചെയ്യാൻ ഉദ്ദേശിക്കൽ|BM
5|ചെറിയ അമൽ പതിവാക്കൽ|BM`};
const SRC={B:'ബുഖാരി',M:'മുസ്‌ലിം',BM:'ബുഖാരി, മുസ്‌ലിം'};
const L=[];Object.entries(RAW).forEach(([c,t],i)=>t.split('\n').forEach((l,j)=>{const[p,n,s]=l.split('|');L.push({id:i+'-'+j,c,p:+p,n,s:SRC[s]})}));
const P=Object.fromEntries(L.map(d=>[d.id,d.p])),PR=['fajr','dhuhr','asr','maghrib','isha'],PRN=['സുബ്ഹി','ളുഹർ','അസ്വർ','മഗ്‌രിബ്','ഇശാഅ്'];
let mine=new Set(),base=0,owner='',show=false,busy=false,cat=Object.keys(RAW)[0];
const paged=async(t,cols)=>{let out=[],f=0;for(;;){const{data,error}=await sb.from(t).select(cols).range(f,f+999);if(error)throw error;out=out.concat(data||[]);if(!data||data.length<1000)return out;f+=1000}};
async function sync(){
  if(busy||!U)return;busy=true;
  try{const[c,pr,h]=await Promise.all([paged('daily_checks','check_date,key'),paged('prayer_logs','log_date,prayer'),paged('ac_hifz','surah,ayahs')]);
    mine=new Set(c.filter(x=>x.key.startsWith('deed:')).map(x=>x.check_date+'|'+x.key.slice(5)));
    const old=pr.filter(x=>x.log_date!=today()).length;
    base=old*10+h.reduce((a,x)=>a+(+x.ayahs||0),0)*2;owner=U.id}catch(e){}
  busy=false}
const total=()=>base+D.pr.length*10+[...mine].reduce((a,k)=>a+(P[k.split('|')[1]]||0),0);
const card=()=>`<div class="cd rw dp"><span class="gem"></span><div class="f"><p class="m">ആകെ പോയിന്റ്</p><b class="pts ${show?'':'hid'}">${show?total():'0000'}</b></div><button class="ib" data-a="dfeye" aria-label="Show or hide points">${show?'🙈':'👁'}</button></div>`;
const home=V.home,more=V.more;
V.home=()=>{if(U&&owner!=U.id)sync().then(()=>{if(owner&&tab=='home')render()});return home()+card()};
V.more=()=>more()+`<button class="cd st" style="width:100%;text-align:left;color:var(--t);font:inherit" data-a="go" data-v="deeds"><span class="gem"></span><b style="display:block">Deeds</b></button>`;
const row=(on,a,v,n,sub,p)=>`<div class="cd rw"><button class="ck ${on?'on':''}" data-a="${a}" data-v="${v}">${ic('ok')}</button><div class="f"><b>${n}</b><div class="m">${sub}</div></div><b>+${p}</b></div>`;
V.deeds=()=>{const t=today(),n=[...mine].filter(k=>k.startsWith(t)).length+D.pr.length;
  return `<h1>Deeds</h1>${card()}<div class="box" id="dbox"><span class="gem"></span> ഇന്ന് ${n} ഡയമണ്ട്</div>
  <h2>ഫർള് നിസ്കാരം</h2>${PR.map((x,i)=>row(D.pr.some(p=>p.prayer==x),'dfpr',x,PRN[i],'ഫർള്',10)).join('')}
  <button class="bt gh" style="width:100%;margin:8px 0" data-a="go" data-v="quran">ഖുർആൻ ഹിഫ്ള്: ഓരോ ആയത്തിനും +2</button>
  <div class="chips">${Object.keys(RAW).map(c=>`<button class="bt sm ${c==cat?'':'gh'}" data-a="dfcat" data-v="${c}">${c}</button>`).join('')}</div>
  ${L.filter(d=>d.c==cat).map(d=>row(mine.has(t+'|'+d.id),'dftick',d.id,d.n,d.s,d.p)).join('')}
  <p class="m">പോയിന്റ് നിങ്ങളുടെ കണക്കിന് മാത്രം. പ്രതിഫലം അല്ലാഹുവിന്റെ അടുക്കലാണ്.</p>`};
LD.deeds=sync;
function fly(el){
  const b=$('#dbox');if(!b||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const a=el.getBoundingClientRect(),z=b.getBoundingClientRect(),g=document.createElement('span');
  g.className='gem fly';g.style.left=a.left+'px';g.style.top=a.top+'px';document.body.append(g);
  const x=z.left+24-a.left,y=z.top+12-a.top;
  g.animate([{transform:'scale(.3) rotate(45deg)'},{transform:`translate(${x/3}px,${y/3-70}px) scale(2.4) rotate(225deg)`,offset:.4},{transform:`translate(${x}px,${y}px) scale(1) rotate(405deg)`}],{duration:900,easing:'ease-in-out'}).onfinish=()=>{g.remove();$('#dbox')?.animate([{transform:'scale(1)'},{transform:'scale(1.08)'},{transform:'scale(1)'}],300)}}
H.dftick=async(id,el)=>{const d=today(),k=d+'|'+id,on=mine.has(k);
  if(!on)fly(el);on?mine.delete(k):mine.add(k);render();
  const r=on?await sb.from('daily_checks').delete().eq('check_date',d).eq('key','deed:'+id):await sb.from('daily_checks').insert({check_date:d,key:'deed:'+id});
  if(r.error){toast(r.error.message);await sync();render()}};
H.dfpr=(p,el)=>{if(!D.pr.some(x=>x.prayer==p))fly(el);H.pr(p);
  const on=D.pr.some(x=>x.prayer==p);el.classList.toggle('on',on);setTimeout(()=>{if(tab=='deeds')render()},950)};
H.dfcat=c=>{cat=c;render()};
const open=()=>{show=true;document.querySelector('.sh')?.remove();render()};
function askPin(){
  if(!localStorage.df_pin){toast('ആദ്യം Settings-ൽ PIN സെറ്റ് ചെയ്യുക');return H.setpin()}
  const s=sheet(`<h2 style="margin-top:0">PIN</h2><input id="dpin" class="in" type="password" inputmode="numeric" maxlength="4">`);
  s.querySelector('#dpin').oninput=async e=>{const v=e.target.value;if(v.length<4)return;if(await sha(v)==localStorage.df_pin)open();else{e.target.value='';toast('Wrong PIN')}}}
H.dfeye=async()=>{
  if(show){show=false;return render()}
  if(!localStorage.df_bio)return askPin();
  try{const id=Uint8Array.from(atob(localStorage.df_bio),c=>c.charCodeAt(0));
    await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:'public-key',id,transports:['internal']}],userVerification:'required',timeout:60000}});
    await sync();open()}catch(e){askPin()}};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&show){show=false;if(tab=='home'||tab=='deeds')render()}});
document.head.insertAdjacentHTML('beforeend',`<style>
.gem{display:inline-block;width:16px;height:16px;background:linear-gradient(135deg,#d9f7ff,#4cc3f0 50%,#1677b8);clip-path:polygon(25% 0,75% 0,100% 35%,50% 100%,0 35%)}
.fly{position:fixed;z-index:99;width:26px;height:26px;pointer-events:none}
.box{position:sticky;top:env(safe-area-inset-top,0px);z-index:5;margin:10px 0;padding:14px;border:2px dashed #4cc3f0;border-radius:14px;background:var(--bg,#f7f1e3);font-weight:700}
.pts{font-size:28px}.pts.hid{filter:blur(8px);user-select:none}
.chips{display:flex;gap:8px;overflow-x:auto;margin:12px 0}.chips button{flex:none}
</style>`);
if(U)render();
})();
