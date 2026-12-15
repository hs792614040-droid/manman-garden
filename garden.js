(function(){
'use strict'
const {$,pic,icon,esc}=G, intro=$('#intro'),scene=$('#scene'),objects=$('#objects'),patch=$('#patch'),hud=$('#hud'),coach=$('#coach')
let last='',oldStep=null,weather='',sleep=false,quiet=false,ready=false
const calmPanel=$('#calm'),sit=$('#sit'),resume=$('#resume-intro'),rain=$('#calm-rain')
let deferred=false
const where=()=>G.calm?'yard':G.s.scene
const tutorial=()=>deferred||G.s.paused?'':G.s.tutorial
const plants=[[23,18],[38,13],[52,12],[66,16],[79,24],[12,36],[26,40],[42,34],[56,35],[70,41],[83,44],[8,56],[21,60],[36,57],[50,53],[64,59],[78,63],[17,76],[31,78],[45,74],[58,79],[70,82],[43,92]]
const dot=(x,y)=>`left:${x}%;top:${y}%`
function motes(n,kind){
 return Array.from({length:n},(_,i)=>`<i class="mote ${kind}" style="${dot((i*29+7)%99,(i*43+2)%104)};--spin:${i%2?1:-1};--d:${7+(i*13%7)}s;animation-delay:-${i*1.2}s;--sz:${(i*7%6)+4}px"></i>`).join('')
}
$('#breeze').innerHTML=motes(14,'goldpetal')
$('#entry-settings').innerHTML=icon('settings',23)
$('#paw').innerHTML=icon('paw-print',26)
for(const [selector,symbol] of Object.entries({'#sit-first':'leaf','#sit':'eye-off','#calm-cat':'cat','#calm-rain':'cloud-rain','#calm-flowers':'flower-2','#calm-exit':'arrow-left'})){
 $(selector).insertAdjacentHTML('afterbegin',icon(symbol,selector.startsWith('#sit')?18:21))
}
const season=()=>G.s.season==='auto'?['winter','spring','summer','fall'][Math.floor((new Date().getMonth()+1)%12/3)]:G.s.season
const night=()=>G.s.theme==='night'||(G.s.theme==='auto'&&(new Date().getHours()>=19||new Date().getHours()<6))
function apply(){
 const s=G.s, n=night(), sea=season(), place=where(), code=[n,sea,place,s.reduce,s.scale].join('/')
 if(weather===code)return
 weather=code
 const h=document.documentElement
 h.classList.toggle('night',n);h.classList.toggle('reduce',s.reduce);h.style.setProperty('--ui-scale',(s.scale||100)/100);h.style.fontSize=(s.scale||100)+'%'
 scene.dataset.season=sea;scene.dataset.where=place
 scene.setAttribute('aria-label',place==='home'?'小屋':'庭院')
 const backdrop=place==='home'?(n?'lampnight':'home'):n?'moon':({winter:'snow',spring:'blossom',fall:'autumn',summer:'yard'}[sea]||'yard')
 const src='art/'+backdrop+'.webp'
 if($('#view').getAttribute('data-backdrop')!==backdrop){
  $('#view').setAttribute('data-backdrop',backdrop)
  $('#view').src=window.gardenArt?.[backdrop]||src
 }
 $('#air').innerHTML=s.reduce?'':place==='home'?motes(7,'dust'):motes(sea==='winter'?25:13,sea)+(n?motes(14,'glow'):'')
}
G.appearance=apply
G.scene=key=>{
 if(key!==G.s.scene){G.s.scene=key;$('#world').animate?.([{opacity:.36},{opacity:1}],{duration:G.s.reduce?100:550})}
 sleep=false;quiet=false
 if(key==='home'&&tutorial()){
  G.s.tutorial='pack'
  if(!G.s.bag.food&&G.s.inv.waffle)G.s.bag.food='waffle'
 }
 if(key==='yard'&&tutorial()==='pack')G.s.tutorial=''
 G.close();G.save()
}
function refreshHud(){
 const s=G.s,indoor=where()==='home',trip=s.trip,arrived=!!trip?.arrived
 if(!arrived)scene.classList.remove('still-mail')
 const key=[where(),s.name,!!trip,arrived,G.calm,quiet,sleep,s.decor,!!s.bag.food].join('-')
 if(last===key){const num=$('#amount');if(num)num.textContent=s.clovers;return}
 last=key
 const cat=G.calm&&trip?'walk':trip?arrived?'mailcat':'':sleep?'sleep':'cat'
 const pet=`<button class="pet ${sleep?'doze':''}" aria-label="${esc(s.name)}" data-act="pet">${pic(cat||'walk',124)}${sleep?'<b>z z Z</b>':''}</button>`
 objects.innerHTML=(indoor?
 `<button class="spot inside-door" data-act="yard" aria-label="从门回到庭院"></button><button class="spot loft" data-act="nap" aria-label="到阁楼休息"></button>
 <button class="gram-object" data-go="music" aria-label="花信留声机">${pic('gramophone',77)}<span>♫</span></button><button class="spot desk" data-go="studio" aria-label="书桌创作"></button><button class="spot cabinet" data-go="storehouse" aria-label="打开小仓库"></button>
 ${!trip?`<button class="bag-object" aria-label="收拾背包" data-act="pack">${pic('backpack',74)}<b>背包</b></button>`:''}`:
 `<button class="spot door" data-act="home" aria-label="推门进小屋"></button>
 <button class="spot mailbox" aria-label="信箱" data-go="${arrived?'trip':'news'}">${arrived?`<b>${pic('envelope',44)}</b>`:''}</button>
 <button class="spot pond" aria-label="池塘" data-act="pond"></button>`)+
 (s.decor?`<button class="decor" data-act="decorate" aria-label="布置摆件">${pic(s.decor,69)}</button>`:'')+
 (cat?pet:'')
 hud.innerHTML=`<div class="topbar"><div class="purse"><button data-go="purse" aria-label="紫色薰衣草收支">${pic('clover',32)}<b id="amount">${s.clovers}</b>${icon('plus',16)}</button></div>
 <span class="stretch"></span><button class="more-menu" data-go="menu" aria-label="庭院菜单">${icon('menu',23)}</button></div>
 <nav class="yard-dock" aria-label="主要导航">
 <button data-act="${indoor?'yard':'home'}" aria-label="${indoor?'返回庭院':'庭院，进入小屋'}">${pic(indoor?'plant':'cottage',32)}<span>${indoor?'回庭院':'庭院'}</span></button>
 <button data-go="create">${pic('paint',32)}<span>创作</span></button>
 <button data-go="journeyHub">${pic(arrived?'envelope':'backpack',32)}<span>${arrived?'收信':'远行'}</span></button>
 <button data-go="storehouse">${pic('chest',32)}<span>收藏</span></button></nav>`
}
function updatePatch(){
 const now=Date.now()
 for(let i=0;i<plants.length;i++){
  const el=patch.children[i],p=G.s.plants[i]
  if(!el)continue
  const lucky=!!p?.lucky||(!p&&i===14),picked=!!p&&p.next>now
  if(el.dataset.ready===(picked?'n':'y')&&el.dataset.lucky===String(lucky))continue
  el.dataset.lucky=lucky;el.dataset.ready=picked?'n':'y'
  el.classList.toggle('lucky',lucky);el.classList.toggle('picked',picked)
  el.disabled=picked
  el.setAttribute('aria-label',lucky?'采摘蓝色四叶草':'采摘紫色薰衣草')
  el.innerHTML=pic(lucky?'lucky':'clover',54)
 }
}
function plant(){
 patch.innerHTML=plants.map(([x,y],i)=>`<button data-i="${i}" class="plant" style="${dot(x,y)};--angle:${(i*17%34-12)+(i%5)*4}deg;--size:${90+i*13%22}%"></button>`).join('')
 updatePatch()
}
function harvest(el){
 const s=G.s
 if(el.disabled||quiet||G.calm||tutorial()==='discover')return
 const i=Number(el.dataset.i),isLucky=el.dataset.lucky==='true'
 const before=tutorial()
 if(isLucky){
  s.inv.lucky=(s.inv.lucky||0)+1
  G.log('在庭院拾到一枝蓝色四叶草')
  if(before&&before!=='discover')s.tutorial='home'
  G.toast('蓝色四叶草收好啦，可以放进背包当护身符。')
 }else{
  s.clovers+=1;s.harvested++
  if(before==='harvest')s.tutorial='home'
 }
 s.plants[i]={next:Date.now()+60000+(i*37%75)*1000,lucky:Math.random()<.065}
 popAt(el,isLucky?'蓝色四叶草':'＋1')
 G.sound('pick');updatePatch()
 G.refresh()
 stashSoon()
}
// A continuous swipe can collect a dozen leaves. Persist the whole gesture once.
let stashTimer
function stashSoon(){clearTimeout(stashTimer);stashTimer=setTimeout(flush,650)}
function flush(){if(stashTimer){clearTimeout(stashTimer);stashTimer=null;G.save()}}
window.addEventListener('pagehide',flush)
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()})
function popAt(el,txt){
 const r=el.getBoundingClientRect(),o=scene.getBoundingClientRect()
 const a=document.createElement('b');a.className='floatup';a.textContent=txt
 a.style.left=(r.x+r.width*.5-o.x)+'px';a.style.top=(r.y-o.y)+'px'
 scene.append(a);setTimeout(()=>a.remove(),940)
}
let swipe
function collect(e){
 if(!swipe||G.calm)return
 const x=e.clientX,y=e.clientY
 for(let el of patch.children){
  if(el.disabled)continue
  const b=el.getBoundingClientRect(),cx=b.left+b.width/2,cy=b.top+b.height/2
  const dx=x-swipe.x,dy=y-swipe.y
  const u=Math.max(0,Math.min(1,((cx-swipe.x)*dx+(cy-swipe.y)*dy)/(dx*dx+dy*dy||1)))
  if(Math.hypot(cx-swipe.x-u*dx,cy-swipe.y-u*dy)<b.width*.53)harvest(el)
 }
 swipe={x,y}
}
patch.onpointerdown=e=>{if(!G.calm&&e.isPrimary&&e.button===0){patch.setPointerCapture(e.pointerId);swipe={x:e.clientX,y:e.clientY};collect(e)}}
patch.onpointermove=e=>{if(e.isPrimary&&swipe)collect(e)}
patch.onpointerup=patch.onpointercancel=patch.onlostpointercapture=()=>{swipe=null;flush()}
patch.onclick=e=>{const btn=e.target.closest('.plant');if(btn&&!e.detail)harvest(btn)}
function step(key){G.s.tutorial=key;G.save()}
function updateCoach(){
 let t=tutorial()
 if(G.s.trip&&t)G.s.tutorial=t=''
 if(t===oldStep)return
 oldStep=t
 scene.dataset.step=t
 if(!t){coach.replaceChildren();return}
 const [title,caption,a]={
  discover:['咦，院子里有只小橘猫','轻轻点它，打声招呼吧','pet'],
  harvest:['摘一株紫色薰衣草试试','轻点一株，或在花圃上滑动','harvest'],
  lucky:['看，花圃里有一抹蓝！','摘下这枝蓝色四叶草，给小猫当护身符','lucky'],
  home:['去小屋收拾行李吧','推开绿门，给小猫带一份便当','home'],
  pack:[G.s.bag.food?'便当已经装好啦':'给小猫挑份便当吧','准备出行 · 护身符可以以后再选','depart']
 }[t]||[]
 if(!title)return
 coach.innerHTML=`<button class="skip" data-act="skip">先自己逛逛 ${icon('chevron-right',14)}</button>
 <div class="hint"><button class="bubble" data-act="${a}"><strong>${title}</strong><span>${caption}</span></button>
 <svg viewBox="0 0 100 100" class="arrow" aria-hidden="true"><path d="M17 6Q92 14 69 83" stroke-dasharray="6 9"/><path d="m50 65 16 22 23-15"/></svg></div>`
 if(!G.depth()&&!G.calm&&!quiet)$('#coach .bubble').focus({preventScroll:true})
}
G.refresh=()=>{
 if(!G.s)return
 apply();if(!ready)return
 if(G.s.trip){deferred=false;G.s.paused=false}
 scene.classList.toggle('quiet',quiet)
 sit.hidden=quiet||G.calm
 resume.hidden=quiet||G.calm||!deferred
 refreshHud()
 if(!G.calm)updateCoach()
}
const finishIntro=()=>{
 deferred=false;G.visit()
 intro.hidden=true;scene.hidden=false;scene.inert=false;ready=true
 G.checkTrip();G.refresh();plant()
 if(G.welcome){G.toast('早些时候，风送来了 10 株紫色薰衣草。');G.welcome=false}
 G.save()
}
function settleDay(){
 if(G.bonusDue()){G.s.lastBonusAt=Date.now();G.s.lastDay=G.day();G.s.clovers+=10;G.log('风送来了 10 株紫色薰衣草');G.save();G.toast('新的一天，风送来了 10 株紫色薰衣草。')}
}
G.tick=()=>{
 if(!ready)return
 if(!G.calm){
  settleDay();G.checkTrip()
  if(G.s.weekly!==false&&Date.now()-(G.s.weekAt||G.s.createdAt)>=7*86400000){G.visit();G.save()}
 }
 apply();updatePatch()
}
G.quiet=()=>{quiet=true;G.refresh();G.toast('界面收好了，轻点画面叫回来。',2000)}
let flowerTimer,heartTimer
function respondToCat(){
 const pet=$('.pet')
 G.sound('happy')
 if(G.calm){
  clearTimeout(heartTimer)
  pet.classList.add('affection')
  heartTimer=setTimeout(()=>pet.classList.remove('affection'),1900)
  $('#calm-status').textContent=G.s.name+'轻轻呼噜了一声。'
 }else popAt(pet,'♥')
 if(!G.s.reduce)pet.animate?.([{translate:'0 0'},{translate:'0 -8px'},{translate:'0 0'}],{duration:G.calm?950:390})
}
function watchFlowers(){
 clearTimeout(flowerTimer)
 patch.classList.remove('bloom')
 void patch.offsetWidth
 patch.classList.add('bloom')
 flowerTimer=setTimeout(()=>patch.classList.remove('bloom'),4500)
 $('#calm-status').textContent='花瓣在微风里轻轻舒展。'
}
function enterCalm(fromCover){
 if(G.calm||G.depth())return
 G.calm=true;swipe=null;flush()
 if(fromCover){
  deferred=!!G.s.tutorial
  intro.hidden=true;scene.hidden=false;ready=true;plant()
 }
 G.welcome=false
 $('#toast').hidden=true
 scene.querySelectorAll('.floatup').forEach(el=>el.remove())
 scene.classList.add('calm')
 $('#world').inert=true
 $('#world').setAttribute('aria-hidden','true')
 hud.hidden=coach.hidden=true
 const silent=G.s.muted||!G.s.vol
 rain.querySelector('span').textContent=silent?'雨声已静':'听一会儿雨'
 rain.disabled=silent
 rain.setAttribute('aria-pressed',!silent&&G.s.ambience==='rain')
 $('#calm-status').textContent=''
 calmPanel.hidden=false
 G.refresh()
 $('#calm-cat').focus({preventScroll:true})
 if(G.s.notify&&G.s.trip&&!G.s.trip.arrived)G.schedule(true)
}
function exitCalm(){
 if(!G.calm)return
 clearTimeout(flowerTimer);clearTimeout(heartTimer)
 patch.classList.remove('bloom')
 G.previewRain(null)
 // Process elapsed time while notifications are still suppressed.
 G.visit();settleDay();G.checkTrip()
 scene.classList.toggle('still-mail',!!G.s.trip?.arrived)
 G.calm=false
 calmPanel.hidden=true
 scene.classList.remove('calm')
 $('#world').inert=false
 $('#world').removeAttribute('aria-hidden')
 hud.hidden=coach.hidden=false
 G.save()
 if(G.s.notify&&G.s.trip&&!G.s.trip.arrived)G.schedule(true)
 sit.focus({preventScroll:true})
}
$('#sit-first').onclick=()=>enterCalm(true)
$('#calm-exit').onclick=exitCalm
$('#calm-cat').onclick=respondToCat
$('#calm-flowers').onclick=watchFlowers
rain.onclick=()=>{
 const on=rain.getAttribute('aria-pressed')!=='true'
 if(G.previewRain(on))rain.setAttribute('aria-pressed',on)
 else {
  rain.querySelector('span').textContent='雨声不可用'
  $('#calm-status').textContent='雨声暂时无法播放。'
 }
}
document.addEventListener('keydown',e=>{
 if(quiet&&e.key==='Escape'){quiet=false;G.refresh();return}
 if(!G.calm)return
 if(e.key==='Escape'){e.preventDefault();exitCalm()}
 if(e.key==='Tab'){
  const first=$('#calm-exit'),last=$('#calm-flowers')
  if(!calmPanel.contains(document.activeElement)||document.activeElement===(e.shiftKey?first:last)){
   e.preventDefault();(e.shiftKey?last:first).focus()
  }
 }
})
G.resumeIntro=resumeIntro
function resumeIntro(replay=false){
 deferred=false;G.s.paused=false
 if(replay)G.s.tutorial='discover'
 const target=G.s.tutorial==='pack'?'home':'yard'
 if(G.s.scene!==target)G.scene(target)
 else G.save()
 $('#coach .bubble')?.focus()
}
let pat=0
scene.addEventListener('click',e=>{
 if(G.calm||calmPanel.contains(e.target))return
 const a=e.target.closest('[data-act]')?.dataset.act,s=G.s
  if(quiet){quiet=false;G.refresh();e.stopPropagation();return}
 switch(a){
 case 'calm':enterCalm(false);break
 case 'resume':resumeIntro();break
 case 'pet':
  if(deferred){resumeIntro();if(s.tutorial!=='discover')break}
  if(tutorial()==='discover'){G.go('name');break}
  if(s.trip)return G.go('trip')
  if(sleep){sleep=false;G.refresh();G.toast('伸个懒腰，醒来啦。');break}
  respondToCat()
  G.toast([s.returnedAt&&Date.now()-s.returnedAt<86400000?'门口的叶子，我扫成两堆了。你来了，正好。':night()?'小屋的灯亮着。窗边的位置给你留着。':`${s.name}把头靠在了你的手心。`,'呼噜，呼噜……','刚才有片叶子落在我鼻尖上。','今天也留一点时间晒太阳吧。'][pat++%4])
  break
 case 'nap':
  if(s.trip)return G.go('trip')
  sleep=!sleep;G.refresh();G.toast(sleep?`${s.name}睡着了，做个甜甜的梦。`:'午休结束，伸个懒腰。');break
 case 'pond':G.sound('pick');G.toast('竹筒滴下一滴水，涟漪慢慢散开。');break
 case 'skip':s.paused=true;G.save();sit.focus();break
 case 'depart':step('');G.go(s.bag.food?'trip':'bag');break
 case 'quiet':G.quiet();break
 case 'home':case 'yard': G.scene(a);break
 case 'decorate': G.go('tools',{tab:2});break
 case 'pack':
  if(tutorial()==='pack'&&s.bag.food){step('');G.go('trip');break}
  if(tutorial())step('')
  G.go('bag');break
 case 'harvest':case 'lucky':{const t=patch.querySelector(a==='harvest'?'.plant:not(.picked):not(.lucky)':'.lucky:not(.picked)');if(t)harvest(t);else step('home');break}
 }
})
G.register({
 name(root){
  const first=tutorial()==='discover'
  const area=G.panel(root,first?'给小橘猫取个名字':'小猫的名字',`<form class="stack name-form">${pic('cat',122)}<input type="text" maxlength="5" autocomplete="off" aria-label="小猫的名字" placeholder="最多五个字" value="${esc(G.s.name)}"><p class="muted">最多五个字，以后还可以改哦。</p>${first?`<p class="muted">没有必须完成的任务，也不用打卡。${G.boundary}</p>${G.helpLink}`:''}<button type="submit" class="btn">${first?'你好呀，小橘猫':'记住新名字'}</button></form>`)
  const input=area.querySelector('input')
  input.onfocus=()=>input.select()
  input.oninput=e=>{if(!e.isComposing)input.value=Array.from(input.value).slice(0,5).join('')}
  area.querySelector('form').onsubmit=e=>{
   e.preventDefault()
   const n=Array.from(input.value.trim()).slice(0,5).join('')
   if(!n)return G.toast('留个名字吧，比如“阿禾”。')
   G.s.name=n;G.log('小橘猫有了名字，叫'+n);if(first)G.s.tutorial='harvest'
   G.sound('happy');G.save();G.close();if(G.s.notify)G.schedule()
  }
 }
})
G.startOver=(replay=false)=>{quiet=false;sleep=false;last=weather='';oldStep=null;ready=false;coach.replaceChildren();scene.hidden=true;intro.hidden=false;intro.classList.remove('leaving');$('#start').disabled=false;$('#start b').textContent=G.s.tutorial==='discover'?'开始':'回到庭院';apply();G.openLetter(replay)}
G.reloadGarden=()=>{deferred=false;last=weather='';plant();G.refresh()}
G.load().then(()=>{
 apply()
 $('#entry-settings').disabled=false;G.openLetter()
 $('#sit-first').disabled=false
 if(G.s.notify&&G.s.trip?.at>Date.now())G.schedule(true)
 const start=$('#start')
 start.disabled=false;start.querySelector('b').textContent=G.s.tutorial==='discover'?'开始':'回到庭院'
 start.onclick=()=>{
  if(start.disabled)return
  start.disabled=true;intro.inert=true;scene.inert=true;scene.hidden=false
  G.sound('start');intro.classList.add('leaving')
  setTimeout(finishIntro,G.s.reduce?10:470)
 }
 setInterval(G.tick,1300)
}).catch(err=>{console.error(err);G.recover()})
})();
