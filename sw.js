const prefix='airbridge-drone-',version=prefix+'8'
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(['./','icon.png','small.png','game.webmanifest','qrcode.js','guide.js','runner.html','judge.jar','offline.html','apk-qr.png','intro.mp4','intro-hi.mp4'].map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version){
  if(key===prefix+'7'){
   const old=await caches.open(key),fresh=await caches.open(version)
   for(const req of await old.keys())if(req.url.includes('/studio/')){
    try{const hit=await old.match(req);if(hit)await fresh.put(req,hit)}catch{}
   }
  }
  await caches.delete(key)
 }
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
