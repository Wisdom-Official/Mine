/* registers this device for push reminders */
(()=>{const PUB='BGGShJSq0IkRAimlMC4y7V252dvcvS1hHzMBaiDmOLmGT3W0in1-ChAIO1RPBOCdZTO0sLqKdPlY2wQb0QlQFXY',URL_='https://nrnuklhfjvlhllqefjlh.supabase.co',KEY='sb_publishable_6SMs2Ku77kp2WT8MIAiKDw_1F2bzSWN';let done='';
async function reg(){try{
 if(!navigator.onLine||!('PushManager'in window)||Notification.permission!='granted')return;
 const{data:{session}}=await sb.auth.getSession();if(!session||done==session.user.id)return;
 const r=await navigator.serviceWorker.ready,raw=Uint8Array.from(atob(PUB.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 const s=await r.pushManager.getSubscription()||await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:raw});
 const x=await fetch(URL_+'/rest/v1/rpc/save_push',{method:'POST',headers:{apikey:KEY,authorization:'Bearer '+session.access_token,'content-type':'application/json'},body:JSON.stringify({s:s.toJSON()})});
 if(x.ok)done=session.user.id;else console.warn('push save',await x.text())}catch(e){console.warn('push',e)}}
document.addEventListener('click',async()=>{if(window.Notification&&Notification.permission=='default')await Notification.requestPermission();reg()});
addEventListener('online',reg);setInterval(reg,30000);setTimeout(reg,4000)})();
