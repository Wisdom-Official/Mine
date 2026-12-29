/* DAYFLOW Deeds: ticks are daily_checks rows (key deed:<id>), so offline sync already covers them.
   Format: points|deed|source. Add new lines only at the END of a category (ids depend on position). */
(()=>{
const RAW={
'Prayer':`5|2 rakahs Sunnah before Fajr|M
8|12 daily Sunnah (Rawatib) rakahs|M
5|Duha prayer|BM
6|Witr prayer|BM
10|Tahajjud|M
3|Greeting the mosque (2 rakahs)|BM
4|2 rakahs after wudu|BM
10|Praying in congregation|BM
12|Isha and Fajr in congregation|M
5|Standing in the first row|BM
2|Straightening the rows|BM
4|Walking to the mosque|BM
4|Waiting for the next prayer|BM
3|Responding to the adhan|M
3|Dua after the adhan|B
5|Bathing for Jumuah|BM
6|Going early to Jumuah|BM
4|Listening silently to the khutbah|BM
3|Tasbih, tahmid, takbir 33 times after prayer|M
4|Istikhara prayer|B
10|Night prayer in Ramadan|BM
20|Standing in prayer on Laylatul Qadr|BM
10|Praying on time|BM
12|Guarding Fajr and Asr|BM
5|Voluntary prayer at home|BM
5|4 rakahs after Jumuah|M
4|Visiting the mosque morning or evening|BM
3|Walking calmly to prayer|BM
3|Saying Ameen with the imam|BM
8|Janazah prayer|BM
5|Eclipse prayer|BM
3|Sajdah of recitation|M`,
'Purity':`4|Performing wudu thoroughly|M
3|Shahada after wudu|M
3|Sleeping with wudu|BM
3|Using the miswak|BM
2|Fitrah care such as trimming nails|BM
2|Starting with the right side|BM
2|Washing hands after waking|BM
2|Wudu before sleeping in janabah|BM`,
'Dhikr & Dua':`5|SubhanAllahi wa bihamdihi, 100 times|BM
6|La ilaha illallahu wahdahu…, 100 times|BM
3|SubhanAllahi wa bihamdihi, SubhanAllahil Azim|BM
6|Sayyidul Istighfar|B
4|Seeking forgiveness 100 times|M
5|Salawat upon the Prophet ﷺ|M
3|La hawla wa la quwwata illa billah|BM
3|SubhanAllah, Alhamdulillah, La ilaha illallah, Allahu Akbar|M
2|Bismillah before eating|BM
2|Praising Allah after eating|M
4|Ayatul Kursi before sleep|B
4|The last 3 surahs before sleep|B
4|Tasbih 33, 33, 34 before sleep|BM
2|Dua on waking up|B
2|Dua before entering the toilet|BM
2|Saying Alhamdulillah after sneezing|B
2|Covering a yawn|M
2|Seeking refuge when stopping at a place|M
4|Dua for someone in their absence|M
3|Making more dua in sujood|M
6|Dua in the last third of the night|BM
2|Mentioning Allah when entering home|M
2|Dua when entering the mosque|M
3|Dua in times of distress|BM
3|Seeking refuge when angry|BM
2|Dua for travel|M
2|Asking Allah\'s bounty on hearing a rooster|BM
2|Covering vessels at night with Bismillah|BM
4|SubhanAllah 100 times|M
4|Inna lillahi at times of loss|M
3|Raditu billahi Rabba|M`,
'Quran':`5|Reciting the Quran|M
10|Learning or teaching the Quran|B
6|Reciting even when it is difficult|BM
3|Reciting Surah al-Ikhlas|B
5|Last 2 ayahs of al-Baqarah|BM
5|Reciting al-Baqarah at home|M
5|Memorising the first 10 ayahs of al-Kahf|M
6|Studying the Quran together|M
6|Revising your hifz|BM
5|Reciting Surah al-Fatiha|B
4|Reciting al-Falaq and an-Nas|M
3|Beautifying your recitation|B
4|Listening to the Quran|BM
6|Reciting al-Baqarah and Aal Imran|M`,
'Fasting & Hajj':`20|Fasting in Ramadan|BM
3|Eating suhur|BM
3|Breaking the fast promptly|BM
12|6 fasts of Shawwal|M
15|Fasting on the day of Arafah|M
12|Fasting on Ashura|M
8|Fasting on Monday|M
8|Fasting 3 days a month|BM
10|The fast of Dawud (AS)|BM
10|Good deeds in the first 10 days of Dhul Hijjah|B
20|Umrah|BM
20|An accepted Hajj|BM
8|Fasting in Shaban|BM
12|Fasting in Muharram|M
15|Itikaf|BM
15|Striving in the last 10 nights|BM
10|Zakat al-Fitr|BM
12|Udhiyah sacrifice|BM`,
'Charity':`20|Paying zakat|BM
10|Giving charity secretly|BM
5|Spending on your family|BM
8|Caring for an orphan|B
8|Helping widows and the poor|BM
5|Feeding others|BM
5|Giving water to an animal|BM
6|Planting a tree or crop|BM
15|Helping to build a mosque|BM
12|Ongoing charity|M
7|Giving relief to a debtor|M
6|Fulfilling someone's need|M
4|Giving a gift to a neighbour|BM
5|Lending something useful|B
10|Giving while healthy and in need of it|BM
3|Giving even half a date|BM
4|Helping someone load their luggage|BM
5|Helping someone with their work|BM`,
'Character':`15|Being good to your parents|BM
8|Keeping family ties|BM
6|Being good to neighbours|BM
5|Honouring a guest|BM
7|Treating your spouse well|M
6|Raising daughters well|BM
3|Speaking a good word|BM
2|Meeting others with a smile|M
3|Greeting with salam|BM
3|Returning the salam|BM
5|Visiting the sick|M
8|Following a funeral|BM
2|Replying to one who sneezes|B
3|Accepting an invitation|BM
4|Giving sincere advice|M
7|Controlling anger|B
8|Telling the truth|BM
8|Returning a trust|BM
4|Modesty (haya)|BM
5|Gentleness|M
7|Forgiving others|M
5|Humility|M
6|Covering others' faults|M
7|Guarding your tongue|B
6|Ending a quarrel within 3 days|BM
5|Judging fairly between two people|BM
3|Removing harm from the road|BM
7|Loving for others what you love for yourself|BM
4|Visiting a brother for Allah's sake|M
4|Mercy to children and animals|BM
7|Lowering your gaze|BM
8|Repaying debt well|B
4|Being lenient in dealings|B
7|Avoiding backbiting|M
6|Avoiding envy|BM
5|Avoiding suspicion|BM
7|Keeping promises|BM
2|Eating with the right hand|M
3|Not criticising food|BM
4|Sharing your food|BM
3|Not whispering to exclude a third person|BM
5|Making things easy for people|BM
7|Helping the oppressed|BM
5|Kindness to workers and servants|BM
4|Giving the road its rights|BM
3|Asking permission before entering|BM
5|Honouring your parents\' friends|M
7|Earning by your own hands|B`,
'Knowledge & Heart':`10|Purifying your intention|BM
8|Setting out to seek knowledge|M
5|Passing on an ayah you know|B
6|Guiding someone to good|M
10|Patience in hardship|BM
5|Gratitude for blessings|M
10|Repentance (tawbah)|M
3|Intending to do a good deed|BM
5|Keeping up a small deed regularly|BM
7|Thinking well of Allah|M
7|Loving others for Allah\'s sake|BM
10|Remembering Allah alone with tears|BM
5|Contentment|M`};
const SRC={B:'Bukhari',M:'Muslim',BM:'Bukhari & Muslim'};
const L=[];Object.entries(RAW).forEach(([c,t],i)=>t.split('\n').forEach((l,j)=>{const[p,n,s]=l.split('|');L.push({id:i+'-'+j,c,p:+p,n,s:SRC[s]})}));
const P=Object.fromEntries(L.map(d=>[d.id,d.p])),PR=['fajr','dhuhr','asr','maghrib','isha'],PRN=['Fajr','Dhuhr','Asr','Maghrib','Isha'];
let mine=new Set(),hzb={},hzn={},owner='',yPr=0,show=false,busy=false,cat=Object.keys(RAW)[0];
const paged=async(t,cols)=>{let out=[],f=0;for(;;){const{data,error}=await sb.from(t).select(cols).range(f,f+999);if(error)throw error;out=out.concat(data||[]);if(!data||data.length<1000)return out;f+=1000}};
async function sync(){
  if(busy||!U)return;busy=true;
  try{const[c,h]=await Promise.all([paged('daily_checks','check_date,key'),paged('ac_hifz','surah,ayahs')]);
    const y=await sb.from('prayer_logs').select('prayer').eq('log_date',addDay(today(),-1));if(y.error)throw y.error;yPr=(y.data||[]).length;
    mine=new Set(c.filter(x=>x.key.startsWith('deed:')).map(x=>x.check_date+'|'+x.key.slice(5)));
    hzb={};c.filter(x=>x.key.startsWith('hzd:')).forEach(x=>{const[,n,v]=x.key.split(':'),k=x.check_date+'|'+n;hzb[k]=Math.min(+v,hzb[k]??+v)});
    hzn=Object.fromEntries(h.map(x=>[x.surah,+x.ayahs||0]));owner=U.id+today()}catch(e){}
  busy=false}
/* every score is for today only; Hifz = ayahs added since the first change today */
const now=k=>k.startsWith(today()+'|');
const hzPts=()=>Object.entries(hzb).reduce((a,[k,b])=>a+(now(k)?Math.max(0,(hzn[k.split('|')[1]]||0)-b):0),0)*2;
const saveHz=hzSave;
hzSave=async(n,v)=>{const old=HZ[n]||0,k=today()+'|'+n;
  if(old==v)return; // redrawing a focused box fires 'change' a second timeif(owner!=U.id+today())await sync();
  await saveHz(n,v);if((HZ[n]||0)!=v)return;
  const gain=v-old;hzn[n]=v;
  if(gain>0)setTimeout(()=>toast(`Saved · +${gain} ${gain==1?'diamond':'diamonds'} · +${gain*2} points`));
  if(hzb[k]!=null){render();return}
  hzb[k]=old;
  const{error}=await sb.from('daily_checks').insert({check_date:today(),key:`hzd:${n}:${old}`});
  if(error){delete hzb[k];toast(error.message)}render()};
const quran=V.quran;
V.quran=()=>quran().replace('</h1>',`</h1>${HZR&&!HZE?`<div class="vault" style="position:static;margin-top:10px"><span class="gem"></span><b>${hzNew()}</b> from new ayahs today · +2 points each</div>`:''}`);
const dPts=()=>[...mine].filter(now).reduce((a,k)=>a+(P[k.split('|')[1]]||0),0);
const prPts=()=>D.pr.length*10;
const hzNew=()=>hzPts()/2;
const gems=()=>[...mine].filter(now).length+D.pr.length+hzNew();
const total=()=>dPts()+prPts()+hzPts();
/* yesterday: its deeds and prayers, plus ayahs between its first count and where today started */
const yTotal=()=>{const y=addDay(today(),-1);
  const d=[...mine].filter(k=>k.startsWith(y+'|')).reduce((a,k)=>a+(P[k.split('|')[1]]||0),0);
  const h=Object.entries(hzb).reduce((a,[k,b])=>{const[day,n]=k.split('|');return day==y?a+Math.max(0,(hzb[today()+'|'+n]??hzn[n]??0)-b):a},0)*2;
  return d+yPr*10+h};
const compare=()=>{const t=total(),y=yTotal(),d=t-y,m=Math.max(t,y,1);
  const bar=(l,v,c)=>`<div class="cmpr"><span>${l}</span><i><u class="${c}" style="width:${v/m*100}%"></u></i><b>${v}</b></div>`;
  return `<div class="cmp">${bar('Yesterday',y,'')}${bar('Today',t,'now')}<p class="${d>0?'up':d<0?'dn':''}">${d>0?`▲ ${d} more than yesterday`:d<0?`▼ ${-d} less than yesterday so far`:'Same as yesterday'}</p></div>`};

const EYE=off=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>${off?'<path d="M4 4l16 16"/>':''}</svg>`;
const card=()=>`<div class="hero2"><span class="gem big2"></span><div class="f"><small>Today’s points</small><b class="pts ${show?'':'hid'}">${show?total().toLocaleString():'0,000'}</b><small>${show?`Deeds ${dPts()} · Prayer ${prPts()} · Hifz ${hzPts()}`:'Locked for your privacy'}</small></div><button class="eye" data-a="dfeye" aria-label="Show or hide points">${EYE(show)}</button>${show?compare():''}</div>`;
const home=V.home,more=V.more;
V.home=()=>{if(U&&owner!=U.id+today())sync().then(()=>{if(owner&&tab=='home')render()});return home()+card()};
V.more=()=>more().replace(/<\/div>$/,`<button class="cd st" style="text-align:left;color:var(--t);font:inherit;cursor:pointer" data-a="go" data-v="deeds"><span style="color:#2f9fd6"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3 8 9l4 12 4-12-1-6"/></svg></span><b style="font-size:15px">Good Deeds</b></button></div>`);
const row=(on,a,v,n,sub,p)=>`<button class="deed ${on?'on':''}" data-a="${a}" data-v="${v}" aria-pressed="${on}"><i>${ic('ok')}</i><span><b>${n}</b><small>${sub}</small></span><em><span class="gem"></span>${p}</em></button>`;
let q='';
const filter=()=>document.querySelectorAll('#dlist .deed').forEach(e=>e.hidden=!e.textContent.toLowerCase().includes(q));
document.addEventListener('input',e=>{if(e.target.id!='dq')return;q=e.target.value.toLowerCase();filter()});
V.deeds=()=>{const t=today(),n=gems(),list=L.filter(d=>d.c==cat),done=list.filter(d=>mine.has(t+'|'+d.id)).length;
  setTimeout(()=>{filter();document.querySelector('.chips .sel')?.scrollIntoView({block:'nearest',inline:'center'})});
  return `<h1>Good Deeds</h1><p class="m">Small, consistent deeds, every day.</p>${card()}
  <div class="vault" id="dbox"><span class="gem"></span><b>${n}</b> ${n==1?'diamond':'diamonds'} collected today</div>
  <h2>Obligatory prayers</h2><div class="pray">${PR.map((x,i)=>`<button class="${D.pr.some(p=>p.prayer==x)?'on':''}" data-a="dfpr" data-v="${x}"><span class="gem"></span>${PRN[i]}<small>+10</small></button>`).join('')}</div>
  <button class="bt gh" style="width:100%" data-a="go" data-v="quran">Quran Hifz: +2 for every new ayah</button>
  <h2>Sunnah and good deeds</h2><input id="dq" class="in" type="search" placeholder="Search in this category" value="${esc(q)}">
  <div class="chips">${Object.keys(RAW).map(c=>`<button class="${c==cat?'sel':''}" data-a="dfcat" data-v="${c}">${c}</button>`).join('')}</div>
  <p class="m">${done} of ${list.length} done today</p><div class="bar2"><i style="width:${done/list.length*100}%"></i></div>
  <div id="dlist">${list.map(d=>row(mine.has(t+'|'+d.id),'dftick',d.id,d.n,d.s,d.p)).join('')}</div>
  <p class="m" style="text-align:center;margin-top:16px">Points are only for your personal tracking. The true reward is with Allah.<br>Deeds v17</p>`};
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
  if(!localStorage.df_pin){toast('Set a PIN in Settings first');return H.setpin()}
  const s=sheet(`<h2 style="margin-top:0">Enter your PIN</h2><input id="dpin" class="in" type="password" inputmode="numeric" maxlength="4">`);
  s.querySelector('#dpin').oninput=async e=>{const v=e.target.value;if(v.length<4)return;if(await sha(v)==localStorage.df_pin)open();else{e.target.value='';toast('Wrong PIN')}}}
H.dfeye=async()=>{
  if(show){show=false;return render()}
  if(!localStorage.df_bio)return askPin();
  try{const id=Uint8Array.from(atob(localStorage.df_bio),c=>c.charCodeAt(0));
    await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:'public-key',id,transports:['internal']}],userVerification:'required',timeout:60000}});
    await sync();open()}catch(e){askPin()}};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&show){show=false;if(tab=='home'||tab=='deeds')render()}});
