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
 panel(root,'庭院菜单',fold(`<button data-go="name" class="profile">${pic('cat',65)}<span><strong>${esc(s.name)}</strong><small>轻点修改名字</small></span>${icon('pencil-line',19)}</button>
 <div class="settings-group">${row('hardday','heart-handshake','如果今天很难熬')}${row('news','mail','庭院信箱')}${row('music','music-2','花信留声机')}${row('settings','settings-2','庭院设置')}${row('privacy','shield-check','隐私与数据')}${row('about','info','关于庭院')}</div>
 ${s.tutorial&&!s.trip?'<button class="btn" data-do="resume">继续初次相遇</button>':''}
 <button class="btn plain" data-do="quiet">隐藏界面，轻点画面恢复</button>`))
 bind(root,k=>{G.close();if(k==='resume')G.resumeIntro();else G.quiet()})
}
function create(root){
 panel(root,'创作',fold(`<button class="profile" data-go="guide">${pic('map',72)}<span><strong>伴猫前行</strong><small>今天想做点什么？</small></span>${arrow}</button>
 <div class="grid2 cubbies">${nav('studio','paint','画室')}${nav('widgets','camera','记点什么')}${nav('story','journal','写故事')}${nav('future','envelope','寄给未来')}</div>
 <button class="btn plain" data-do="materials">材料与摆件</button>`))
 bind(root,()=>G.go('tools',{tab:1}))
}
function journeyHub(root){
 const s=G.s
 panel(root,'远行',fold(`<button class="profile" data-go="trip">${pic(s.trip?.arrived?'mailcat':'walk',79)}<span><strong>${s.trip?s.trip.arrived?'拆开回信':'看看旅途':'准备出行'}</strong><small>${s.trip?'看看这一路的风景':'带一份便当，去远方走走'}</small></span>${arrow}</button>
 <div class="grid3 cubbies">${nav('bag','backpack','背包')}${nav('shop','store','商店')}${nav('inventory','chest','我的物品')}</div>
 <button class="btn plain" data-go="news">庭院信箱</button>`))
}
function storehouse(root){
 const list=[['catalog','journal','图鉴'],['album','album','相册'],['stories','book','故事'],['museum','paint','博物馆'],['encyclopedia','plant','百科'],['calendar','calendar','日历']]
 panel(root,'收藏',fold(`<div class="grid3 cubbies archive-grid">${list.map(l=>nav(...l)).join('')}</div>
 <div class="storage-totals"><span>收藏了 ${G.s.artworks.length} 件作品</span><i></i><span>${G.s.stories.length} 篇故事</span></div>`))
}
function tools(root,p){
 const t=p.tab||0
 const tabs=['创作','材料','摆件','其他'].map((v,i)=>`<button class="chip ${i===t?'on':''}" data-do="tab${i}">${v}</button>`).join('')
 const mat=['tape','paper','pencil','paint'].map(k=>`<button class="card supply" data-do="${k}">${pic(k,56)}<div><b>${G.items[k].name}</b>${small(G.s.inv[k]?'已解锁，去画室':'去商店看看')}</div></button>`).join('')
 const garden=['plant','chair','lamp','table','cushion','shelf'].map((k,i)=>`<button class="card supply ${G.s.decor===k?'on':''}" data-do="${k}">${pic(k,56)}<span>${['绿植','木椅','台灯','茶几','靠垫','书架'][i]}</span></button>`).join('')
 const contents=[
 `<div class="grid3 cubbies">${nav('studio','paint','画室')}${nav('widgets','camera','拍照')}${nav('story','journal','写故事')}${nav('moment','album','美好瞬间')}${nav('bag','backpack','背包')}${nav('inventory','chest','我的物品')}</div>`,
 `<div class="grid2">${mat}</div>${small('材料只需收集一次，就能一直用。完成一条小路也会收到材料。')}`,
 `<div class="grid3">${garden}</div>${small('选择一个摆件放在当前场景。再点摆件就能换一个。')}<button class="btn soft" data-do="remove">收起摆件</button>`,
 `<div class="settings-group">${row('guide','map','伴猫前行')}${row('catalog','book-open','收藏图鉴')}${row('settings','music-2','声音与季节')}${row('privacy','shield-check','备份与恢复')}</div>`
 ]
 panel(root,'创作与布置',fold(`<div class="tool-tabs">${tabs}</div>${contents[t]}`))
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
 panel(root,'我的花圃',fold(`<div class="profile">${pic('clover',74)}<div><strong>${s.clovers} 株紫色薰衣草</strong>${small(`已采摘 ${esc(s.harvested)} 株`)}</div></div>
 <p>在花圃中轻轻划过，采下紫色薰衣草。花朵会慢慢再开，每天第一次回来还会收到 10 株。</p><div class="profile">${pic('lucky',65)}<div><strong>${esc(s.inv.lucky||0)} 枝蓝色四叶草</strong>${small('有白圈的蓝色薰衣草，是小猫的旅行护身符。')}</div></div>
 <button class="btn" data-do="yard">去庭院采集</button><button class="btn plain" data-go="shop">逛逛商店</button>`))
 bind(root,()=>G.scene('yard'))
}
function news(root){
 const s=G.s
 panel(root,'庭院信箱',fold(`<button class="profile" data-go="${s.trip?'trip':'stories'}">${pic(s.trip?.arrived?'mailcat':'envelope',71)}<div><h3>${s.trip?s.trip.arrived?'小猫带信回来啦':'小猫在旅途中':'小猫的来信'}</h3>${small(s.trip?'点开看看吧':'写过的故事和回信都收在这里。')}</div>${arrow}</button>
 ${s.weekly===false?'':row('week','mail','一周庭院来信',s.weekLetter?'窗台上的信':'留一句话')}${row('future','clock','寄给未来',s.future?.some(l=>l.at<=Date.now())?'有信可拆':'')}
 ${s.returnedAt&&Date.now()-s.returnedAt<86400000?'<p class="card">院子里的花照常开了。小猫把落叶扫成一堆，又堆成另一堆。它给你留着位置。</p>':''}
 <div class="card stack"><h3>给来到庭院的你</h3><p>背包里放一份便当就能出门。小猫不在时，试着从「伴猫前行」挑个小练习，或者收起按钮，听一会儿风。</p></div>
 <h3>庭院日志</h3>${s.events.length?s.events.slice(0,12).map(e=>`<div class="timeline"><b>${new Date(e.createdAt).getMonth()+1}月${new Date(e.createdAt).getDate()}日</b><p>${esc(e.text)}</p></div>`).join(''):small('今天的第一封信，会从哪里寄来呢？')}
 <button class="btn soft" data-go="calendar">翻翻日历</button>`))
}
const choices=(key,opts)=>`<div class="choice">${Object.entries(opts).map(([k,v])=>`<button class="chip" data-do="${key}:${k}" aria-pressed="${String(G.s[key])===k}">${v}</button>`).join('')}</div>`
const toggle=(key,txt)=>`<button class="switchline" role="switch" aria-checked="${!!G.s[key]}" data-do="${key}">${txt}<i></i></button>`
function settings(root){
 const s=G.s,prev=root.querySelector('.panel-body')?.scrollTop||0
 const b=panel(root,'庭院设置',fold(`<div class="settings-group">${row('name','cat','小猫名字',esc(s.name))}</div>
 <div class="card stack"><h3>${icon('sun-moon',21)} 光线与季节</h3>${choices('theme',{auto:'随时间',day:'白昼',night:'夜庭院'})}${choices('season',{auto:'随四季',spring:'春',summer:'夏',fall:'秋',winter:'冬'})}</div>
 <div class="card stack"><h3>${icon('volume-2',21)} 庭院声音</h3>${toggle('muted','全部静音')}<label class="volume">音量<input type="range" min="0" max="100" value="${s.vol}"><b>${s.vol}%</b></label>
 ${choices('ambience',{off:'无',rain:'雨声',wood:'林间',fire:'炭火'})}</div>
 <div class="card stack"><h3>${icon('eye',21)} 阅读与动效</h3>${toggle('reduce','减弱动态效果')}${choices('scale',{100:'标准',115:'较大',130:'大字'})}</div>
 <div class="card stack">${window.isNativeGarden?toggle('notify','小猫回家时提醒我')+small('锁屏可能显示提醒内容，可在系统设置中关闭预览。'):small('浏览器版会在庭院内提示来信，iOS 工程版还可开启系统提醒。')}${row('privacy','shield-check','隐私与数据')}${row('about','info','关于庭院')}</div>
 ${toggle('weekly','一周庭院来信')}
 ${!s.trip&&!G.$('#scene').hidden?'<button class="btn plain" data-do="restart">再走一遍新手引导</button>':''}
 ${G.$('#scene').hidden?'':`<button class="btn plain" data-do="quiet">${icon('eye-off',19)}收起界面，轻点画面恢复</button>`}
 <button class="btn plain" data-do="replay">重看开屏动画</button>`),{full:true,cls:'settings-panel'})
 b.scrollTop=prev
 b.querySelector('input').oninput=e=>{s.vol=Number(e.target.value);e.target.nextElementSibling.textContent=s.vol+'%';G.audio()}
 b.querySelector('input').onchange=()=>{G.save();G.sound('tap')}
 bind(root,async action=>{
  if(action==='replay'){G.close();G.startOver(true);return}
  if(action==='restart'){G.close();G.resumeIntro(true);return}
  if(action==='quiet'){G.close();G.quiet();return}
  if(action==='notify'){
   if(!s.notify&&!(await G.native({action:'authorize'})).ok)return G.toast('可在系统设置中允许庭院发送通知。')
   s.notify=!s.notify;G.schedule()
  }else if(['reduce','muted','weekly'].includes(action))s[action]=!s[action]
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
 <p class="muted" id="usage">${G.s.lastExport?'上次导出 '+new Date(G.s.lastExport).toLocaleDateString():'尚未导出备份'}</p><button class="btn" data-do="export">${icon('download',19)} 导出完整备份</button><button class="btn plain" data-do="import">从备份恢复</button><input type="file" accept=".json,application/json" hidden></div>
 <p class="muted">${G.boundary} 共用设备上的其他人可能看到文字与照片。备份不加密，请只导入自己导出的文件。</p>${G.helpLink}
 <button class="btn soft" data-go="erase">清空本机庭院</button>`),{full:true})
 const usage=root.querySelector('#usage')
 navigator.storage?.estimate?.().then(info=>{if(info.usage)usage.textContent+=' · 本站已用 '+(info.usage/1048576).toFixed(1)+' MB'}).catch(()=>{})
 if(G.loadFailed){root.querySelector('[data-do=export]').hidden=true;root.querySelector('[data-go=erase]').hidden=true}
 const input=root.querySelector('input')
 input.onchange=async()=>{
  const f=input.files[0];if(!f)return
  try{
   if(f.size>128*1024*1024)return G.toast("文件超过 128 MB，暂时无法导入。")
   const data=JSON.parse(await f.text(),(k,v)=>['__proto__','prototype','constructor'].includes(k)?undefined:v)
   if(data.format!=='manman-garden-1'||!valid(data.garden))throw Error()
   if(!valid(G.upgrade(data.garden)))throw Error()
   G.go('restore',{s:data.garden})
  }catch{G.toast('没有读到可用的庭院备份。')}
  finally{input.value=''}
 }
 bind(root,async k=>{
  if(k==='import')input.click()
  else try{await backup()}catch{G.toast('导出中断了，请再试一次。')}
 })
}
const record=x=>!!x&&typeof x==='object'&&!Array.isArray(x)
const list=(v,n,check)=>Array.isArray(v)&&v.length<=n&&v.every(check)
const dict=(obj,check)=>record(obj)&&Object.entries(obj).every(([k,v])=>check(k,v))
const text=(v,n=6000)=>typeof v==='string'&&v.length<=n
const id=v=>text(v,100)&&/^[a-zA-Z0-9_-]+$/.test(v)
const count=n=>Number.isSafeInteger(n)&&n>=0&&n<=1000000000
const timestamp=n=>Number.isSafeInteger(n)&&n>=0&&n<8640000000000000
const image=v=>text(v,16000000)&&/^data:image\/(jpe?g|png|webp);base64,[A-Za-z0-9+/]+=*$/i.test(v)
const dest=v=>id(v)&&Object.hasOwn(G.destinations,v)
const kit=k=>dict(k,(slot,v)=>['food','charm','prop'].includes(slot)&&id(v)&&G.items[v]?.kind===slot&&v!=='disc')
const coord=n=>Number.isFinite(n)&&Math.abs(n)<50000
const color=v=>text(v,10)&&/^#([a-f0-9]{3}|[a-f0-9]{6})$/i.test(v)
function paper(d){
 return record(d)&&d.version===1&&['room','grid','lines','none'].includes(d.template)&&['#FFFAE9','#DBECD2','#DCEAF1','#FCE4CF','#F6DED6','#FFF'].includes(d.paper)
 &&list(d.sources,150,image)&&list(d.strokes,5000,s=>record(s)&&color(s.color)&&coord(s.size)&&s.size>0&&s.points?.length&&list(s.points,20000,p=>coord(p.x)&&coord(p.y)))
 &&list(d.objects,500,o=>record(o)&&id(o.id)&&[o.x,o.y,o.w,o.h,o.angle].every(coord)&&o.w>0&&o.h>0&&
 (o.text?text(o.text,2000)&&color(o.color)&&coord(o.size)&&o.size>0&&text(o.font,200)&&list(o.lines,200,l=>text(l,2000)):o.tape?color(o.tape):o.asset?id(o.asset)&&Object.hasOwn(window.SPRITES,o.asset):count(o.slot)&&o.slot<d.sources.length))
}
function valid(s){
 try{
  if(!record(s)||s.version!==1||!text(s.name,20)||!timestamp(s.createdAt)||!['home','yard'].includes(s.scene)||!['','lamp','cushion','chair','plant','table','shelf'].includes(s.decor))return false
  if(!count(s.clovers)||!count(s.harvested)||!count(s.traveled??0)||!kit(s.bag)||![100,115,130].includes(s.scale)||!Number.isFinite(s.vol)||s.vol<0||s.vol>100)return false
  if(!['discover','harvest','lucky','pack','home',''].includes(s.tutorial)||!['winter','fall','spring','summer','auto'].includes(s.season)||!['auto','day','night'].includes(s.theme)||!['wood','fire','rain','off'].includes(s.ambience))return false
  if(!dict(s.inv,(k,v)=>Object.hasOwn(G.items,k)&&count(v))||!dict(s.plants,(k,v)=>/^(?:[0-9]|1[0-9]|2[0-2])$/.test(k)&&record(v)&&timestamp(v.next)&&typeof v.lucky==='boolean')||!dict(s.exercises,(k,v)=>/^[0-5]-[0-2]$/.test(k)&&timestamp(v)))return false
  if(!dict(s.visits??{},(k,v)=>dest(k)&&count(v))||!dict(s.discovered??{},(k,v)=>Object.hasOwn(G.items,k)&&typeof v==='boolean')||!dict(s.readLetters??{},(k,v)=>dest(k)&&list(v,50000,i=>count(i)&&i<6)))return false
  if(!list(s.songs??[],50000,x=>record(x)&&dest(x.dest)&&id(x.id)&&timestamp(x.at)))return false
  const t=s.trip
  if(t!=null&&(!record(t)||!dest(t.dest)||!kit(t.kit)||!t.kit.food||!id(t.id)||!timestamp(t.at)||!timestamp(t.from)||!text(t.letter,2000)||!text(t.echo??'',40)||![20,1800,7200,14400].includes(t.duration)||!count(t.song??0)||!text(t.mood??'',16)))return false
  const ids=new Set()
  function entry(a){
   if(!record(a)||!timestamp(a.createdAt)||!id(a.id)||ids.has(a.id)||a.mediaRef)return false
   ids.add(a.id)
   const postcard=text(a.image,48)&&/^art\/objects\/(sea|forest|town|hill)\.webp$/.test(a.image)
   return text(a.title,500)&&text(a.body??'',12000)&&text(a.mood??'',30)&&text(a.reflection??'',280)&&(!a.image||postcard||image(a.image))&&(!a.design||paper(a.design))&&(!a.artworkIds||list(a.artworkIds,5000,id))&&count(a.frame??0)
  }
  if(!list(s.artworks,20000,entry)||!list(s.stories,20000,a=>entry(a)&&list(a.artworkIds,5000,id))||!list(s.events,100000,a=>record(a)&&timestamp(a.createdAt)&&text(a.text,1000)))return false
  if(!list(s.future??[],3,a=>id(a.id)&&timestamp(a.at)&&timestamp(a.createdAt)&&text(a.text,140))||!text(s.nextWeek??'',40))return false
  if(s.weekLetter&&(!record(s.weekLetter)||!text(s.weekLetter.note,1000)||!text(s.weekLetter.echo,40)||!timestamp(s.weekAt)))return false
  return ['notify','muted','reduce','weekly','paused'].every(k=>s[k]===undefined||typeof s[k]==='boolean')
 }catch{return false}
}
G.valid=valid
G.recover=()=>{
 G.loadFailed=true;G.s=G.defaults()
 G.$('#prologue').hidden=true;G.$('#intro').hidden=true
 G.go('recovery')
}
G.register({recovery(root){
 const b=panel(root,'庭院暂时没能打开',fold('<p>没有改写本机记录。请先解锁设备后重试，或选择自己的备份文件恢复。</p><button class="btn" data-do="retry">重新读取</button><button class="btn plain" data-go="privacy">从备份恢复</button>'+G.helpLink))
 root.querySelector('[data-close]').hidden=true
 b.querySelector('[data-do]').onclick=()=>location.reload()
}})
async function backup(){
 const out=JSON.stringify({format:'manman-garden-1',garden:G.s})
 if(new Blob([out]).size>128*1024*1024)G.toast('备份超过 128 MB，当前版本暂不支持导入这么大的文件。',5500)
 if(!await G.share('寄心庭院-'+G.day()+'.json',out))return G.toast('已取消或未能导出备份。')
 G.s.lastExport=Date.now();G.save()
 G.toast('备份已交给系统，请确认文件已保存。')
}
function confirmData(root,{s}){
 const replacing=!!s
 panel(root,replacing?'恢复这座庭院？':'确定要清空吗？',fold(`<div class="row">${pic('sleep',112)}</div>
 <p>${replacing?'将用「'+esc(s.name)+'」的备份替换当前进度、相册和故事。':'这台设备上的旅行、库存、故事和所有作品都会清除。'}此操作无法撤销。</p>${G.loadFailed?'':'<button class="btn plain" data-do="backup">先导出当前进度</button>'}
 <button class="btn soft" data-do="ok">${replacing?'确认替换':'确认清空'}</button><button class="btn plain" data-back>先保留现状</button>`))
 bind(root,async(k,btn)=>{
  if(k==='backup')return backup().catch(()=>G.toast('导出中断，请重试。'))
  btn.disabled=true
  const failed=G.loadFailed;G.loadFailed=false
  const old=G.s;G.musicReset();G.s=G.upgrade(s);G.s.notify=false
  if(!await G.save()){G.loadFailed=failed;G.s=old;G.refresh();btn.disabled=false;return}
  await G.schedule()
  if(failed)return location.reload()
  G.audio();G.close()
  if(replacing){G.reloadGarden();G.tick();G.toast('庭院已经恢复。')}
  else G.startOver()
 })
}
function about(root){
 panel(root,'关于庭院',fold(`<div class="row">${pic('walk',119)}</div><h3 style="text-align:center">把心事种下，慢慢长出光</h3>
 <p>橘猫阿禾住在一座会寄明信片的庭院。风景信来自预先写好的故事，庭院不会解读你的文字。你可以改它的名字，为它挑一份便当，也可以在没有目的地的日子里，涂一张画。</p>
 ${small('寄心庭院 2.2.1　·　橘猫旅行手账<br>标题使用站酷快乐体，小图标使用 Lucide。')}
 <p class="muted">${G.boundary}</p>${G.helpLink}<button class="btn" data-go="guide">和小猫做个练习</button><button class="btn plain" data-go="privacy">查看隐私说明</button>`))
}
G.register({create,journeyHub,tools,encyclopedia,storehouse,settings,privacy,restore:confirmData,erase:confirmData,purse,news,menu,about})
})();
