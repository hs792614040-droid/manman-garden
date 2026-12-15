(function(){
'use strict'
const {icon,pic,esc,panel}=G
const fold=(html,cls='')=>`<div class="stack ${cls}">${html}</div>`
const small=t=>`<p class="muted">${t}</p>`
const nav=(key,art,name,cls='')=>`<button class="store-link ${cls}" data-go="${key}">${pic(art,66)}<span>${name}</span></button>`
const arrow=icon('chevron-right',18)
const row=(key,sym,label,value='')=>`<button class="line-btn" data-go="${key}">${icon(sym,20)}<b>${label}</b><span>${value}</span>${arrow}</button>`
function bind(root,fn){
 root.onclick=e=>{const b=e.target.closest('[data-do]');if(b)fn(b.dataset.do,b)}
}
function menu(root){
 const s=G.s
 panel(root,'庭院菜单',fold(`<button data-go="name" class="profile">${pic('cat',67)}<span><strong>${esc(s.name)}</strong><small>轻点修改名字</small></span>${icon('pencil-line',19)}</button>
 <div class="grid3 cubbies">${nav('tools','pencil','工具栏')}${nav('inventory','backpack','物品栏')}${nav('storehouse','chest','小仓库')}${nav('guide','map','伴猫前行')}${nav('studio','paint','画室')}${nav('stories','book','故事')}</div>
 <div class="settings-group">${row('music','music-2','花信留声机','旅途唱片')}${row('settings','settings-2','庭院设置','四季与声音')}${row('privacy','shield-check','隐私与数据')}${row('about','info','关于庭院')}</div>`))
}
function storehouse(root){
 const list=[['catalog','journal','图鉴'],['album','album','相册'],['stories','book','故事'],['museum','paint','博物馆'],['encyclopedia','plant','百科'],['calendar','calendar','日历']]
 panel(root,'小仓库',fold(`<div class="grid3 cubbies archive-grid">${list.map(l=>nav(...l)).join('')}</div>
 <div class="storage-totals"><span>收藏了 ${G.s.artworks.length} 件作品</span><i></i><span>${G.s.stories.length} 篇故事</span></div>`))
}
const titles=['旅行','笔记','手工','家具','绘本','杂项']
const tasks=[
 [['寻找一束光','拍下窗台、墙角或指尖的光，给它取个名字。','moment'],['散步的颜色','沿着今天的路，拍一件和天空同色的东西。','moment'],['寄一张风景','画下小猫可能遇见的地方，贴上一枚纪念物。','craft']],
 [['今天的天气','给此刻的心情选一个颜色，再添一句旁白。','note'],['一角日常','写下今天想留住的一个声音、一种气味或一句话。','story'],['寄给明天','做一张便签，写一句明早的你愿意听到的话。','note']],
 [['撕一片春天','挑几样小贴纸，把它们放大、旋转，叠成一座花园。','craft'],['拼出一顿饭','把喜欢的便当摆上纸，再画一杯想喝的饮料。','craft'],['手边的形状','找三样身边的小东西，沿着它们的轮廓画几条线。','free']],
 [['窗边的椅子','拖一把小椅子到你最喜欢的位置，画上窗外的风景。','furniture'],['给猫留个角落','试着摆好靠垫和灯，给小橘猫留一块午睡的地方。','furniture'],['小小会客室','选好桌子、椅子和绿植。想象今天会来什么客人。','furniture']],
 [['一只猫的开头','从“清晨，门口多了一只纸袋”开始，写一段小故事。','story'],['给旧照片配音','选一张相册里的照片，让画里的东西自己说两句话。','story'],['画一个结尾','如果故事停在一个温暖的地方，那一页会是什么样子？','free']],
 [['慢慢画一条线','挑一支喜欢的笔，让线条跟着手走，不必画成什么。','free'],['一张没有字的信','只用贴纸，拼一封给某个人看的信。','craft'],['藏起一件小事','给今天的一个普通瞬间拍张照，或留下一句话。','moment']]
]
const completed=i=>tasks[i].every((_,j)=>G.s.exercises[i+'-'+j])
function guide(root){
 const nodes=titles.map((title,i)=>`<button class="route-node node${i}" data-do="${i}">${pic('guide'+i,108)}<span>${title}指南</span>${completed(i)?`<b>${icon('check',18)}</b>`:''}</button>`).join('')
 panel(root,'伴猫前行',`<div class="guide-intro"><i></i>有目标一定能到达<i></i></div><div class="map-board">
 <svg class="roads" viewBox="0 0 360 570" preserveAspectRatio="none" aria-hidden="true"><path id="trail" d="M-14 62 Q40 18 98 66 T247 132 C352 125 310 226 208 214 S13 209 89 265 S270 257 274 314 C282 412 42 351 62 425 S248 435 254 487 Q262 536 359 570" fill="none"/><use href="#trail" stroke="#b9cd86" stroke-width="94" stroke-linecap="round"/><use href="#trail" stroke="#fcf1c9" stroke-width="20"/><use href="#trail" stroke="#a77b4e" stroke-width="3" stroke-dasharray="4 9" stroke-linecap="round"/></svg>
 ${nodes}<span class="map-extra e1">${pic('clover',33)}</span><span class="map-extra e2">${pic('cottage',52)}</span><span class="map-extra e3">${pic('acorn',33)}</span><span class="map-extra e4">${pic('lucky',32)}</span></div>`,{full:true,cls:'guide-panel'})
 bind(root,i=>G.go('practice',{i:+i}))
}
function practice(root,{i}){
 const done=completed(i)
 panel(root,titles[i]+'指南',fold(`<div class="badge-head">${pic('guide'+i,112)}<div><h3>${done?'已收集「'+titles[i]+'」徽章':'想从哪一页开始？'}</h3>${small(done?'随时可以再做一次。':'挑一件喜欢的事，保存作品就能留下爪印。')}</div></div>
 ${tasks[i].map(([title,prompt],j)=>`<button class="card lesson" data-do="${j}"><b>${G.s.exercises[i+'-'+j]?icon('paw-print',20):['一','二','三'][j]}</b><div><h3>${title}</h3>${small(prompt)}</div>${arrow}</button>`).join('')}<button class="btn plain" data-back>回到地图</button>`))
 bind(root,j=>{
  const [title,prompt,mode]=tasks[i][+j]
  G.go(['moment','story'].includes(mode)?mode:'studio',{mode,prompt,practice:i+'-'+j})
 })
}
G.practiceDone=()=>{
 const key=G.params().practice
 if(!key||G.s.exercises[key])return
 const [i,j]=key.split('-').map(Number)
 G.s.exercises[key]=Date.now();G.log('和小猫一起完成了「'+tasks[i][j][0]+'」')
 if(completed(i)){
  const k=['tape','paper','pencil','paint'].find(k=>!G.s.inv[k])||'crepe'
  G.s.inv[k]=(G.s.inv[k]||0)+1
  const msg='收到了「'+titles[i]+'」徽章和'+G.items[k].name
  G.log(msg);G.sound('letter')
  setTimeout(()=>G.toast(msg,3300),1450)
 }
}
function tools(root,p){
 const t=p.tab||0
 const tabs=['工具','材料','庭院','其他'].map((v,i)=>`<button class="chip ${i===t?'on':''}" data-do="tab${i}">${v}</button>`).join('')
 const mat=['tape','paper','pencil','paint'].map(k=>`<button class="card supply" data-do="${k}">${pic(k,56)}<div><b>${G.items[k].name}</b>${small(G.s.inv[k]?'已解锁，去画室':'去商店看看')}</div></button>`).join('')
 const garden=['plant','chair','lamp','table','cushion','shelf'].map((k,i)=>`<button class="card supply ${G.s.decor===k?'on':''}" data-do="${k}">${pic(k,56)}<span>${['绿植','木椅','台灯','茶几','靠垫','书架'][i]}</span></button>`).join('')
 const contents=[
 `<div class="grid3 cubbies">${nav('studio','paint','画室')}${nav('widgets','camera','拍照')}${nav('story','journal','写故事')}${nav('moment','album','美好瞬间')}${nav('bag','backpack','背包')}${nav('inventory','chest','物品栏')}</div>`,
 `<div class="grid2">${mat}</div>${small('材料只需收集一次，就能一直用。完成一组指南也会收到材料。')}`,
 `<div class="grid3">${garden}</div>${small('选择一个摆件放在当前场景。再点摆件就能换一个。')}<button class="btn soft" data-do="remove">收起摆件</button>`,
 `<div class="settings-group">${row('guide','map','伴猫前行')}${row('catalog','book-open','收藏图鉴')}${row('settings','music-2','声音与季节')}${row('privacy','shield-check','备份与恢复')}</div>`
 ]
 panel(root,'工具栏',fold(`<div class="tool-tabs">${tabs}</div>${contents[t]}`))
 bind(root,k=>{
  if(k.startsWith('tab')){p.tab=+k[3];return tools(root,p)}
  if(t===1)return G.s.inv[k]?G.go('studio'):G.go('shop',{tab:'material',key:k})
  G.s.decor=k==='remove'?'':k;G.save();G.close()
 })
}
function encyclopedia(root){
 const notes=[
 ['clover','紫色恬静，蓝色的爱','薰衣草的小花沿着细长的茎一层层绽放。紫色薰衣草在庭院里代表恬静，可以换取便当和道具。小猫把稀有的蓝色薰衣草叫作“蓝色四叶草”，带它远行，寄回一份额外的心意。'],
 ['paint','给颜色留一点空白','选一种颜色画出今天，再用它的深浅变化填满一个角落。试试留下一点纸的本色，它也可以是光。'],
 ['paper','拼贴的边缘','手撕纸会留下细小的纤维。把撕边和剪边放在一起，试试哪一种更适合你的画面。'],
 ['camera','借一扇小窗','拍照前，用双手围出一个小方框。移动这个小窗，直到你愿意多看一会儿，再按下快门。'],
 ['journal','一句话的故事','从看得见的细节入手。比如“一粒米粘在猫的胡须上”。接下来会怎样？把下一句话留给明天也好。'],
 ['acorn','橡果的小帽子','橡果外面的帽子叫壳斗。看一看它的纹理，再用短短的笔触画出一片自己的森林。']
 ]
 panel(root,'庭院百科',fold(notes.map(([k,t,b])=>`<article class="card knowledge">${pic(k,61)}<div><h3>${t}</h3><p>${b}</p></div></article>`).join('')), {full:true})
}
function purse(root){
 const s=G.s
 panel(root,'我的花圃',fold(`<div class="profile">${pic('clover',74)}<div><strong>${s.clovers} 株紫色薰衣草</strong>${small(`已采摘 ${s.harvested} 株`)}</div></div>
 <p>在花圃中轻轻划过，采下紫色薰衣草。花朵会慢慢再开，每天第一次回来还会收到 10 株。</p><div class="profile">${pic('lucky',65)}<div><strong>${s.inv.lucky||0} 枝蓝色四叶草</strong>${small('有白圈的蓝色薰衣草，是小猫的旅行护身符。')}</div></div>
 <button class="btn" data-do="yard">去庭院采集</button><button class="btn plain" data-go="shop">逛逛商店</button>`))
 bind(root,()=>G.scene('yard'))
}
function news(root){
 const s=G.s
 panel(root,'庭院信箱',fold(`<button class="profile" data-go="${s.trip?'trip':'stories'}">${pic(s.trip?.arrived?'mailcat':'envelope',71)}<div><h3>${s.trip?s.trip.arrived?'小猫带信回来啦':'小猫在旅途中':'小猫的来信'}</h3>${small(s.trip?'点开看看吧':'写过的故事和回信都收在这里。')}</div>${arrow}</button>
 <div class="card stack"><h3>给来到庭院的你</h3><p>背包里放一份便当就能出门。小猫不在时，试着从「伴猫前行」挑个小练习，或者收起按钮，听一会儿风。</p></div>
 <h3>庭院近况</h3>${s.events.length?s.events.slice(0,12).map(e=>`<div class="timeline"><b>${new Date(e.createdAt).getMonth()+1}月${new Date(e.createdAt).getDate()}日</b><p>${esc(e.text)}</p></div>`).join(''):small('今天的第一封信，会从哪里寄来呢？')}
 <button class="btn soft" data-go="calendar">翻翻日历</button>`))
}
const choices=(key,opts)=>`<div class="choice">${Object.entries(opts).map(([k,v])=>`<button class="chip" data-do="${key}:${k}" aria-pressed="${String(G.s[key])===k}">${v}</button>`).join('')}</div>`
const toggle=(key,txt)=>`<button class="switchline" role="switch" aria-checked="${!!G.s[key]}" data-do="${key}">${txt}<i></i></button>`
function settings(root){
 const s=G.s,prev=root.querySelector('.panel-body')?.scrollTop||0
 const b=panel(root,'庭院设置',fold(`<div class="settings-group">${row('name','cat','小猫名字',esc(s.name))}</div>
 <div class="card stack"><h3>${icon('sun-moon',21)} 光线与季节</h3>${choices('theme',{auto:'随时间',day:'白昼',night:'夜庭院'})}${choices('season',{auto:'随四季',spring:'春',summer:'夏',fall:'秋',winter:'冬'})}</div>
 <div class="card stack"><h3>${icon('volume-2',21)} 庭院声音</h3>${toggle('muted','全局静音')}<label class="volume">音量<input type="range" min="0" max="100" value="${s.vol}"><b>${s.vol}%</b></label>
 ${choices('ambience',{off:'安静',rain:'雨声',wood:'林间',fire:'炭火'})}</div>
 <div class="card stack"><h3>${icon('eye',21)} 阅读与动效</h3>${toggle('reduce','减弱动态效果')}${choices('scale',{100:'标准',115:'较大',130:'大字'})}</div>
 <div class="card stack">${window.isNativeGarden?toggle('notify','小猫回家时提醒我'):small('浏览器版会在庭院内提示来信，iOS 工程版还可开启系统提醒。')}${row('privacy','shield-check','隐私与数据')}${row('about','info','关于庭院')}</div>
 <button class="btn plain" data-do="replay">重看开屏动画</button>`),{full:true,cls:'settings-panel'})
 b.scrollTop=prev
 b.querySelector('input').oninput=e=>{s.vol=Number(e.target.value);e.target.nextElementSibling.textContent=s.vol+'%';G.audio()}
 b.querySelector('input').onchange=()=>{G.save();G.sound('tap')}
 bind(root,async action=>{
  if(action==='replay'){G.close();G.startOver(true);return}
  if(action==='notify'){
   if(!s.notify&&!(await G.native({action:'authorize'})).ok)return G.toast('可在系统设置中允许庭院发送通知。')
   s.notify=!s.notify;G.schedule()
  }else if(['reduce','muted'].includes(action))s[action]=!s[action]
  else{
   const [k,v]=action.split(':')
   s[k]=k==='scale'?Number(v):v
   if(k==='ambience'&&v!=='off')s.muted=false
  }
  G.audio();G.save();if(root.isConnected)settings(root)
 })
}
function privacy(root){
 panel(root,'隐私与数据',fold(`<div class="card stack"><h3>留在这台设备上</h3><p>不需要账号。照片、故事、作品与旅程默认只保存在本机。只有主动拍照、选择照片或开启回信提醒时，才会用到相应权限。</p>
 ${small('请在更换设备或清理浏览器数据前导出。备份包含原图与文字，没有密码保护，请自行妥善保管。')}</div>
 <div class="card stack"><h3>我的庭院</h3>${small(`作品 ${G.s.artworks.length} 件，故事 ${G.s.stories.length} 篇`)}
 <button class="btn" data-do="export">${icon('download',19)} 导出完整备份</button><button class="btn plain" data-do="import">从备份恢复</button><input type="file" accept=".json,application/json" hidden></div>
 <p class="muted">寄心庭院用来陪伴与记录，不提供心理诊断或治疗。如处于危机中，请立即联系当地专业机构或紧急服务。</p>
 <button class="btn soft" data-go="erase">清空本机庭院</button>`),{full:true})
 const input=root.querySelector('input')
 input.onchange=async()=>{
  const f=input.files[0];if(!f)return
  try{
   const data=JSON.parse(await f.text(),(k,v)=>['__proto__','prototype','constructor'].includes(k)?undefined:v)
   if(data.format!=='manman-garden-1'||!valid(data.garden))throw Error()
   G.go('restore',{s:data.garden})
  }catch{G.toast('没有读到可用的庭院备份。')}
  finally{input.value=''}
 }
 bind(root,async k=>{
  if(k==='import')input.click()
  else try{await G.share(`寄心庭院-${G.day()}.json`,JSON.stringify({format:'manman-garden-1',garden:G.s}))}catch{G.toast('导出中断了，请再试一次。')}
 })
}
function valid(s){
 if(!s||s.version!==1||typeof s.name!=='string'||!['home','yard'].includes(s.scene)||!['','lamp','cushion','chair','plant','table','shelf'].includes(s.decor))return false
 if(!Number.isSafeInteger(s.clovers)||s.clovers<0||!s.inv||!s.exercises||!s.plants||!s.bag||![100,115,130].includes(s.scale)||!Number.isFinite(s.vol)||s.vol<0||s.vol>100)return false
 if(!['discover','harvest','lucky','pack','home',''].includes(s.tutorial)||!['winter','fall','spring','summer','auto'].includes(s.season))return false
 if(s.trip&&(!Object.hasOwn(G.destinations,s.trip.dest)||!Object.hasOwn(G.items,s.trip.kit.food)||!Number.isFinite(s.trip.at)))return false
 return [s.artworks,s.events,s.stories].every(a=>Array.isArray(a)&&a.every(e=>e&&Number.isFinite(e.createdAt)&&(!e.image||/^data:image\/(jpeg|png|webp);base64,[a-zA-Z0-9+/=]+$/.test(e.image))&&(!e.id||/^[a-z0-9_-]+$/i.test(e.id))))
}
function confirmData(root,{s}){
 const replacing=!!s
 panel(root,replacing?'恢复这座庭院？':'确定要清空吗？',fold(`<div class="row">${pic('sleep',112)}</div>
 <p>${replacing?'将用「'+esc(s.name)+'」的备份替换当前进度、相册和故事。':'这台设备上的旅行、库存、故事和所有作品都会清除。'}此操作无法撤销。</p>
 <button class="btn soft" data-do="ok">${replacing?'确认替换':'确认清空'}</button><button class="btn plain" data-back>先保留现状</button>`))
 bind(root,async(_,btn)=>{
  btn.disabled=true
  const old=G.s;G.musicReset();G.s=G.upgrade(s);G.s.notify=false
  if(!await G.save()){G.s=old;G.refresh();btn.disabled=false;return}
  await G.schedule();G.audio();G.close()
  if(replacing){G.reloadGarden();G.tick();G.toast('庭院已经恢复。')}
  else G.startOver()
 })
}
function about(root){
 panel(root,'关于庭院',fold(`<div class="row">${pic('walk',119)}</div><h3 style="text-align:center">把心事种下，慢慢长出光</h3>
 <p>橘猫阿禾住在一座会回信的庭院。你可以改它的名字，为它挑一份便当，也可以在没有目的地的日子里，涂一张画。</p>
 ${small('寄心庭院 2.0　·　橘猫旅行手账<br>标题使用站酷快乐体，小图标使用 Lucide。')}
 <button class="btn" data-go="guide">和小猫做个练习</button><button class="btn plain" data-go="privacy">查看隐私说明</button>`))
}
G.register({guide,practice,tools,encyclopedia,storehouse,settings,privacy,restore:confirmData,erase:confirmData,purse,news,menu,about})
})();
