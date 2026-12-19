const V='1.5.1';
const SHELL=['./lib/supabase.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png','./icons/maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open('hf-'+V).then(c=>Promise.all([c.addAll(SHELL),fetch('./',{cache:'no-store'}).then(r=>r.ok&&c.put('./',r))]).catch(()=>{})))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=='hf-'+V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='skipWaiting')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin!==location.origin){if(/cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(u.host))e.respondWith(caches.open('hf-'+V).then(c=>c.match(r).then(h=>h||fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}))));return}
  const html=r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html');
  if(html){const bust=u.pathname+(u.search?u.search+'&':'?')+'_hf='+Date.now();e.respondWith(fetch(bust,{cache:'no-store',credentials:'same-origin'}).catch(()=>fetch(r,{cache:'no-store'})).then(res=>{if(res.ok){const cp=res.clone();caches.open('hf-'+V).then(c=>c.put('./',cp))}return res}).catch(()=>caches.match('./').then(h=>h||caches.match(r))));return}
  e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open('hf-'+V).then(c=>c.put(r,cp))}return res})))});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={body:e.data&&e.data.text()}}
  e.waitUntil(self.registration.showNotification(d.title||'Hoquei Fantasy',{body:d.body||'',tag:d.tag||'hf',renotify:true,vibrate:[200,100,200],timestamp:Date.now(),icon:'./icons/icon-192.png',badge:'./icons/badge-96.png',data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if(c.url.startsWith(self.registration.scope)&&'focus' in c)return c.focus()}return clients.openWindow(url)}))});
