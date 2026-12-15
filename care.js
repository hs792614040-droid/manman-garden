(function(){
'use strict'
const {esc,icon,pic,panel}=G
G.boundary='寄心庭院用于陪伴、记录与艺术表达，不提供心理诊断或治疗，也不替代心理咨询、精神科诊疗或危机干预。'
G.helpLink='<button type="button" class="btn plain" data-go="hardday">如果今天很难熬</button>'
G.moods=['轻快','期待','踏实','安静','想念','孤单','委屈','烦躁','不安','疲惫','低落','说不清']
G.colors=['#F5CA64','#ED9B42','#A8C686','#708D54','#D36B58','#8A79A8','#D9A0A8','#C96F4A','#B08B5E','#577BA1','#9E778E','#C9BBA4']
G.extraLetters=[
 "今天潮水退得很远。我沿着湿湿的沙线走了很久，捡到一小片被磨圆的玻璃。它原来是什么，已经看不出来了；现在它只是一块很漂亮的石头。",
 "有一只海鸥一直跟着我。我停，它也停；我走，它也走。后来我们一起看了一会儿海，谁也没说话。",
 "下午下了几分钟太阳雨。我躲到礁石后面，把尾巴收好，数着雨点掉进海里。数到二十七，天就晴了。",
 "今天林子里很安静，连叶子都不怎么响。我走得很慢，偶尔停下来闻一闻树根。后来在一棵很大的树下坐了一会儿，直到影子盖住了我的尾巴。",
 "下过雨的苔藓很滑。我摔了一跤，不疼，就是有点懵。坐起来的时候，看见旁边冒出了一朵小蘑菇。",
 "我在树洞里待了很久。里面黑黑的、暖暖的，能听见自己的呼吸。等我出来，外面还是原来的样子，好像什么都没耽误。",
 "巷子里的伞一把接一把地开。我没带伞，就在屋檐下站着，看雨把青石板洗得发亮。等雨小了再走，也不迟。",
 "今天路过一家修表的小店。老师傅戴着放大镜，头也不抬。我在门口看了一会儿，觉得心里也跟着慢了下来。",
 "风铃今天只响了两声。我抬头找风，没找到。它大概只是路过吧。",
 "今天有雾，远处的山只露出一个尖。我坐在石头上等了一会儿，雾没散。没散就没散吧，我看见了雾里的树。",
 "爬到一半，我有点想回去了。就在原地歇了一小会儿，喝了两口水。然后我又往上走了几步——也没有一定要走到哪里。",
 "山顶的风把我的耳朵吹得往后倒。我对着山那边喵了一声，没有回音。但我听见了自己喵得有多大声。"
]
const paths=['安顿','表达','发现','联结','创造','整理']
const subtitles=['先慢下来，回到手边','把心里的话放下来','看看身边的光','想起某个人，或想被陪一会儿','玩一会儿，不管像不像','给今天收个尾']
// Keep the original media-based exercise keys in every save.
const tasks=[
["5-0","free","慢慢画一条线","挑一支顺手的笔，让线条跟着手走，不必画成什么；画到想停就停。用贴纸或文字也可以。","手是快还是慢？哪一小段松了一点？"],
["3-0","furniture","窗边的椅子","把小椅子拖到你想待的位置，窗外画真实风景或你希望看到的；没有窗，就画一扇。","如果此刻能坐在这儿，你想待多久？"],
["2-2","free","手边的形状","找三样手边的小东西，沿着轮廓画几条线，不追求像。","你注意到哪样东西以前没发现的细节？"],
["1-0","note","今天的天气","如果此刻的心情是一种天气，它会是什么？选个颜色，再写一句旁白；不想写，只选颜色也可以。","留在纸上后，此刻你是什么感觉？不变也可以。"],
["1-1","story","一角日常","从今天挑一个小到不用费力就能想起的细节：一个声音、一种气味、一句话，写三五行。","为什么是它留了下来？"],
["5-1","craft","一张没有字的信","不用写字，用贴纸拼一封信——给某个人、给未来的自己，或谁也不给。","你想让谁看到？还是只留给自己？"],
["0-0","moment","寻找一束光","找一束今天的光（窗台、墙角、指尖都行），拍下、画下或写下它，再取个名字；找不到光，拍下让你烦的东西也算。","你给它取了什么名字？"],
["0-1","moment","散步的颜色","出门或在家走走时，找一件和天空同色的东西；不方便出门，就从窗边或记忆里找。","这个颜色今天让你觉得舒服吗？"],
["5-2","moment","藏起一件小事","给今天一个普通到差点被忘掉的瞬间拍张照，或留一句话；不需要有意义。","明天再看，你会想起今天的什么？"],
["3-2","furniture","小小会客室","摆一张桌子、几把椅子、一点绿植；想象会来什么客人——也可以谁也不请，只留给自己。","只接待一个人，你希望是谁？想一个人待着，也很好。"],
["4-1","story","给旧照片配音","选一张相册里的照片，让里面的东西说两句话；可以开心，也可以那天其实有点累。不舒服就换一张。","哪一句最像你当时没说出来的一句话？"],
["0-2","craft","寄一张风景","画一个你希望阿禾替你去的地方，或你想再回去的地方，贴一枚纪念物。","这封信能寄到一个人手里，你想寄给谁？"],
["2-0","craft","撕一片春天","挑几样小贴纸，放大、旋转、叠成一座你说了算的花园；乱一点也没关系。","你最喜欢哪一角？"],
["2-1","craft","拼出一顿饭","把喜欢的便当摆上纸，再画一杯想喝的饮料；吃不下饭的日子，只画一杯温水也可以。","这顿饭能分给一个人，你会分给谁？"],
["4-0","story","一只猫的开头","从清晨，门口多了一只纸袋开始写一段小故事；写三句也行，不写完也行。","纸袋里装了什么？你希望故事往哪儿走？"],
["3-1","furniture","给猫留个角落","摆好靠垫和灯，给阿禾留一块午睡的地方；也可以顺手给自己留一个。","这个角落里，有什么是你也想拥有的？"],
["1-2","note","寄给明天","做一张便签，写一句明早的你愿意听到的话；写不出温暖的，写明早先别骂自己也可以。","明早看到它，你希望自己是什么感觉？"],
["4-2","free","画一个结尾","如果故事停在一个温暖的地方，那一页会是什么样子？此刻不想要温暖，停在真实的地方也可以。","这个结尾，是你希望的，还是你已经拥有的？"]
].map(([id,mode,title,prompt,question],index)=>({id,mode,title,prompt,question,group:Math.floor(index/3)}))
const group=i=>tasks.filter(t=>t.group===i)
const count=i=>group(i).filter(t=>G.s.exercises[t.id]).length
const done='<button class="btn" data-close>回到庭院</button>'
function page(root,title,html,full=false){
 return panel(root,title,'<div class="stack care">'+html+'</div>',{full})
}
function hardday(root){
 const contacts=[['120','医疗急救'],['110','报警求助'],['12356','全国统一心理援助热线'],['12355','青少年服务台']]
 const body=page(root,'如果今天很难熬',`
 <div class="card stack"><h3>先不用急着好起来</h3><p>如果你有伤害自己的念头、已经受伤或正处于危险中，请先远离可能伤到自己的东西，去有人的地方，让信任的人陪着你，立即联系急救或警方。如果担心自己会伤害他人，先远离对方并求助。</p>
 <b>中国大陆 · 点号码拨打</b>
 ${contacts.map(([n,t])=>`<div class="contact"><a href="tel:${n}" aria-label="拨打 ${n} ${t}"><b>${n}</b> ${t}</a><button class="chip" data-copy="${n}" aria-label="复制 ${n}">复制</button></div>`).join('')}
 <p class="muted">心理援助和青少年服务时间因地而异。紧急时请先拨 120 或 110。其他地区请联系当地紧急服务。未满 18 岁也可以先找信任的成年人。</p></div>
 <div class="card stack"><h3>不想打电话时</h3><p class="selectable">可以把这句话发给信任的人：“我现在不太好，能陪我一会儿吗？”需要就医时也可以直接说：“请陪我去医院。”</p>
 <p>如果此刻安全，试着感受脚底的地面，看看周围三样东西。觉得不舒服就停下。</p>
 <p class="muted">可以先询问热线的保密范围。紧急危险或未成年人受侵害时可能需要联动救助。</p></div>
 <p class="muted">${G.boundary} 这里没有人实时查看你的记录，也不会替你呼叫救援。</p>${done}`,true)
 body.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{
  try{await navigator.clipboard.writeText(b.dataset.copy);G.toast('号码已复制')}
  catch{const range=document.createRange();range.selectNodeContents(b.previousElementSibling.firstElementChild);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);G.toast(document.execCommand('copy')?'号码已复制':'请长按号码复制')}
 })
}
function guide(root){
 const b=page(root,'伴猫前行',`
 <h3>今天想做点什么？</h3><p class="muted">走到哪里都可以。已留下 ${Object.keys(G.s.exercises).length} 个爪印。</p>
 ${paths.map((t,i)=>`<button class="card path" data-path="${i}">${pic('guide'+i,66)}<span><b>${t}</b><small>${subtitles[i]}</small></span><span class="paws">${icon('paw-print',17).repeat(count(i))}</span>${icon('chevron-right',18)}</button>`).join('')}
 <p class="muted">如果此刻不太好受，这里有一些能马上找到人的方式。</p>${G.helpLink}`,true)
 for(const el of b.querySelectorAll('[data-path]'))el.onclick=()=>G.go('practice',{i:+el.dataset.path})
}
const rest=[
 ['跟阿禾呼吸','约 1 分钟','可以跟着小猫，轻轻吸气约 4 秒，慢慢呼气约 6 秒。不用数得准，不舒服就停下，看看窗外。'],
 ['五感着陆','约 2 分钟','找三样看得见的东西、两种听得到的声音、一样摸得到的东西。只看到一样，也很好。'],
 ['一杯水','约 1 分钟','去倒一杯水，温的、凉的都行。慢慢喝一口。喝完了，或者只是去倒了一杯，都算。']
]
function settle(root,{i}){
 const [title,time,copy]=rest[i]
 const b=page(root,title,`<div class="row ${i===0?'breathing':''}">${pic('sleep',115)}</div><p>${copy}</p>
 <p class="muted">${time} · 随时可以停下来</p><h3>此刻心里怎么样？</h3>
 <div class="row feelings">${['松了一点','差不多','更沉了'].map((v,j)=>`<button class="chip" data-feel="${j}">${v}</button>`).join('')}</div>
 <p role="status"></p>${G.helpLink}<button class="btn" data-back>跳过</button>`)
 for(const btn of b.querySelectorAll('[data-feel]'))btn.onclick=()=>{
  b.querySelector('.feelings').hidden=true
  b.querySelector('[role=status]').textContent=btn.dataset.feel==='2'?'先歇一会儿吧。这不是你的错。可以去摸摸猫，或找信任的人陪你。':'谢谢你给自己留了这一会儿。'
  b.querySelector('[data-back]').textContent='先到这里'
 }
}
function practice(root,{i}){
 const b=page(root,paths[i],`<p>${subtitles[i]}</p>
 ${i===0?rest.map(([t,time],j)=>`<button class="btn plain" data-rest="${j}">${t} · ${time}</button>`).join(''):''}
 ${group(i).map(t=>`<button class="card lesson" data-task="${t.id}">${icon(G.s.exercises[t.id]?'paw-print':'leaf',19)}<div><h3>${t.title}</h3><p class="muted">${t.prompt}</p></div>${icon('chevron-right',16)}</button>`).join('')}
 <p class="muted">保存作品会留下一个爪印。只想试试不保存，也完全可以。三件都做过会有纪念章和小礼物。</p><button class="btn plain" data-back>换一条小路</button>`,true)
 for(const el of b.querySelectorAll('[data-task]'))el.onclick=()=>G.go('begin',{id:el.dataset.task})
 for(const el of b.querySelectorAll('[data-rest]'))el.onclick=()=>G.go('settle',{i:+el.dataset.rest})
}
function begin(root,{id}){
 const t=tasks.find(t=>t.id===id)
 const b=page(root,t.title,`<p>${t.prompt}</p><p class="muted">这里没有作业，也不做治疗。挑一个此刻做得动的，不舒服就跳过，不用勉强自己表达最难受的事。</p><button class="btn" data-begin>开始</button><button class="btn plain" data-back>换一个</button><button class="btn plain" data-close>先不做，回庭院</button>`)
 b.querySelector('[data-begin]').onclick=()=>G.replace(['moment','story'].includes(t.mode)?t.mode:'studio',{mode:t.mode,prompt:t.prompt,practice:id})
}
G.practiceDone=id=>{
 const t=tasks.find(t=>t.id===id)
 if(!t)return
 let gift=''
 if(!G.s.exercises[id]){
  G.s.exercises[id]=Date.now();G.log('和小猫一起完成了「'+t.title+'」')
  if(count(t.group)===3){
   const k=['tape','paper','pencil','paint'].find(k=>!G.s.inv[k])||'crepe'
   G.s.inv[k]=(G.s.inv[k]||0)+1
   gift='收到了「'+paths[t.group]+'」纪念章和'+G.items[k].name
   G.log(gift)
  }
 }
 return {question:t.question,gift}
}
function reflect(root,{item,question,gift}){
 const b=page(root,'想多留一句吗？',`<div class="row">${pic('cat',92)}</div><p>${gift||'谢谢你给自己留了这一会儿。'}</p>
 <button class="btn" data-note>记一句（可选）</button>
 <label class="stack" hidden>${question}<textarea maxlength="280" rows="3"></textarea><button class="btn" data-keep>收好这一句</button></label>
 <button class="btn plain" data-back>就这样</button>${G.helpLink}`)
 b.querySelector('[data-note]').onclick=e=>{e.target.hidden=true;b.querySelector('label').hidden=false;b.querySelector('textarea').focus()}
 b.querySelector('[data-keep]').onclick=()=>{const v=b.querySelector('textarea').value.trim();if(v){item.reflection=v;G.save()}G.back()}
}
G.register({hardday,guide,practice,begin,reflect,settle})
const DAY=86400000
const stamp=t=>new Date(t).toLocaleDateString('zh-CN',{month:'numeric',day:'numeric'})
const moods=()=>[...G.s.artworks,...G.s.stories].filter(a=>G.moods.includes(a.mood)).sort((a,b)=>b.createdAt-a.createdAt)
G.recentMood=()=>moods()[0]?.mood||''
G.moodRow=()=>`<div class="card stack"><h3>此刻的心情</h3><small>点一下，种下今天的一朵花。</small><div class="mood-row">${G.moods.map((m,i)=>`<button data-flower="${i}" style="--petal:${G.colors[i]}">${icon('flower-2',18)}${m}</button>`).join('')}</div></div>`
G.bindMoods=root=>{
 for(const btn of root.querySelectorAll('[data-flower]'))btn.onclick=()=>{
  const mood=G.moods[+btn.dataset.flower]
  const item={id:G.id(),type:'moment',title:mood+'的一刻',body:'',mood,createdAt:Date.now()}
  G.s.artworks.unshift(item);G.save();G.redraw();G.toast('这份心情，已经放在这里了。')
 }
}
G.flowers=t=>{
 const all=moods(),today=new Date(),month=new Date(t)
 const entries=all.filter(a=>new Date(a.createdAt).getFullYear()===month.getFullYear()&&new Date(a.createdAt).getMonth()===month.getMonth())
 const summary=G.moods.map(m=>[m,entries.filter(a=>a.mood===m).length]).filter(x=>x[1]).map(([m,n])=>m+' '+n+' 次').join('，')
 const days=Array.from({length:7},(_,i)=>{
  const d=new Date(today);d.setDate(d.getDate()-6+i)
  const here=all.filter(a=>G.day(new Date(a.createdAt))===G.day(d))
  return `<span aria-label="${stamp(d)} ${here.map(a=>a.mood).join(' ')||'空白'}">${d.getDate()}<i>${here.slice(0,3).map(a=>`<b style="color:${G.colors[G.moods.indexOf(a.mood)]}">✿</b>`).join('')||'·'}</i></span>`
 }).join('')
 return `<div class="card"><b>近七天的花</b><div class="flower-week">${days}</div><p class="muted">${month.getMonth()+1} 月 · ${summary?summary+'。':'空白的那天，草地也在休息。'}颜色只代表心情。</p></div>`
}
G.visit=()=>{
 const s=G.s,now=Date.now(),last=s.lastVisit||s.createdAt
 if(now-last>=7*DAY&&now-(s.returnedAt||0)>=14*DAY)s.returnedAt=now
 s.lastVisit=now
 if(s.weekly===false||now-(s.weekAt||s.createdAt)<7*DAY)return
 const since=Math.max(s.weekAt||s.createdAt,now-7*DAY)
 const inside=a=>a.createdAt>=since&&a.createdAt<=now
 const art=s.artworks.filter(inside),stories=s.stories.filter(inside),cards=art.filter(a=>a.type==='postcard')
 const words=moods().filter(inside).map(a=>a.mood)
 const note=art.length||stories.length?
  `这周，院子里多了 ${art.length} 件作品和 ${stories.length} 篇故事。${cards.length?'其中有 '+cards.length+' 张旅行明信片。':''}${words.length?'“'+words[0]+'”也来过。小猫把这两个字放在窗台上，晒得暖暖的。':''}`:
  '这一周院子很安静。风来过，把落叶扫到了门口。你不在，花也照常开着。'
 s.weekAt=now
 s.weekLetter={note,echo:s.nextWeek||'',gift:false,kept:false}
 s.nextWeek=''
}
function week(root){
 const s=G.s,w=s.weekLetter
 const body=page(root,'一周庭院来信',`
 <div class="row">${pic('mailcat',95)}</div>
 ${w?`<article class="card stack"><h3>${stamp(s.weekAt)} · 窗台上的信</h3><p>${esc(w.note)}</p>
 ${w.echo?`<p>上周你给今天的话：“${esc(w.echo)}”</p>`:''}
 <button class="btn soft" data-gift ${w.gift?'disabled':''}>${w.gift?'已收下蓝色四叶草':'收下这枝蓝色四叶草'}</button>
 <button class="btn plain" data-archive ${w.kept?'disabled':''}>${w.kept?'已收进故事':'收进故事'}</button></article>`:'<p>第一封信会在七天后放进信箱。不用每天来。</p>'}
 <label class="stack">给下周的你留一句话（可选）<input maxlength="40" value="${esc(s.nextWeek)}"></label>
 <button class="btn" data-next>收好留言</button><button class="btn plain" data-close>这周先不看</button>`)
 body.querySelector('[data-next]').onclick=()=>{s.nextWeek=body.querySelector('input').value;G.save();G.back()}
 if(!w)return
 body.querySelector('[data-gift]').onclick=e=>{if(w.gift)return;w.gift=true;s.inv.lucky=(s.inv.lucky||0)+1;G.save();e.target.disabled=true;e.target.textContent='已收下蓝色四叶草'}
 body.querySelector('[data-archive]').onclick=e=>{if(w.kept)return;w.kept=true;s.stories.unshift({id:G.id(),title:stamp(s.weekAt)+' · 一周庭院来信',type:'story',body:w.note+(w.echo?'\n'+w.echo:''),createdAt:Date.now(),artworkIds:[]});G.save();e.target.disabled=true;e.target.textContent='已收进故事'}
}
function future(root,p){
 const letters=G.s.future ||= [],now=Date.now()
 const b=page(root,'寄给未来',`<p class="muted">只留在本机，最多存三封未拆的信。到时间后，来信箱看看。</p>
 ${letters.map((l,i)=>`<div class="card stack"><b>${stamp(l.createdAt)} 写下的信</b>${l.at<=now||p.open===l.id?`<p class="selectable">${esc(l.text)}</p><button class="btn plain" data-reply="${i}">收进故事</button>`:`<button class="chip" data-open="${i}">${stamp(l.at)} 开启 · 提前拆信</button>`}<button class="chip" data-remove="${i}">删除</button></div>`).join('')}
 ${letters.length<3?'<textarea maxlength="140" aria-label="给未来的自己" placeholder="给未来的自己留几句话"></textarea><select aria-label="收信日期"><option value="7">7 天后</option><option value="30">30 天后</option><option value="90">90 天后</option></select><button class="btn" data-send>把信放进信箱</button>':''}`,true)
 b.onclick=e=>{
  const d=e.target.closest('button')?.dataset;if(!d)return
  if('send' in d){
   const text=b.querySelector('textarea').value.trim();if(!text)return G.toast('先写一句话吧。')
   letters.push({id:G.id(),text,at:now+Number(b.querySelector('select').value)*DAY,createdAt:now})
  }else if('open' in d){if(!confirm('现在就拆开这封信吗？'))return;p.open=letters[d.open].id}
  else if('remove' in d){if(!confirm('删除这封信吗？'))return;letters.splice(+d.remove,1)}
  else if('reply' in d){const [l]=letters.splice(+d.reply,1);G.s.stories.unshift({id:G.id(),type:'story',title:'来自过去的你',body:l.text,createdAt:now,artworkIds:[]})}
  else return
  G.save();G.redraw()
 }
}
G.register({week,future})
})();
