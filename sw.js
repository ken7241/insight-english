const cache='insight-28c-'+self.registration.scope
const files=['./','./index.html','./questions.json?v=28c','./manifest.webmanifest','./icon.png']
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const store=await caches.open(cache)
 await store.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
 const store=await caches.open(cache)
 try{
 const res=await fetch(req,{cache:'no-cache'})
 if(res.ok)return res
 return await store.match(req)||res
 }catch(err){return await store.match(req)||(req.mode==='navigate'?await store.match('./index.html'):Response.error())}
 })())
})
