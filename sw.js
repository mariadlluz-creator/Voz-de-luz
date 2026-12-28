const CACHE='voz-de-luz-pwa-073-01',base=self.registration.scope;
const paths=['./index.html','./capture-worklet.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'].map(p=>new URL(p,base).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(paths.map(x=>new Request(x,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('voz-de-luz-pwa-')&&k!==CACHE)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||!r.url.startsWith(base))return;
  u.search='';u.hash='';
  const key=u.href===base?paths[0]:u.href;
  if(paths.includes(key))e.respondWith((async()=> (await (await caches.open(CACHE)).match(key))||fetch(r))());
});
