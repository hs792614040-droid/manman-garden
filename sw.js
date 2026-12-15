// Install the application shell first. A slow illustration must not block offline help.
importScripts('./objects.js')
const scope=self.registration.scope
const release='2.2.1'
const key='manman-garden:'+scope+'v'+release
const shell=['index.html','base.css','garden.css','care.css','music.css','pages.css','travel.css','atelier.css',
 'icons.js','objects.js','core.js','care.js','travel.js','atelier.js','pages.js','music.js','garden.js']
const art=['art/cover.webp','art/grain.png','apple-touch-icon.png','icon-192.png','icon-512.png','manifest.webmanifest',
 ...gardenObjects.map(k=>'art/objects/'+k+'.webp'),'fonts/ZCOOLKuaiLe.ttf',
 ...['yard','snow','home','moon','lampnight','autumn','blossom'].map(k=>'art/'+k+'.webp')]
const url=f=>new URL(f,scope).href
const resources=new Set(art.map(url))
async function install(){
 const cache=await caches.open(key)
 await Promise.all(shell.map(async f=>{
  const res=await fetch(url(f)+'?release='+release,{cache:'reload'})
  if(!res.ok)throw Error(f)
  await cache.put(url(f),res)
 }))
 await self.skipWaiting()
}
self.addEventListener('install',e=>e.waitUntil(install()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const cache=await caches.open(key)
 for(const name of await caches.keys()){
  if(!name.startsWith('manman-garden:'+scope+'v')||name===key)continue
  const old=await caches.open(name)
  for(const file of resources){
   const hit=await old.match(file,{ignoreSearch:true})
   if(hit)await cache.put(file,hit)
  }
  await caches.delete(name)
 }
 await self.clients.claim()
})()))
let warming
async function warm(){
 const cache=await caches.open(key)
 const missing=[...resources]
 async function next(){
  while(missing.length){
   const file=missing.shift()
   try{
    if(await cache.match(file))continue
    const res=await fetch(file,{cache:'force-cache',priority:'low'})
    if(res.ok)await cache.put(file,res)
   }catch{/* Leave the file for the next visit. */}
  }
 }
 await Promise.all([next(),next(),next()])
}
self.addEventListener('message',e=>{
 if(e.data==='warm')e.waitUntil(warming||=(warm().finally(()=>{warming=null})))
})
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(scope))return
 const request=e.request
 const path=request.url.split('?')[0]
 const page=request.mode==='navigate'&&(path===scope||path===url('index.html'))
 e.respondWith((async()=>{
  const cache=await caches.open(key)
  const hit=await cache.match(page?url('index.html'):path)
  if(hit)return hit
  const result=await fetch(request)
  if(result.ok&&resources.has(path)){
   try{await cache.put(path,result.clone())}catch{}
  }
  return result
 })())
})
