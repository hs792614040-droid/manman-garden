// Only enabled on secure Web hosts and localhost. The iPhone build reads its own bundled files.
const scope=self.registration.scope
const key='manman-garden:'+scope+'v2.2.0'
const files=['care.js','care.css','index.html','base.css','garden.css','pages.css','atelier.css','travel.css','icons.js','sprites.js','core.js','garden.js','pages.js','atelier.js','travel.js','apple-touch-icon.png','icon-192.png','icon-512.png','manifest.webmanifest','art/grain.png','art/home.webp','art/yard.webp','art/cover.webp','art/moon.webp','art/snow.webp','art/lampnight.webp','fonts/ZCOOLKuaiLe.ttf']
files.push('music.css','music.js','art/autumn.webp','art/blossom.webp')
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files.map(f=>new Request(new URL(f+'?release=2.2.0',scope),{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(names=>Promise.all(names.filter(k=>k.startsWith('manman-garden:'+scope+'v')&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(scope))return
 const page=e.request.mode==='navigate'
 e.respondWith(caches.open(key).then(async c=>{
  const req=page?'index.html':e.request
  const hit=await c.match(req,{ignoreSearch:true})
  if(hit)return hit
  return fetch(e.request)
 }))
})
