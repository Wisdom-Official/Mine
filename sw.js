const C='dayflow-v2',SHELL=['./','index.html','offline.js?v=2','manifest.webmanifest','icon-192.png','icon-512.png','https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 const own=u.origin==location.origin,lib=/jsdelivr|fonts\.(googleapis|gstatic)/.test(u.host);
 if(r.method!='GET'||!(own||lib))return;
 const fresh=()=>fetch(r,own?{cache:'no-cache'}:undefined).then(x=>{if(x.ok||x.type=='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x});
 e.respondWith(own?fresh().catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))):caches.match(r).then(m=>m||fresh()))});
self.addEventListener('notificationclick',e=>{e.notification.close();const go=e.notification.data?.go;e.waitUntil(clients.matchAll({type:'window'}).then(l=>{if(l[0]){l[0].postMessage({go});return l[0].focus()}return clients.openWindow('./')}))});
