// سرویس‌ورکر اندام نو: آفلاین پایه + کش هوشمند
const C='andamno-v5',SHELL=['./','./index.html','./icon.svg','./manifest.json','./firebase-config.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||/firestore\.googleapis|identitytoolkit|securetoken/.test(u.host))return; // داده‌های زنده کش نشوند
 const same=u.origin===location.origin;
 e.respondWith(same
  ? fetch(r).then(x=>{const k=x.clone();caches.open(C).then(c=>c.put(r,k));return x}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))) // شبکه‌اول برای فایل‌های خودمان
  : caches.match(r).then(m=>{const f=fetch(r).then(x=>{const k=x.clone();caches.open(C).then(c=>c.put(r,k));return x}).catch(()=>m);return m||f})); // فونت و اسکریپت‌های CDN: اول کش
});
