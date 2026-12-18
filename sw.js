const base=self.registration.scope
const prefix='zhiyin-pipa:'+base+':', version=prefix+'f638cc04a7c72e'
const paths=["index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"].map(p=>new URL(p,base).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(paths.map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url)
 if(req.method!=='GET'||!url.href.startsWith(base))return
 url.search='';url.hash=''
 const target=url.href===base?paths[0]:url.href
 if(!paths.includes(target))return
 event.respondWith((async()=>{
 const cache=await caches.open(version)
 const hit=await cache.match(target)
 if(hit)return hit
 return fetch(req)
 })())
})
