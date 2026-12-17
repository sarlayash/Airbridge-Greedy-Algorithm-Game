const prefix='airbridge-drone-',version=prefix+'2'
self.addEventListener('install',e=>e.waitUntil((async()=>{
 let c=await caches.open(version)
 await c.addAll(['./','index.html','icon.png','small.png','game.webmanifest','intro.mp4','qrcode.js','guide.js','runner.html','judge.jar','offline.html'])
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(let key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
 let hit=await (await caches.open(version)).match(e.request,{ignoreSearch:true})
 if(!hit)return fetch(e.request)
 let match=/^bytes=(\d+)-(\d*)$/.exec(e.request.headers.get('range')||'')
 if(match){let body=await hit.blob(),a=+match[1],b=Math.min(+match[2]||body.size-1,body.size-1)
 return new Response(body.slice(a,b+1),{status:206,headers:{'Content-Range':'bytes '+a+'-'+b+'/'+body.size,'Content-Type':body.type,'Content-Length':String(b-a+1),'Accept-Ranges':'bytes'}})}
 return hit
 })())
})

