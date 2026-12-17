const prefix='airbridge-drone-',version=prefix+'7'
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(['./','icon.png','small.png','game.webmanifest','qrcode.js','guide.js','runner.html','judge.jar','offline.html','apk-qr.png'].map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,scope=self.registration.scope
 if(req.method!=='GET'||!req.url.startsWith(scope))return
 event.respondWith((async()=>{
 const url=new URL(req.url)
 const key=url.pathname===new URL('index.html',scope).pathname?scope:req
 const cached=await (await caches.open(version)).match(key,{ignoreSearch:true})
 if(cached)return cached
 const res=await fetch(req)
 if(res.ok&&url.pathname.includes('/studio/')){try{await (await caches.open(version)).put(req,res.clone())}catch{}}
 return res
 })())
})
