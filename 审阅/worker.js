// The cache is private to this path. Never cache external publications or learner notes.
const prefix='emc-lab:'+self.registration.scope+':'
const name=prefix+'1798373858581'
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./index.html','./icon.svg','./manifest.webmanifest','./整改速查.html'])))
self.onfetch=e=>{
 const url=new URL(e.request.url)
 if(!url.href.startsWith(self.registration.scope)||e.request.method!=='GET')return
 e.respondWith(caches.open(name).then(async cache=>{
  const key=url.pathname===new URL(self.registration.scope).pathname?'./index.html':e.request
  return (await cache.match(key,{ignoreSearch:true}))||fetch(e.request)
 }))
}
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))))
