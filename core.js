(function(){
'use strict'
const $=s=>document.querySelector(s), app=$('#app'), layer=$('#pages'), routes={}, stack=[]
const G=window.G={app,$,s:null,calm:false}
G.id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,10)
G.esc=s=>String(s??'').replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]))
G.icon=(k,w=24)=>`<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${window.ICONS[k]||window.ICONS.leaf}</svg>`
G.asset=k=>window.SPRITES[k]||''
G.postcard=k=>location.protocol==='file:'?G.asset(k):'art/objects/'+k+'.webp'
G.pic=(k,w=56)=>`<img class="pic pic-${k}" src="${G.asset(k)}" draggable="false" alt="" width="${w}" height="${w}">`
let toastTimer,dispose
G.toast=(msg,ms=2450)=>{
 if(G.calm)return
 const t=$('#toast')
 clearTimeout(toastTimer); t.textContent=msg;t.hidden=false
 toastTimer=setTimeout(()=>t.hidden=true,ms)
}
G.log=text=>{G.s.events.unshift({text,createdAt:Date.now()});if(G.s.events.length>500)G.s.events.length=500}
G.day=(d=new Date())=>[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')
G.defaults=()=>({version:1,weekly:true,name:'阿禾',createdAt:Date.now(),clovers:28,tutorial:'discover',lastDay:G.day(),inv:{waffle:1},trip:null,bag:{},notify:false,
 artworks:[],stories:[],events:[],exercises:{},plants:{},harvested:0,season:'auto',theme:'auto',vol:30,muted:false,ambience:'off',reduce:!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,scale:100,decor:'',scene:'yard'})
let db,offline=false
const storageKey='manman-courtyard-1'
const getDB=()=>new Promise((res,rej)=>{
 const r=indexedDB.open(storageKey,1)
 r.onupgradeneeded=()=>r.result.createObjectStore('garden')
 r.onsuccess=()=>res(r.result);r.onerror=rej
})
// Keep image bytes out of frequent progress writes, in the same atomic transaction.
let media=new Map(),revision=0,activeWrite=null,pending=false
function transact(write=false){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('garden',write?'readwrite':'readonly'),store=tx.objectStore('garden')
  const req=store.get('state'),next=new Map()
  let state,conflict=false
  req.onsuccess=()=>{
   state=req.result
   if(!write){
    revision=state?.writeRevision||0
    for(const item of state?.artworks||[]){
     if(!item.mediaRef)continue
     const r=store.get('art:'+item.id)
     r.onsuccess=()=>{
      if(!r.result){tx.abort();return}
      Object.assign(item,r.result);delete item.mediaRef;next.set(item.id,r.result)
     }
    }
    return
   }
   if((state?.writeRevision||0)!==revision){conflict=true;tx.abort();return}
   const artworks=G.s.artworks.map(({image,design,...item})=>{
    if(!image&&!design)return item
    const prev=media.get(item.id)
    const data={image,design}
    if(!prev||prev.image!==image||prev.design!==design)store.put(data,'art:'+item.id)
    next.set(item.id,data)
    return {...item,mediaRef:true}
   })
   for(const id of media.keys())if(!next.has(id))store.delete('art:'+id)
   store.put({...G.s,artworks,writeRevision:revision+1},'state')
  }
  tx.oncomplete=()=>{media=next;if(write)revision++;resolve(state)}
  tx.onabort=()=>reject(Error(conflict?'conflict':'storage'))
 })
}
async function persist(){
 try{
  if(window.isNativeGarden){
   const saved=await G.native({action:'save',data:JSON.stringify(G.s)})
   if(!saved.ok)throw Error('native')
  }else if(db){await transact(true);try{localStorage.removeItem(storageKey)}catch{}}
  else localStorage.setItem(storageKey,JSON.stringify(G.s))
  $('#unsaved').hidden=true
  return true
 }catch(e){
  $('#unsaved').hidden=false
  G.toast(e.message==='conflict'?'另一个页面已更新庭院。请先导出当前备份，再刷新页面。':'尚未保存，请导出备份并检查可用空间。',5200)
  return false
 }
}
G.save=()=>{
 G.refresh?.()
 if(G.loadFailed)return Promise.resolve(false)
 pending=true
 if(!activeWrite)activeWrite=(async()=>{
  let ok
  do{pending=false;ok=await persist()}while(pending)
  activeWrite=null
  return ok
 })()
 return activeWrite
}
G.bonusDue=()=>G.s.lastDay!==G.day()&&Date.now()-(G.s.lastBonusAt||0)>=72000000
G.load=async()=>{
 await window.objectsReady
 let data
 if(window.isNativeGarden){
  const loaded=await G.native({action:'load'})
  if(!loaded.ok)throw Error('本机存档暂不可用，请解锁后重新打开')
  if(loaded.data)data=JSON.parse(loaded.data)
 }else{
  try{db=await getDB()}catch(e){db=null}
  if(db)data=await transact()
  if(!data){
   let raw
   try{raw=localStorage.getItem(storageKey)}catch{offline=true}
   if(raw)data=JSON.parse(raw)
  }
 }
 if(data!=null&&(typeof data!=='object'||Array.isArray(data)||!G.valid({...G.defaults(),...data})))throw Error('invalid save')
 G.s=G.upgrade(data)
 if(offline&&!db)G.toast('浏览器未允许本机存储，离开前请先导出备份。',4400)
 if(G.bonusDue()){G.s.lastBonusAt=Date.now();G.s.lastDay=G.day();G.s.clovers+=10;G.log('回到庭院，捡到了 10 株紫色薰衣草');G.welcome=true}
}
// Keep the existing account, journey and artwork identifiers.
G.upgrade=data=>{
 const s=Object.assign(G.defaults(),data||{})
 if(location.protocol==='file:'){
  for(const a of s.artworks){
   const key=/^art\/objects\/(sea|forest|town|hill)\.webp$/.exec(a.image||'')?.[1]
   if(key)a.image=G.asset(key)
  }
 }
 if(!s.revision){
  for(const item of s.events){
   if(item.text)item.text=item.text.replaceAll('\u4e09\u53f6\u8349','紫色薰衣草').replaceAll('\u56db\u53f6\u8349','蓝色四\u53f6草')
  }
 }
 s.revision=2
 s.songs=Array.isArray(s.songs)?s.songs.filter(x=>x&&typeof x.dest==='string'&&Object.hasOwn(G.destinations,x.dest)):[]
 s.track=Number.isInteger(s.track)?Math.min(s.songs.length,Math.max(0,s.track)):0
 return s
}
G.register=obj=>Object.assign(routes,obj)
G.current=()=>stack.at(-1)?.key
G.params=()=>stack.at(-1)?.params||{}
G.depth=()=>stack.length
let opener
function draw(){
 if(typeof dispose==='function')dispose()
 dispose=null
 const top=stack.at(-1)
 layer.replaceChildren()
 $('#scene').inert=!!top
 $('#intro').inert=!!top
 if(!top){
  G.refresh?.()
  if(opener?.isConnected&&!opener.closest('[hidden]')&&opener.getClientRects().length&&!$('#coach .bubble:focus'))opener.focus({preventScroll:true})
  opener=null;return
 }
 const root=document.createElement('section')
 root.className='page';root.dataset.page=top.key
 root.setAttribute('role','dialog');root.setAttribute('aria-modal','true')
 layer.append(root)
 dispose=routes[top.key](root,top.params)
 const sc=root.querySelector('.panel-body')
 root.tabIndex=-1
 if(!root.contains(document.activeElement))root.focus({preventScroll:true})
 if(top.scroll&&sc)sc.scrollTop=top.scroll
}
G.go=(key,params={})=>{
 if(G.calm)return
 if(!routes[key]){console.warn('Unknown page',key);return}
 if(stack.length)stack.at(-1).scroll=layer.querySelector('.panel-body')?.scrollTop||0
 if(!stack.length)opener=document.activeElement
 stack.push({key,params});draw()
}
G.replace=(key,p={})=>{stack.pop();G.go(key,p)}
G.redraw=draw
G.back=()=>{if(G.loadFailed&&stack.length===1)return;stack.pop();draw()}
G.close=()=>{stack.length=G.loadFailed?1:0;draw()}
G.panel=(r,title,body,o={})=>{
 r.setAttribute('aria-label',title)
 r.innerHTML=`<div class="shade ${o.full?'full':''}"><article class="panel ${o.cls||''}"><header class="panel-head">
 ${stack.length>1?`<button class="circle" data-back aria-label="返回">${G.icon('chevron-left',22)}</button>`:'<span class="stub"></span>'}
 <h2>${G.esc(title)}</h2><button class="circle" data-close aria-label="关闭">${G.icon('x',21)}</button></header>
 <div class="panel-body">${body}</div></article></div>`
 return r.querySelector('.panel-body')
}
app.addEventListener('click',e=>{
 const target=e.target.closest('[data-go],[data-back],[data-close]')
 if(!target||e.defaultPrevented)return
 if(target.hasAttribute('data-go'))G.go(target.dataset.go)
 else if(target.hasAttribute('data-back'))G.back()
 else G.close()
})
document.addEventListener('keydown',e=>{
 if(e.key!=='Tab'||!stack.length)return
 const root=layer.querySelector('.at-shade')||layer
 const focusable=[...root.querySelectorAll('button:not(:disabled),a[href],textarea,input,select,summary')].filter(el=>el.getClientRects().length&&!el.closest('[inert]'))
 const first=focusable[0],last=focusable.at(-1)
 if(first&&(!focusable.includes(document.activeElement)||document.activeElement===(e.shiftKey?first:last))){
  e.preventDefault();(e.shiftKey?last:first).focus()
 }
})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&stack.length){if(document.activeElement?.matches('input,textarea'))document.activeElement.blur();else G.back()}})
G.native=async obj=>{try{return await window.webkit.messageHandlers.garden.postMessage(obj)}catch{return {ok:false}}}
// Serialize changes so a pending native schedule cannot overtake a pause.
let notification=Promise.resolve()
G.schedule=(silent=false)=>notification=notification.then(async()=>{
 if(!window.isNativeGarden)return
 if(!G.calm&&G.s.notify&&G.s.trip?.at>Date.now()){
  const ans=await G.native({action:'schedule',at:G.s.trip.at,title:`${G.s.name} 回家啦`,body:'有一张带着风的明信片，等你来拆。'})
  if(!ans.ok&&!silent)G.toast('提醒没有开启，回到庭院也可以收信。')
 }else await G.native({action:'cancel'})
})
G.share=async(name,data)=>{
 if(window.isNativeGarden){const a=await G.native({action:'share',name,data});return !!a.ok}
 let blob
 if(data.startsWith('data:')){
  const [header,encoded]=data.split(','),bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0))
  blob=new Blob([bytes],{type:header.split(/[:;]/)[1]})
 }else blob=new Blob([data],{type:'application/json'})
 const file=new File([blob],name,{type:blob.type})
 if(navigator.canShare?.({files:[file]})&&navigator.maxTouchPoints){
  try{await navigator.share({files:[file]});return true}catch(e){if(e.name==='AbortError')return false}
 }
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),15000);return true
}
// Tiny music-box phrases. All sound is synthesized locally after the first gesture.
let ac,bus,noise,interval,ambient='off',soundscape,previewRain=null
function tone(freq,t,len,power,kind='sine',output=bus){
 const n=ac.createOscillator(),g=ac.createGain()
 n.type=kind;n.frequency.setValueAtTime(freq,t);g.gain.setValueAtTime(.0001,t)
 g.gain.exponentialRampToValueAtTime(power,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+len)
 n.connect(g);g.connect(output);n.start(t);n.stop(t+len+.03)
}
function rustle(time,len,power,cut,output=bus){
 const n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain()
 n.buffer=noise;n.loop=true;f.type='bandpass';f.frequency.value=cut;g.gain.value=.0001
 g.gain.exponentialRampToValueAtTime(power,time+.014);g.gain.exponentialRampToValueAtTime(.0001,time+len)
 n.connect(f);f.connect(g);g.connect(output);n.start(time);n.stop(time+len+.005)
}
G.sound=k=>{
 if(!ac||G.s.muted||document.hidden||(G.calm&&k!=='happy'))return
 const t=ac.currentTime
 if(k==='pick'){rustle(t,.16,.18,3100);tone(740+Math.random()*170,t,.26,.115);return}
 if(k==='buy'){rustle(t,.12,.42,510);tone(335,t,.15,.48,'triangle');tone(520,t+.1,.2,.23);return}
 const notes={letter:[523,659,784,1047],travel:[392,523,659,784],start:[523,784,659],happy:[880,1047],tap:[620]}[k]||[587]
 notes.forEach((f,i)=>{tone(f,t+i*.16,.54,.205);tone(f*2,t+i*.16,.25,.04)})
}
let loops=[]
// The temporary mix never touches the user's saved volume or ambience.
G.previewRain=on=>{
 if(on)wake()
 if(on&&(!ac||G.s.muted||!G.s.vol))return false
 previewRain=on
 G.audio()
 return true
}
G.audio=()=>{
 if(!ac||!G.s)return
 bus.gain.setTargetAtTime(G.s.muted||document.hidden?0:G.s.vol/100,ac.currentTime,.04)
 const a=previewRain===null?G.s.ambience:previewRain?'rain':'off'
 if(ambient===a)return
 ambient=a;clearInterval(interval)
 const now=ac.currentTime
 if(soundscape){
  soundscape.gain.setTargetAtTime(0,now,.09)
  loops.forEach(l=>l.stop(now+.55));loops=[];soundscape=null
 }
 if(a==='off')return
 soundscape=ac.createGain()
 soundscape.gain.value=0
 soundscape.gain.setTargetAtTime(1,now,previewRain ? .42 : .13)
 soundscape.connect(bus)
 const loop=(f,vol,type)=>{
  const n=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain()
  n.buffer=noise;n.loop=true;b.type=type;b.frequency.value=f;g.gain.value=vol;n.connect(b);b.connect(g);g.connect(soundscape);n.start();loops.push(n)
 }
 if(a==='rain'){loop(2400,.135,'bandpass');loop(540,.28,'lowpass')}
 if(a==='wood')loop(440,.26,'lowpass')
 if(a==='fire')loop(280,.41,'lowpass')
 interval=setInterval(()=>{
  if(document.hidden||G.s.muted)return
  const t=ac.currentTime,r=Math.random()
  if(a==='rain')rustle(t,.13,.065,2200+r*5000,soundscape)
  if(a==='fire'&&r>.4)rustle(t,.06+r*.16,.055+r*.15,1800*r,soundscape)
  if(a==='wood'&&r>.95){tone(1450+r*360,t,.18,.048,'sine',soundscape);tone(1940+r*250,t+.11,.23,.034,'sine',soundscape)}
 },a==='rain'?82:240)
}
function wake(){
 try{
  if(!ac){
   ac=new (window.AudioContext||window.webkitAudioContext)()
   bus=ac.createGain();bus.gain.value=0;bus.connect(ac.destination)
   noise=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate)
   const buf=noise.getChannelData(0)
   for(let i=0;i<buf.length;i++)buf[i]=Math.random()*2-1
  }
  if(ac.state!=='running')ac.resume().catch(()=>{})
  if(G.s)G.audio()
 }catch{}
}
G.audioBus=()=>{wake();return {ac,bus}}
app.addEventListener('pointerdown',wake,{passive:true})
app.addEventListener('keydown',e=>{if(!e.repeat&&(e.key==='Enter'||e.key===' '))wake()})
document.addEventListener('visibilitychange',()=>{
 if(ac&&!document.hidden)wake()
 else G.audio()
 if(!document.hidden&&G.s)G.tick?.()
})
if(location.protocol!=='file:'){
 const l=document.createElement('link');l.rel='manifest';l.href='manifest.webmanifest';document.head.append(l)
 if('serviceWorker'in navigator){
  const warm=()=>navigator.serviceWorker.ready.then(reg=>reg.active?.postMessage('warm'))
  navigator.serviceWorker.addEventListener('controllerchange',warm)
  navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(warm).catch(()=>{})
 }
}
})();