document.head.insertAdjacentHTML('beforeend',`<style>
.gem{display:inline-block;width:16px;height:16px;flex:none;background:linear-gradient(135deg,#d9f7ff,#4cc3f0 50%,#1677b8);clip-path:polygon(25% 0,75% 0,100% 35%,50% 100%,0 35%)}
.fly{position:fixed;z-index:99;width:26px;height:26px;pointer-events:none}
.hero2{display:flex;align-items:center;gap:14px;margin:14px 0;padding:18px;border-radius:20px;background:linear-gradient(135deg,#0d3b4f,#12597a);color:#fff}
.hero2 small{display:block;opacity:.8;font-size:12px}.big2{width:40px;height:40px}
.pts{display:block;font-size:32px;font-variant-numeric:tabular-nums}.pts.hid{filter:blur(9px);user-select:none}
.eye{min-height:44px;padding:0 14px;border:1px solid #ffffff55;border-radius:12px;background:#ffffff1a;color:#fff;font:inherit}
.vault{position:sticky;top:env(safe-area-inset-top,0px);z-index:5;display:flex;gap:10px;align-items:center;justify-content:center;padding:14px;border-radius:16px;border:1.5px solid #4cc3f0;background:var(--bg,#f7f1e3);color:var(--t)}
.pray{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:10px}
.pray button{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 0;border:1px solid var(--b);border-radius:14px;background:none;color:var(--t);font:inherit;font-size:12px;font-weight:600}
.pray .gem{filter:grayscale(1);opacity:.35}.pray .on{border-color:#4cc3f0;background:#4cc3f022}.pray .on .gem{filter:none;opacity:1}
.chips{display:flex;gap:8px;overflow-x:auto;margin:10px 0;scrollbar-width:none}
.chips button{flex:none;min-height:40px;padding:0 16px;border-radius:99px;border:1px solid var(--b);background:none;color:var(--t);font:inherit}.chips .sel{background:#12597a;border-color:#12597a;color:#fff}
.bar2{height:6px;border-radius:9px;background:var(--b);overflow:hidden;margin:6px 0 12px}.bar2 i{display:block;height:100%;background:#4cc3f0}
.deed{display:flex;align-items:center;gap:12px;width:100%;margin-bottom:8px;padding:14px;border:1px solid var(--b);border-radius:16px;background:none;color:var(--t);font:inherit;text-align:left}
.deed[hidden]{display:none}.deed>i{display:grid;place-items:center;width:28px;height:28px;flex:none;border-radius:50%;border:2px solid var(--b);color:transparent}
.deed>i svg{width:16px;height:16px}.deed>span{flex:1}.deed small,.dnav small{display:block;opacity:.65;font-size:12px}
.deed em{display:flex;align-items:center;gap:5px;font-style:normal;font-weight:700}
.deed.on{border-color:#4cc3f0;background:#4cc3f018}.deed.on>i{background:#12597a;border-color:#12597a;color:#fff}
.dnav{display:flex;gap:14px;align-items:center;width:100%;text-align:left;color:var(--t);font:inherit}
.hero2{gap:12px;padding:14px 16px;border-radius:16px}.big2{width:28px;height:28px}.hero2 .f{flex:1;min-width:0}.hero2 small{font-size:11px;line-height:1.4}
.pts{font-size:24px;line-height:1.3}
.eye{display:grid;place-items:center;width:40px;height:40px;min-height:40px;padding:0;flex:none}.eye svg{width:20px;height:20px;margin:0}
.vault{padding:10px;border-radius:12px;font-size:13px;gap:6px}
.pray button{padding:8px 0;border-radius:12px;font-size:11px}.pray .gem{width:12px;height:12px}
.chips button{min-height:34px;padding:0 13px;font-size:13px}
.deed{gap:10px;padding:10px 12px;margin-bottom:6px;border-radius:12px}.deed>i{width:22px;height:22px}.deed>i svg{width:12px;height:12px;margin:0}
.deed>span{min-width:0}.deed b{display:block;font-size:14px;font-weight:600;line-height:1.35}.deed small{font-size:11px}
.deed em{justify-content:flex-end;min-width:40px;flex:none;font-size:13px}.deed em .gem{width:11px;height:11px}
.dnav{gap:12px;padding:14px}.dnav b{display:block}
.hero2{flex-wrap:wrap}.cmp{flex-basis:100%;border-top:1px solid #ffffff26;padding-top:10px}
.cmpr{display:grid;grid-template-columns:70px 1fr 36px;align-items:center;gap:8px;font-size:12px;margin-bottom:6px}.cmpr b{text-align:right;font-variant-numeric:tabular-nums}
.cmpr i{height:6px;border-radius:9px;background:#ffffff1f;overflow:hidden}.cmpr u{display:block;height:100%;background:#ffffff80}.cmpr u.now{background:#6fd6ff}
.cmp p{margin:8px 0 0;font-size:12px;font-weight:600}.cmp .up{color:#8ff0b5}.cmp .dn{color:#ffc58a}
</style>`);
if(U)render();
})();
