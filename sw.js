const CACHE='mc-deck-check-17';
const IMAGE_CACHE='mc-card-images-v1', MAX_IMAGES=50;
let writes=Promise.resolve();
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-192.png?v=0.14','./icon-512.png?v=0.14'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mc-deck-check-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
function queueWrite(fn){const job=writes.then(fn);writes=job.catch(()=>{});return job}
async function cardImage(request){
 let cache;try{cache=await caches.open(IMAGE_CACHE);const hit=await cache.match(request);if(hit)return hit}catch(e){}
 const response=await fetch(request);
 if(cache&&(response.ok||response.type==='opaque')){
  try{const copy=response.clone();await queueWrite(async()=>{await cache.put(request,copy);const keys=await cache.keys();for(const key of keys.slice(0,Math.max(0,keys.length-MAX_IMAGES)))await cache.delete(key)})}catch(e){}
 }
 return response
}
self.addEventListener('fetch',e=>{
 const request=e.request;if(request.method!=='GET')return;
 const url=new URL(request.url);
 // Card previews may live on either provider or its image CDN.
 if(request.destination==='image'&&url.protocol==='https:'&&url.origin!==self.location.origin){e.respondWith(cardImage(request));return}
 if(url.origin!==self.location.origin)return;
 if(request.mode==='navigate'){e.respondWith(fetch(request).catch(()=>caches.match('./index.html')));return}
 e.respondWith(caches.match(request).then(r=>r||fetch(request)))
});
self.addEventListener('message',e=>{
 const data=e.data;if(data?.type!=='evict-card-image'||typeof data.url!=='string')return;
 try{const url=new URL(data.url);if(url.protocol!=='https:'||url.origin===self.location.origin)return;
 e.waitUntil(queueWrite(async()=>{const cache=await caches.open(IMAGE_CACHE);await cache.delete(url.href)}).catch(()=>{}))}catch(err){}
});
