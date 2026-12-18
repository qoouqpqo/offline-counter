const CACHE='merch-offline-iphone-v3'
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(url=>c.add(new Request(url,{cache:'reload'}))))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
// Serve the installed application from local cache. Never forward API requests.
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 e.respondWith((async()=>{
 const c=await caches.open(CACHE)
 const cached=await c.match(e.request,{ignoreSearch:true})
 if(cached)return cached
 if(e.request.mode==='navigate')return c.match('./index.html')
 return new Response('',{status:404})
 })())
})
