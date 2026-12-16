const version='lyra-pages-offline-6-1-v7'
const root=new URL('./',self.location.href).href
const files=[...Array.from({length:56},(_,i)=>'art/'+(i+1)+'.webp'),'index.html','lyra.webmanifest','manifest.webmanifest','lyra-180.png','lyra-192.png','lyra-512.png']
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 for(let i=0;i<files.length;i+=6)await Promise.all(files.slice(i,i+6).map(async file=>{
  const url=new URL(file,root).href
  const res=await fetch(file==='index.html'?root:url,{cache:'reload',credentials:'same-origin'})
  if(!res.ok||res.redirected)throw Error(file)
  if(file==='index.html'&&!(await res.clone().text()).includes('lyra-pages-offline-ready'))throw Error('wrong page')
  await cache.put(url,res)
 }))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('lyra-pages-offline-')&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url)
 if(req.method!=='GET'||u.origin!==self.location.origin)return
 const url=u.origin+u.pathname
 const file=(url===root||url===root+'motive/'||url===root+'motive'||url===root+'galerie/'||url===root+'galerie'||url===root+'atlas/'||url===root+'atlas'||url===root+'spielen/'||url===root+'spielen')?'index.html':files.find(f=>new URL(f,root).href===url)
 if(!file)return
 event.respondWith(caches.open(version).then(c=>c.match(new URL(file,root).href)).then(r=>r||fetch(req)))
})
