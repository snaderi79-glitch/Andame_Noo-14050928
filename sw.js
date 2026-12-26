const CACHE='andamno-shell-v9';
const SHELL=['index.html','food-workbook.js','manifest.json','icon.svg','icon-192.webp','icon-512.webp'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(SHELL.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('andamno-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),scope=new URL(self.registration.scope);if(r.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
const path=u.pathname.slice(scope.pathname.length);if(!SHELL.includes(path)&&path!=='')return;
e.respondWith((async()=>{const c=await caches.open(CACHE),key=new URL(path||'index.html',scope);try{const x=await fetch(r,{cache:'no-cache'});if(x.ok)try{await c.put(key,x.clone());}catch{}return x;}catch{return (await c.match(key))||Response.error();}})());});
