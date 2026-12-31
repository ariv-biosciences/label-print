// Ariv Label Print — online: always newest page (network first, 4 s timeout); offline: saved copy. Login pages never cached.
const C='ariv-label-print-v3-10';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(SHELL.map(u=>
  fetch(u,{redirect:'manual',cache:'reload'}).then(r=>{if(r.ok)return c.put(u,r)}).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/.auth'))return;
  const isNav=e.request.mode==='navigate';const key=isNav?'./index.html':e.request;
  e.respondWith(caches.open(C).then(async c=>{
    const net=fetch(e.request,{redirect:isNav?'manual':'follow',cache:'no-store'}).then(r=>{if(r.ok&&r.type==='basic'){c.put(key,r.clone());return r}return null}).catch(()=>null);
    const timeout=new Promise(res=>setTimeout(()=>res(null),4000));
    const fresh=await Promise.race([net,timeout]);
    if(fresh)return fresh;
    const hit=await c.match(key,{ignoreSearch:true});
    if(hit)return hit;
    return (await net)||new Response('Offline — open once online first.',{status:503});
  }));
});
