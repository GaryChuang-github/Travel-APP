const prefix='tabi:'+self.registration.scope+':',key=prefix+'2.2.1', files=['./','./index.html','./manifest.webmanifest']
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==location.origin||!files.some(f=>new URL(f,location.href).pathname===u.pathname))return
 e.respondWith(caches.open(key).then(async c=>{
 const cached=await c.match(e.request,{ignoreSearch:true})
 if(cached&&u.pathname.endsWith('.webmanifest'))return cached
 try{return await fetch(e.request,{cache:'no-cache'})}catch(err){if(cached)return cached;throw err}
 }))
}
