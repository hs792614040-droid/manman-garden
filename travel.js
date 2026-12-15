/* 寄心庭院 · 铜铃杂货铺、旅行背包和邮路 */
(() => {
  'use strict';
  const G = window.G;
  const state = () => G.s;
  const label = { food: '便当', prop: '道具', charm: '护身符', gift: '特产', material: '材料', exchange: '兑换' };
  const goods = {
    waffle: ['奶油华夫饼', 'food', 10, '格子里藏着甜甜的奶油。', '用蜡纸包好，慢慢吃就不沾爪。'],
    crepe: ['草莓可丽饼', 'food', 30, '把新鲜草莓卷进柔软的薄饼。', '一口咬下去，春天就到了。'],
    wrap: ['田园蔬菜卷', 'food', 50, '薄饼裹着清脆的时蔬。', '走累了，在树荫下就着风吃。'],
    rice: ['番茄蛋包饭', 'food', 80, '金黄的蛋皮盖住一小座饭山。', '山顶挤上番茄酱，刚好画一颗心。'],
    lucky: ['蓝色四叶草', 'charm', 0, '把这枝蓝色薰衣草夹进背包。', '这趟会多带回一份特产，花香会留在旅途上。'],
    disc: ['拾音唱片', 'prop', 20, '每次旅行归来，带回一首新曲。', '买一次就好，不用装进背包。'],
    camera: ['口袋相机', 'prop', 50, '给沿途的风景再拍一张特写。', '随身带上，相册里会多一张纪念照。可反复使用。'],
    umbrella: ['散步小伞', 'prop', 80, '晴天遮太阳，雨天收集水珠。', '带上它的每次旅行都会捎回一枝蓝色四叶草。可反复使用。'],
    tape: ['花纹胶带', 'material', 10, '把风景贴在喜欢的角落。', '在创作台永久解锁胶带贴纸。'],
    paper: ['手账纸', 'material', 30, '把心事轻轻放在格子里。', '在创作台永久解锁方格与横纹纸。'],
    pencil: ['绘图铅笔', 'material', 50, '顺着一片叶子的轮廓，慢慢画。', '在创作台永久解锁细线铅笔。'],
    paint: ['随心颜料', 'material', 80, '为今天调一种独有的颜色。', '在创作台永久解锁自选色板。'],
    shell: ['潮汐贝壳', 'gift', 0, '海风把这只小耳朵留在沙滩上。', '来自听潮湾，也可以在商店换些旅途补给。'],
    acorn: ['橡树果实', 'gift', 0, '森林里掉下来的小小礼物。', '来自橡果林，也可以在商店换些旅途补给。'],
    bell: ['屋檐风铃', 'gift', 0, '巷子里的风有清脆的声音。', '来自铃声小镇，也可以在商店换些旅途补给。'],
    tea: ['山间茶叶', 'gift', 0, '一片小叶子，把一整座山捎回家。', '来自云雾山，也可以在商店换些旅途补给。']
  };
  const items = G.items = Object.fromEntries(Object.entries(goods).map(([key, [name, kind, price, line1, line2]]) =>
    [key, { key, name, kind, price, line1, line2, desc: line1 + line2, lasting: ['prop', 'material'].includes(kind) }]));
  const places = G.destinations = {
    sea: { name: '听潮湾', gift: 'shell', desc: '沿着浪花散步', notes: [
      '我在沙滩上留了两行爪印。等我转身，海浪已经替我擦掉了。于是我又跑了一遍。',
      '海水退去时，沙子里露出一颗小贝壳。我把它放在耳边，听了好久好久。',
      '浪花一朵朵跑来找我。我没躲开，湿了两只前爪，刚好踩出两朵小花。'
    ] },
    forest: { name: '橡果林', gift: 'acorn', desc: '听树叶讲故事', notes: [
      '我在树荫底下坐了好一会儿，阳光慢慢从耳朵尖挪到了尾巴上。回来时，连胡须都是暖的。',
      '有一颗橡果骨碌碌滚到脚边。我跟着它拐了个弯，发现一条从没走过的小路。',
      '风一吹，满树的叶子都在说话。我听不懂，就轻轻地喵了一声。'
    ] },
    town: { name: '铃声小镇', gift: 'bell', desc: '钻进安静的小巷', notes: [
      '绕过巷子口，一串风铃叮当响。我走一步，它响一下，像有个小伙伴一直陪我回家。',
      '今天拐进一条小街，闻见面包刚出炉的香味。我在门口坐了一阵，带回了满口袋的香气。',
      '我在一扇小窗前停了脚。玻璃上有朵云，还有一只橘猫。我们互相眨了眨眼。'
    ] },
    hill: { name: '云雾山', gift: 'tea', desc: '去山坡上等一朵云', notes: [
      '我没走到山顶。半山腰有块石头，坐着正好能看见云一朵一朵飘过去。那就是我今天的目的地了。',
      '刚才有一朵云和我一起爬山。它走得比我慢，我就在山坡上等了等它。',
      '下山时，风把茶香装进了背包。打开它的时候，记得先闻一闻。'
    ] }
  };
  const routes = Object.keys(places);
  const lunchNotes = {
    waffle: '华夫饼上的奶油沾到了胡须上，我用爪子擦了好久。',
    crepe: '可丽饼里最甜的那颗草莓，被我留到了最后一口。',
    wrap: '吃蔬菜卷时，咔嚓咔嚓的声音把一只小鸟也引来了。',
    rice: '打开饭盒，蛋包饭还是暖的。我认出了你画的那颗番茄爱心。'
  };
  routes.forEach((k,i)=>places[k].notes.push(...G.extraLetters.slice(3*i,3*i+3)));
  const regular = [[1800, '短途', '半小时'], [7200, '远行', '2 小时'], [14400, '漫游', '4 小时']];
  const slots = ['food', 'charm', 'prop'];
  const shopTabs = ['food', 'prop', 'material', 'exchange'];
  const invTabs = ['food', 'prop', 'charm', 'gift'];
  const offerings = { waffle: 1, lucky: 1, crepe: 2, wrap: 3 };
  const keysByKind = kind => Object.keys(items).filter(k => items[k].kind === kind);
  const qty = key => Number(state().inv[key]) || 0;
  const collected = key => Boolean(qty(key) || state().discovered?.[key]);
  const validBag = () => Object.fromEntries(slots.map(k => [k, state().bag[k]]).filter(([kind, k]) => items[k]?.kind === kind && qty(k) > 0));
  const esc = value => G.esc(String(value ?? ''));
  const img = (key, cls = 't-art') => `<img class="${cls}" alt="" draggable="false" src="${esc(G.asset(key))}">`;
  const ico = (key, size = 17) => G.icon(key, size);
  const cash = n => `<span class="t-cash" aria-label="${n} 株紫色薰衣草">${G.pic('clover', 22)}${n}</span>`;
  const sceneName = () => esc(state().name);
  const existing = key => items[key].lasting && qty(key) > 0;
  const setQty = (key, amount) => {
    const s = state();
    s.discovered ||= {};
    if (amount > 0 || qty(key)) s.discovered[key] = true;
    s.inv[key] = Math.max(0, qty(key) + amount);
  };
  const countTrade = () => keysByKind('gift').reduce((acc, k) => acc + qty(k), 0);
  const action = (id, text, cls = '') => `<button type="button" class="btn ${cls}" data-tv="${id}">${text}</button>`;
  const tabs = (list, which) => `<div class="t-tabs">${list.map(k => `<button type="button" data-tv="tab:${k}" aria-pressed="${k === which}">${label[k]}</button>`).join('')}</div>`;
  const slimBtn = (id, text) => `<button type="button" class="t-link" data-tv="${id}">${text} ${ico('chevron-right', 15)}</button>`;
  const view = (root, title, html, full, name) => {
    const content = `<div class="t-wrap ${name}">${html}</div>`;
    const body = root.querySelector('.panel-body');
    if (body && root.getAttribute('aria-label') === title) {
      // 原地更新选择，让货架保持静止，也保留滚动位置。
      const top = body.scrollTop;
      body.innerHTML = content;
      body.scrollTop = top;
    } else G.panel(root, title, content, { full, cls: 't-panel' });
  };
  function bind(root, handlers) {
    const wrap = root.querySelector('.t-wrap');
    let hold;
    const cancel = () => clearTimeout(hold);
    wrap.addEventListener('pointerdown', e => {
      const key = e.target.closest('.t-good,.t-thumb')?.dataset.tv?.split(':')[1];
      if (key && items[key]) hold = setTimeout(() => {
        if (wrap.isConnected) showItem(key, 'long');
      }, 600);
    });
    for (const name of ['pointerup','pointermove','pointercancel','pointerleave']) wrap.addEventListener(name,cancel);
    wrap.addEventListener('click', e => {
      const btn = e.target.closest('[data-tv]');
      if (!btn || btn.disabled) return;
      const [actionName, data] = btn.dataset.tv.split(':');
      handlers[actionName]?.(data, btn);
    });
  }
  function showItem(key, mode) {
    G.go('travelItem', { key, mode });
  }
  function store(root, opts = {}) {
    const tab = shopTabs.includes(opts.tab) ? opts.tab : 'food';
    const exchange = tab === 'exchange';
    const keys = exchange ? Object.keys(offerings) : keysByKind(tab);
    const key = keys.includes(opts.key) ? opts.key : keys[0];
    const item = items[key];
    const costTag = k => exchange ? `<span class="t-cash">特产 × ${offerings[k]}</span>` : existing(k) ? `<span class="t-cash">${ico('check')} 已得</span>` : cash(items[k].price);
    const display = `<div class="t-store"><div aria-hidden="true" class="t-awning">${'<i></i>'.repeat(11)}</div>
      <div class="t-plank">
        ${keys.map(k => `<button type="button" class="t-good" aria-pressed="${key === k}" data-tv="select:${k}">
          <span class="t-good-plate">${img(k)}<span class="t-price">${costTag(k)}</span></span>
          <span class="t-good-name">${items[k].name}</span></button>`).join('')}
        <i class="t-shelf" aria-hidden="true"></i>${keys.length > 2 ? '<i class="t-shelf" aria-hidden="true"></i>' : ''}
      </div></div>`;
    const bottomTitle = key==='disc'&&existing(key)?'听唱片':existing(key) ? (tab === 'material' ? '已解锁' : '装进背包') : exchange ? '兑换' : '购买';
    const canPack = key!=='disc'&&!state().trip && !existing(key) && qty(key) > 0 && state().bag[item.kind] !== key;
    const subaction = key==='disc'&&!existing(key)?action('listen','留声机','soft'):tab === 'material' ? action('tools', '去创作', 'soft') : action('bag', ico('backpack') + (canPack ? ' 装进背包' : ' 背包'), 'soft');
    const count = existing(key) ? '可反复使用' : `持有 ${qty(key)} 份`;
    view(root, '庭院商店', `<div class="t-head">${cash(state().clovers)}
        ${exchange ? `<small>可兑换的特产 · ${countTrade()} 份</small>` : slimBtn('inv', '我的物品')}</div>
      ${tabs(shopTabs, tab)}${display}
      <div class="t-shop-note"><div class="t-slip" aria-live="polite">
        <div class="t-row"><b>${item.name}</b><small>${count}</small></div>
        <p>${item.line1}</p><p>${item.line2}</p>
      </div>${img(tab === 'material' ? 'guide2' : exchange ? 'mailcat' : tab === 'prop' ? 'walk' : 'cat', 't-shop-cat')}</div>
      <div class="t-bottom">${subaction}${existing(key) && tab === 'material' ? `<span class="t-own">${ico('check')} ${bottomTitle}</span>` : action('buy', bottomTitle)}</div>`, true, 't-shop');
    const update = (nextTab, nextKey) => {
      opts.tab = nextTab;
      opts.key = nextKey;
      store(root, opts);
    };
    bind(root, {
      select: k => update(tab, k),
      tab: k => update(k),
      listen:()=>G.go('music'),
      buy: () => {
        if(key==='disc'&&existing(key))return G.go('music');
        if (existing(key)) {
          if (tab === 'prop') equip(key);
          return;
        }
        G.go('purchase', { key, exchange });
      },
      inv: () => G.go('inventory', { tab: invTabs.includes(tab) ? tab : (exchange ? 'gift' : 'food') }),
      bag: () => canPack ? equip(key) : G.go('bag', { tab: item.kind }),
      tools: () => G.go('studio')
    });
  }

  function purchase(root, opts) {
    const { key, exchange } = opts;
    const item = items[key];
    if (!item || !(exchange ? offerings[key] : item.price)) return G.back();
    const s = state();
    const giftCount = offerings[key];
    const short = exchange ? giftCount - countTrade() : item.price - s.clovers;
    const actionTitle = exchange ? '兑换' : '购买';
    let selected = {};
    if (exchange) {
      if (opts.choice) selected = opts.choice;
      else {
        let missing = giftCount;
        for (const id of keysByKind('gift')) {
          if (missing && qty(id)) {
            selected[id] = Math.min(qty(id), missing);
            missing -= selected[id];
          }
        }
      }
    }
    const used = Object.values(selected).reduce((a, b) => a + b, 0);
    const heading = exchange ? `用 ${giftCount} 份特产换一份${item.name}` : item.name;
    const pickTrade = exchange && short <= 0 ? `<div class="t-trade">
      ${keysByKind('gift').filter(k => qty(k) > 0).map(k => `<div class="t-row">
        <div class="t-row">${G.pic(k, 34)}<span>${items[k].name} <small>×${qty(k)}</small></span></div>
        <div class="t-step">
          <button type="button" aria-label="少用一份${items[k].name}" data-tv="less:${k}" ${selected[k] ? '' : 'disabled'}>−</button>
          <b>${selected[k] || 0}</b>
          <button type="button" aria-label="多用一份${items[k].name}" data-tv="more:${k}" ${used >= giftCount || (selected[k] || 0) >= qty(k) ? 'disabled' : ''}>+</button>
        </div></div>`).join('')}
      </div>` : '';
    const bill = exchange ? pickTrade : `<div class="t-bill"><span>价格 ${cash(item.price)}</span><span>${short > 0 ? '现有' : '买后余'} ${cash(short > 0 ? s.clovers : -short)}</span></div>`;
    const condition = short > 0 ? `<p class="t-note">${exchange ? `还差 ${short} 份特产。一起出门找找吧。` : `还差 ${short} 株紫色薰衣草。去花圃里看看吧。`}</p>` : '';
    view(root, `确认${actionTitle}`, `${img(key, 't-buypic')}
      <h3>${heading}</h3>
      <p class="t-note">${item.desc}</p>
      <small>${existing(key) ? '已经收下了' : `已持有 ${qty(key)} 份`}</small>
      ${bill}${condition}
      <div class="t-bottom">${action('cancel', '再看看', 'soft')}${short > 0 ? action('moreItems', exchange ? '去旅行' : '去采集') : action('confirm', '确认' + actionTitle)}</div>`, false, 't-center');
    const adjust = (k, inc) => {
      const n = (selected[k] || 0) + inc;
      if (n < 0 || n > qty(k) || used + inc > giftCount) return;
      opts.choice = { ...selected, [k]: n };
      purchase(root, opts);
    };
    bind(root, {
      cancel: () => G.back(),
      moreItems: () => exchange ? G.go('trip') : G.scene('yard'),
      less: k => adjust(k, -1),
      more: k => adjust(k, 1),
      confirm: (_, btn) => {
        if (state() !== s || existing(key)) return G.back();
        if (exchange) {
          if (used !== giftCount) return G.toast(`再选 ${giftCount - used} 份特产吧`);
          if (Object.keys(selected).some(k => items[k]?.kind !== 'gift' || selected[k] > qty(k))) return G.back();
          for (const k of Object.keys(selected)) setQty(k, -selected[k]);
        } else {
          if (s.clovers < item.price) return G.back();
          s.clovers -= item.price;
        }
        btn.disabled = true;
        setQty(key, 1);
        if(key==='disc')s.discSince=Date.now();
        G.log(exchange ? `用 ${giftCount} 份特产换回了${item.name}` : `花了 ${item.price} 株紫色薰衣草，买下${item.name}`);
        G.sound('buy');
        G.save();
        G.back();
        if(key==='disc'){G.toast('拾音唱片已放好，旅行回来就有新曲。');return}
        G.toast(`${item.name}${item.kind === 'material' ? '已在创作台解锁' : '已收到物品栏'}`);
      }
    });
  }

  const itemThumb = (k, mode, selected = false) => {
    const it = items[k], unseen = mode === 'catalog' && !collected(k);
    return `<button type="button" class="t-thumb ${unseen ? 't-undiscovered' : ''}" data-tv="item:${k}" ${mode === 'bag' ? `aria-pressed="${selected}"` : ''}>
      ${img(k)}<span>${it.name}</span>${mode !== 'catalog' ? `<small>${selected ? ico('check',15) : it.lasting ? '常用' : '×' + qty(k)}</small>` : unseen ? '<small>?</small>' : ''}
    </button>`;
  };
  const where = {
    food: ['小肚子想吃些什么呢？', '去商店'],
    charm: ['蓝色四叶草躲在花圃里，去找找吧。', '去庭院'],
    prop: ['下次出门，可以带上一件小道具。', '去商店'],
    gift: ['让旅行捎一份当地的小礼物回来。', '去旅行'],
    material: ['去商店看看新的手账材料吧。', '去商店']
  };
  function source(kind) {
    if (kind === 'charm') return G.scene('yard');
    if (kind === 'gift') return G.go('trip');
    G.go('shop', { tab: kind });
  }
  function inventory(root, opts = {}) {
    const tab = invTabs.includes(opts.tab) ? opts.tab : 'food';
    const owned = keysByKind(tab).filter(k => qty(k));
    const [empty, btn] = where[tab];
    const list = owned.length ? `<div class="t-thumbs">${owned.map(k => itemThumb(k, 'inventory')).join('')}</div>` :
      `<div class="t-empty">${img(keysByKind(tab)[0])}<p>${empty}</p>${action('source', btn)}</div>`;
    view(root, '物品栏', `${tabs(invTabs, tab)}
      ${list}
      <div class="t-bottom">${slimBtn('catalog', '收藏图鉴')}${owned.length ? slimBtn('next', tab === 'gift' ? '去兑换' : '整理背包') : ''}</div>`, false, 't-inventory');
    bind(root, {
      tab: k => { opts.tab = k; inventory(root, opts); },
      item: k => showItem(k, 'inventory'),
      source: () => source(tab),
      catalog: () => G.go('catalog'),
      next: () => tab === 'gift' ? G.go('shop', { tab: 'exchange' }) : G.go('bag', { tab })
    });
  }

  function catalog(root) {
    const list = ['gift', 'charm', 'food', 'prop', 'material'];
    view(root, '收藏图鉴', `<p class="t-note t-center">带回家的每件小东西，都会在这里留下颜色。</p>
      ${list.map(group => `<h4 class="t-kicker">${label[group]}</h4><div class="t-thumbs">${keysByKind(group).map(key => itemThumb(key, 'catalog')).join('')}</div>`).join('')}`, true, 't-catalog');
    bind(root, { item: k => showItem(k, 'catalog') });
  }
  function equip(key) {
    if (state().trip) return G.go('trip');
    const type = items[key]?.kind;
    if (key==='disc' || !qty(key) || !slots.includes(type)) return;
    state().bag[type] = key;
    G.save();
    G.go('bag', { tab: type });
  }
  function itemDetail(root, opts) {
    const it = items[opts.key];
    if (!it) return G.back();
    const owned = qty(it.key);
    const dest = routes.find(k => places[k].gift === it.key);
    const goLabel = owned&&it.key==='disc'?'打开留声机':!owned ? where[it.kind][1] : it.kind === 'material' ? '去创作' : it.kind === 'gift' ? '去兑换' : state().trip ? '看看旅途' : state().bag[it.kind] === it.key ? '查看背包' : '放入背包';
    view(root, label[it.kind], `${img(it.key, 't-buypic')}
      <h3>${it.name}</h3>
      <small>${collected(it.key) ? (owned && it.lasting ? '已解锁' : `持有 ${owned} 份`) : '等你发现'}</small>
      <p>${it.desc}</p>
      <div class="t-bottom">${action('back', '收起', 'soft')}${action('go', goLabel)}</div>`, false, 't-center');
    bind(root, {
      back: () => G.back(),
      go: () => {
        if (!owned) {
          if (dest) return G.go('trip', { dest });
          if (it.kind === 'charm') return G.scene('yard');
          return G.go('shop', { tab: it.kind, key: it.key });
        }
        if (it.key==='disc')return G.go('music');
        if (it.kind === 'material') return G.go('studio');
        if (it.kind === 'gift') return G.go('shop', { tab: 'exchange' });
        if (opts.mode === 'bag') return G.back();
        equip(it.key);
      }
    });
  }

  function bag(root, opts = {}) {
    if (state().trip) return journey(root, opts);
    const kit = validBag();
    const tab = slots.includes(opts.tab) ? opts.tab : 'food';
    const stock = keysByKind(tab).filter(k => k!=='disc'&&qty(k));
    const current = kit[tab];
    const [empty, btn] = where[tab];
    const slot = k => `<button type="button" class="t-slot" data-tv="slot:${k}" aria-pressed="${k === tab}">
      <b>${label[k]}</b>
      <span class="t-pocket ${kit[k] ? '' : 't-unused'}">${kit[k] ? img(kit[k]) : ico('plus', 24)}</span>
      <span>${kit[k] ? items[kit[k]].name : (k === 'food' ? '选一份' : '可选')}</span>
    </button>`;
    view(root, '旅行背包', `<div class="t-bag">${slots.map(slot).join('')}</div>
      <div class="t-row"><b>${current ? `已装入${label[tab]}` : `挑选${label[tab]}`}</b>
        ${current ? slimBtn('take', '取出') : stock.length ? slimBtn('source', tab === 'charm' ? '去庭院' : '逛商店') : ''}
      </div>
      ${stock.length ? `<div class="t-thumbs">${stock.map(k => itemThumb(k, 'bag', k === current)).join('')}</div>
        <p class="t-note">${current ? items[current].desc : (tab === 'food' ? '轻点便当就能收进行囊。' : '选一件装进背包，也可以空着。')}</p>` :
        `<div class="t-empty compact"><p>${empty}</p>${action('source', btn, 'soft')}</div>`}
      <div class="t-bottom">${action('done', kit.food ? '收好' : '完成', 'soft')}${kit.food ? action('trip', '准备出行') : action('food', qtyFood() ? (tab === 'food' ? '装入便当' : '选便当') : '买便当')}</div>`, false, 't-backpack');
    const switchTo = k => { opts.tab = k; bag(root, opts); };
    bind(root, {
      slot: switchTo,
      source: () => source(tab),
      take: () => { delete state().bag[tab]; G.save(); switchTo(tab); },
      item: k => {
        if (!qty(k) || state().trip) return;
        if (k === current) { showItem(k, 'bag'); return; }
        state().bag[tab] = k;
        G.sound('pick');
        G.save();
        switchTo(tab);
      },
      food: () => {
        if (!qtyFood()) return source('food');
        if (tab !== 'food') return switchTo('food');
        state().bag.food = keysByKind('food').find(k => qty(k));
        G.save(); switchTo('food');
      },
      done: () => { G.close(); if (kit.food) G.toast(`${state().name}的背包收好啦`); },
      trip: () => opts.dest ? G.back() : G.go('trip')
    });
  }
  const qtyFood = () => keysByKind('food').reduce((total, key) => total + qty(key), 0);
  const pad = n => String(n).padStart(2, '0');
  const clock = time => {
    const d = new Date(time), now = new Date();
    const prefix = d.toDateString() === now.toDateString() ? '' : `${d.getMonth()+1} 月 ${d.getDate()} 日 `;
    return `${prefix}${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };
  const giftCount=(duration,kit)=>(duration>=14400?3:duration>=7200?2:1)+(kit.charm?1:0);
  function prepare(root, opts = {}) {
    const timers=state().traveled?regular:[[20,'试走','约 20 秒'],...regular];
    const kit = validBag();
    const dest = routes.includes(opts.dest) ? opts.dest : routes[(state().traveled || 0) % routes.length];
    const duration = timers.some(([n]) => n === opts.duration) ? opts.duration : timers[0][0];
    const place = places[dest];
    view(root, '准备出行', `<div class="t-head">
        <b>${sceneName()}要去哪里？</b>${slimBtn('pack', kit.food ? '调整背包' : '收拾背包')}
      </div>
      <div class="t-places">${routes.map(k => `<button type="button" aria-pressed="${k === dest}" data-tv="dest:${k}">
        ${img(k,'t-landscape')}<span>${places[k].name}</span>${k === dest ? `<i>${ico('check',15)}</i>` : ''}
      </button>`).join('')}</div>
      <h4 class="t-kicker">${duration===20?'第一次出门，先走一小圈，很快带信回来。':'旅途时光'}</h4>
      <div class="t-durations" style="grid-template-columns:repeat(${timers.length},1fr)">${timers.map(([time,name,sub]) => `<button type="button" data-tv="time:${time}" aria-pressed="${time === duration}"><b>${name}</b><small>${sub}</small></button>`).join('')}</div>
      <div class="t-forecast">${img('guide0','t-mapcat')}<div class="t-plan">
        ${kit.food ? `<div class="t-row"><span>这次带上</span><div class="t-row">${Object.values(kit).map(k => G.pic(k, 37)).join('')}</div></div>` : '<b>先给小猫装一份便当吧。</b>'}
        <p class="t-note">${place.desc}，回来捎一张明信片和${giftCount(duration,kit)} 份${items[place.gift].name}。${kit.prop === 'camera' ? '还会多拍一张特写。' : kit.prop === 'umbrella' ? '还有一枝蓝色四叶草。' : ''}</p>
      </div></div>
      <details class="echo" ${opts.echo?'open':''}><summary>出门前，想对小猫说一句吗？（选填）</summary>
        <input aria-label="回音签" maxlength="40" placeholder="最多 40 字，不写也能出发" value="${esc(opts.echo||'')}"><small>原样带回，不分析内容。收信时可让小猫忘掉。</small></details>
      <div class="t-bottom">${action('go', kit.food ? '出发去' + place.name + ' ' + ico('arrow-right') : '去装便当')}</div>`, true, 't-prepare');
    const field=root.querySelector('.echo input');
    field.oninput=()=>opts.echo=field.value;
    const update = changes => { Object.assign(opts, { dest, duration }, changes); prepare(root, opts); };
    bind(root, {
      dest: k => update({ dest: k }),
      time: t => update({ duration: Number(t) }),
      pack: () => G.go('bag', { dest, duration }),
      go: (_, button) => {
        if (!validBag().food) return G.go('bag', { tab: 'food', dest, duration });
        if (state().trip) return G.replace('trip');
        button.disabled = true;
        const s = state(), now = Date.now();
        const index = s.visits?.[dest] || 0;
        const mood=G.recentMood(),hour=new Date(now+duration*1000).getHours();
        const calm=['低落','疲惫','孤单','不安','说不清'].includes(mood)||hour>=21||hour<6;
        const used=s.readLetters?.[dest]||[];
        const cycle=used.slice(Math.floor(used.length/6)*6);
        const order=[0,1,2,3,4,5].map(i=>(i+index%3+(calm?3:0))%6);
        const letterId=order.find(i=>!cycle.includes(i))??0;
        s.paused=false;s.tutorial='';
        s.trip = {
          id: G.id(), from: now, at: now + duration * 1000, dest, duration, kit, name: s.name, last: now,
          letter: place.notes[letterId], letterId, reread:used.includes(letterId),echo:field.value.slice(0,40),mood,arrived:false
        };
        setQty(kit.food, -1);
        if (kit.charm) setQty(kit.charm, -1);
        s.bag = {};
        G.log(`${s.name}带着${items[kit.food].name}去了${place.name}`);
        G.sound('travel');
        G.save();
        G.schedule();
        // 旅程一旦出发，行囊和出发确认页就不再是有效的返回目标。
        G.close();
        G.go('trip');
      }
    });
  }

  // 始终以实时时间戳结算，切到后台或关机无需让定时器常驻。
  G.checkTrip = () => {
    const trip = state()?.trip;
    if (!trip) return false;
    if (trip.arrived) return true;
    const now = Date.now();
    if (now < trip.last - 600_000) return false;
    if (now < trip.at) {
      if (now > (trip.last || trip.from) + 600_000) { trip.last = now; G.save(); }
      return false;
    }
    trip.arrived = true;
    G.unlockSong(trip);
    G.log(`${state().name}从${places[trip.dest].name}回来了`);
    G.save();
    G.sound('letter');
    if (!['trip','bag'].includes(G.current())) G.toast(`${state().name}回来了，带了${trip.song?'一首新曲和':''}一张明信片`);
    return true;
  };
  function onRoad(root, trip) {
    const { dest, from, at, kit } = trip;
    const place = places[dest];
    const timeText = trip.duration === 20 ? '第一次试走 · 约 20 秒' : `预计 ${clock(at)} 左右到家`;
    const plan = `<div class="t-plan">
      <div class="t-row"><span>${clock(from)} 出门</span><div class="t-row">${Object.values(kit).map(k => G.pic(k, 32)).join('')}</div></div>
      <p class="t-note">旅途中可以离开庭院。等${sceneName()}回来，记得看看信箱。</p>
    </div>`;
    view(root, '在路上', `<div class="t-picture">${img(dest, 't-landscape')}<span>${ico('map-pin')} ${place.name}</span></div>
      <h3>${sceneName()}去${place.desc}了</h3>
      <div class="t-road" aria-hidden="true">${ico('map-pin')}<div><i>${img('walk','t-walking')}</i></div>${ico('mail')}</div>
      <div class="row t-when">${ico('clock')} ${timeText}</div>
      ${plan}${trip.duration>=7200?'<p class="card">途中便签 · '+esc(place.notes[(trip.letterId+1)%6]||place.desc)+'</p>':''}
      <div class="row feelings"><button class="chip" data-go="studio">去画一张</button><button class="chip" data-go="guide">挑个小练习</button>${slimBtn('sit','坐一会儿')}</div>
      <div class="t-bottom">${action('stay', '慢慢走吧')}</div>`, false, 't-center t-away');
    bind(root, {stay: () => G.close(),sit:()=>{G.close();G.$('#sit').click()}});
    const marker = root.querySelector('.t-road i');
    const tick = (check = true) => {
      const now = Date.now();
      marker.style.left = Math.max(0, Math.min(100, (now - from) * 100 / (at - from))) + '%';
      const when = root.querySelector('.t-when');
      if (now < (trip.last || from) - 600_000) when.textContent = '设备时间调回后，旅行会继续。';
      else if (!when.querySelector('svg')) when.innerHTML = ico('clock') + timeText;
      if (check && G.checkTrip()) G.redraw();
    };
    const timer = setInterval(tick, 1000);
    tick(false);
    return () => clearInterval(timer);
  }

  const receivedStamp = timestamp => {
    const d = new Date(timestamp);
    return `${d.getFullYear()}.${pad(d.getMonth()+1)}.${pad(d.getDate())}`;
  };
  function postcard(root, trip) {
    const { dest, kit } = trip;
    const place = places[dest];
    const nr = giftCount(trip.duration,kit);
    const header = `<div class="t-picture">
      ${img(dest, 't-landscape')}
      <span>${ico('map-pin')} ${place.name}<small>${receivedStamp(trip.at)}</small></span>
      <div class="t-postmark" aria-hidden="true">${ico('paw-print', 22)}<b>${trip.duration>=14400?'远行邮戳':'寄心邮局'}</b></div>
    </div>`;
    view(root, '一封回信', `<article class="t-card">
      ${header}
      <div class="t-letter">${trip.reread?'<small>重读 · 今天再读，也许不一样。</small>':''}<p>${esc(trip.letter)}</p><span>—— ${sceneName()}</span></div></article>
      ${trip.echo?`<article class="card stack echo"><h3>回音签</h3><p>出门前你说的『${esc(trip.echo)}』</p><small>${({疲惫:'它把这句话折好，放在太阳底下晒了一路。',低落:'它把这句话放在离胸口最近的口袋里。',想念:'它把你的话带到远方，让风也听了一遍。'})[trip.mood]||'小猫把这句话原样带回来了，一个字也没丢。'}</small>${slimBtn('forget','忘掉这句话')}</article>`:''}
      <label class="row">收信时的心情<select aria-label="收信时的心情"><option value="">先不选</option>${G.moods.map(m=>'<option>'+m+'</option>').join('')}</select></label>
      <div class="t-gifts">
        <span>${G.pic(place.gift,42)}${items[place.gift].name} × ${nr}</span>
        ${kit.prop === 'umbrella' ? `<span>${G.pic('lucky',38)}蓝色四叶草 × 1</span>` : ''}
        ${kit.prop === 'camera' ? `<span>${G.pic('camera',38)}纪念照 × 1</span>` : ''}
      </div>
      ${trip.song?'<button class="arrival-music" data-go="music">'+G.pic('disc',32)+'<span>新曲 · '+G.trackTitle(trip.song)+'</span>'+ico('chevron-right')+'</button>':''}
      <p class="t-note t-center">收下后，可以在相册和故事里重温旅途。</p>
      <div class="t-bottom">${action('receive', '收下明信片和礼物')}</div>`, false, 't-post');
    bind(root, {forget:()=>{trip.echo='';G.save();root.querySelector('.echo')?.remove()}, receive: (_, btn) => receive(root, trip, btn) });
  }

  function extraPhoto(root, trip) {
    const art = root.querySelector('.t-landscape');
    if (!art?.naturalWidth) return G.postcard(trip.dest);
    const c = document.createElement('canvas');
    c.width = 900; c.height = 1080;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff9e6';
    ctx.fillRect(0, 0, c.width, c.height);
    const side = Math.min(art.naturalWidth, art.naturalHeight) * .9;
    const x = (art.naturalWidth - side) * .5, y = (art.naturalHeight - side) * .5;
    ctx.drawImage(art, x, y, side, side, 45, 45, 810, 810);
    const gift = root.querySelector('.t-gifts img');
    if (gift?.naturalWidth) {
      ctx.save(); ctx.translate(724, 868); ctx.rotate(.16);
      ctx.fillStyle = '#fff3cc'; ctx.strokeStyle = '#e0bc86'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(0,0,95,0,Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.drawImage(gift, -78,-78,156,156);
      ctx.restore();
    }
    ctx.fillStyle = '#5b4636'; ctx.font = '600 48px system-ui, sans-serif';
    ctx.fillText(places[trip.dest].name + ' 的一角', 62, 946, 510);
    ctx.fillStyle = '#976a42'; ctx.font = '34px system-ui, sans-serif';
    ctx.fillText(receivedStamp(trip.at) + '   ·   ' + state().name, 62, 1009, 540);
    const url = c.toDataURL('image/jpeg', .9);
    c.width = c.height = 1;
    return url;
  }
  function receive(root, trip, button) {
    const s = state();
    if (s.trip !== trip || !trip.arrived) return;
    button.disabled = true;
    const { dest, kit, at } = trip;
    const place = places[dest];
    const title = `来自${place.name}的明信片`;
    const body = trip.letter + '\n\n—— ' + s.name;
    const main = { id:G.id(), type:'postcard', image:G.postcard(dest), title, mood:root.querySelector('select').value, createdAt:at, body };
    const related = [main.id];
    if (kit.prop === 'camera') {
      const extra = { id:G.id(), type:'photo', title:place.name+'的一角', mood:'', createdAt:at };
      try { extra.image = extraPhoto(root, trip); } catch { extra.image = G.postcard(dest); }
      s.artworks.unshift(extra);
      related.push(extra.id);
    }
    s.artworks.unshift(main);
    const story = trip.letter + '\n\n' + lunchNotes[kit.food] + '\n\n—— ' + s.name+(trip.echo?'\n\n出门前，我让它带上一句话：『'+trip.echo+'』。它原样带回来了。':'');
    s.stories.unshift({ id:G.id(), title:`${s.name}在${place.name}`, body:story, artworkIds:related, createdAt:at });
    setQty(place.gift,giftCount(trip.duration,kit));
    s.readLetters||={};(s.readLetters[dest]||=[]).push(trip.letterId??0);
    if (kit.prop === 'umbrella') setQty('lucky', 1);
    s.visits ||= {};
    s.visits[dest] = (s.visits[dest] || 0) + 1;
    s.traveled = (s.traveled || 0) + 1;
    s.trip = null;
    G.log(`收下一封回信和${items[place.gift].name}`);
    G.save();
    G.schedule();
    G.sound('buy');
    G.close();
    G.go('album');
    G.go('detail', { id:main.id });
    G.toast(s.traveled===1?'已收好。花圃里偶尔会开蓝色四叶草，可以当护身符。':'已收入相册、故事和图鉴', 2800);
  }
  function journey(root, opts = {}) {
    if (!state().trip) return prepare(root, opts);
    if (G.checkTrip()) return postcard(root, state().trip);
    return onRoad(root, state().trip);
  }
  G.register({ shop:store, purchase, inventory, catalog, travelItem:itemDetail, bag, trip:journey });
})();
