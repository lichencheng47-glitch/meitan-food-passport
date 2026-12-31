/* ==========================================================================
   湄潭 · 廿四味 — 寒假回家吃饭图鉴
   Vanilla JS single-page app. All data lives in data.js; check-ins stay local.
   ========================================================================== */
(() => {
  'use strict';

  const DATA = window.MEITAN_DATA;
  if (!DATA) { console.error('MEITAN_DATA missing'); return; }

  const ITEMS = DATA.items;
  const AREAS = DATA.areas;
  const CUISINES = DATA.cuisines;
  const MILESTONES = DATA.milestones;
  const ROUTES = DATA.routes || [];
  const STORAGE_KEY = 'meitan-passport-v1';
  const RATING_WORDS = ['', '踩雷了', '一般般', '还不错', '很好吃', '香迷糊了'];
  const QUICK_TAGS = ['会回购', '排队也值', '趁热最好吃', '辣得过瘾', '有点偏咸', '下次带朋友'];
  const STAMP_ROTS = [-7, 5, -3, 8, -5, 4, -8, 6, -4, 7, -6, 3, -9, 5, -3, 8, -5, 4, -7, 6, -4, 9, -6, 3];

  /* ------------------------------------------------------------------ utils */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const pad2 = n => String(n).padStart(2, '0');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const normalize = s => String(s || '').toLowerCase().replace(/\s+/g, '');
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  const reducedMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; };
  const fmtDot = s => { const p = String(s || '').split('-'); return p.length === 3 ? `${Number(p[1])}.${Number(p[2])}` : ''; };
  const fmtFull = s => { const p = String(s || '').split('-'); return p.length === 3 ? `${p[0]}.${p[1]}.${p[2]}` : ''; };
  const fmtCn = s => { const p = String(s || '').split('-'); return p.length === 3 ? `${p[0]} 年 ${Number(p[1])} 月 ${Number(p[2])} 日` : ''; };
  const weekday = s => { const p = String(s || '').split('-'); if (p.length !== 3) return ''; const d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2])); return '周' + '日一二三四五六'[d.getDay()]; };
  const isValidDate = s => /^\d{4}-\d{2}-\d{2}$/.test(String(s || '')) && !Number.isNaN(new Date(s).getTime());
  const jumpTop = () => {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    root.style.scrollBehavior = prev;
  };

  const itemById = id => ITEMS.find(i => i.id === id);
  const areaById = id => AREAS.find(a => a.id === id);
  const cuisineById = id => CUISINES.find(c => c.id === id);
  const catLabel = c => c === 'shop' ? '有店面' : '路边摊';

  const SVG_ATTRS = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const I = inner => `<svg viewBox="0 0 24 24" aria-hidden="true" ${SVG_ATTRS}>${inner}</svg>`;
  const ICON = {
    pin: I('<path d="M12 21s7-5.6 7-11.2A7 7 0 0 0 5 9.8C5 15.4 12 21 12 21Z"/><circle cx="12" cy="9.6" r="2.4"/>'),
    clock: I('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5l3.2 1.8"/>'),
    phone: I('<path d="M7 3.8 9.8 4l1.6 4-2 1.6a12 12 0 0 0 5 5l1.6-2 4 1.6.2 2.8c0 1.2-1 2.2-2.2 2.2C10.6 19.2 4.8 13.4 4.8 6A2.2 2.2 0 0 1 7 3.8Z"/>'),
    wallet: I('<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h11A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-8Z"/><path d="M4 9.5h16M15 13.8h2.5"/>'),
    nav: I('<path d="M20 4 4 11l6.5 2.4L13 20l7-16Z"/>'),
    copy: I('<rect x="8" y="8" width="11" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2"/>'),
    share: I('<circle cx="6" cy="12" r="2.4"/><circle cx="17.5" cy="5.5" r="2.4"/><circle cx="17.5" cy="18.5" r="2.4"/><path d="m8.2 10.9 7.1-4.2M8.2 13.1l7.1 4.2"/>'),
    arrow: I('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    arrowUpRight: I('<path d="M7 17 17 7M8 7h9v9"/>'),
    edit: I('<path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z"/><path d="m13.5 7.5 3 3"/>'),
    download: I('<path d="M12 4v11M7.5 11.5 12 16l4.5-4.5M5 19.5h14"/>'),
    upload: I('<path d="M12 16V5M7.5 9.5 12 5l4.5 4.5M5 19.5h14"/>'),
    trash: I('<path d="M5 7h14M9.5 7V4.5h5V7M7 7l.8 12h8.4L17 7M10.2 10.5v5M13.8 10.5v5"/>'),
    info: I('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.6v.2"/>'),
    dice: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1" fill="currentColor"/><circle cx="15" cy="15" r="1" fill="currentColor"/><circle cx="15" cy="9" r="1" fill="currentColor"/><circle cx="9" cy="15" r="1" fill="currentColor"/></svg>',
    camera: I('<path d="M4 8.5h3l1.5-2h7l1.5 2h3v10H4v-10Z"/><circle cx="12" cy="13.2" r="3.2"/>'),
    install: I('<rect x="6.5" y="3" width="11" height="18" rx="2.5"/><path d="M10.5 18h3M12 7v6M9.5 10.5 12 13l2.5-2.5"/>'),
    check: I('<path d="m5 12.5 4.5 4.5L19 7.5"/>')
  };

  /* ------------------------------------------------------------------ store */
  const defaultStore = () => ({ version: 1, checkins: {} });
  let storageFailed = false;

  function sanitizeCheckin(c) {
    if (!c || typeof c !== 'object') return null;
    const rating = clamp(Number(c.rating) || 5, 1, 5);
    return {
      date: isValidDate(c.date) ? c.date : todayStr(),
      rating: Math.round(rating),
      note: typeof c.note === 'string' ? c.note.slice(0, 300) : '',
      tags: Array.isArray(c.tags) ? c.tags.filter(t => typeof t === 'string').slice(0, 8) : [],
      photo: typeof c.photo === 'string' && c.photo.startsWith('data:image/') ? c.photo : null,
      updatedAt: typeof c.updatedAt === 'string' ? c.updatedAt : new Date().toISOString()
    };
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultStore();
      const parsed = JSON.parse(raw);
      const clean = defaultStore();
      if (parsed && typeof parsed === 'object' && parsed.checkins && typeof parsed.checkins === 'object') {
        Object.keys(parsed.checkins).forEach(id => {
          if (!itemById(id)) return;
          const c = sanitizeCheckin(parsed.checkins[id]);
          if (c) clean.checkins[id] = c;
        });
      }
      return clean;
    } catch (err) {
      console.warn('读取本地打卡数据失败，已使用空记录。', err);
      return defaultStore();
    }
  }

  let store = loadStore();

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      storageFailed = false;
      return true;
    } catch (err) {
      console.warn('保存失败', err);
      storageFailed = true;
      return false;
    }
  }

  const isDone = id => Boolean(store.checkins[id]);
  const doneCount = () => Object.keys(store.checkins).filter(id => itemById(id)).length;
  const doneItems = () => ITEMS.filter(it => isDone(it.id));

  /* ------------------------------------------------------------------ state */
  const state = {
    tab: 'atlas',
    filters: { category: 'all', cuisine: 'all', query: '' },
    area: null,
    detailId: null,
    random: { scope: 'todo', rolling: false, result: null, timer: null, flicker: null },
    checkin: null,
    infoReturnFocus: null
  };

  const CAT_FILTERS = [
    { id: 'all', label: '全部' },
    { id: 'shop', label: '有店面' },
    { id: 'stall', label: '路边摊' },
    { id: 'done', label: '已打卡' },
    { id: 'todo', label: '还没吃' }
  ];

  /* ------------------------------------------------------------------ top & tabs */
  function updateTop() {
    const done = doneCount();
    const topDone = $('#topDone');
    if (topDone) topDone.textContent = String(done);
    const dot = $('#tabPassportDot');
    if (dot) dot.hidden = !(done > 0 && done < ITEMS.length && state.tab !== 'passport');
  }

  function setTab(tab) {
    if (!['atlas', 'map', 'passport', 'journal'].includes(tab)) tab = 'atlas';
    state.tab = tab;
    $$('.tab').forEach(btn => {
      const on = btn.dataset.tab === tab;
      btn.classList.toggle('is-active', on);
      if (on) btn.setAttribute('aria-current', 'page'); else btn.removeAttribute('aria-current');
    });
    $$('.view').forEach(view => {
      const on = view.dataset.view === tab;
      view.hidden = !on;
      view.classList.toggle('is-active', on);
    });
    if (tab === 'atlas') { renderAtlas(); }
    else if (tab === 'map') renderMap();
    else if (tab === 'passport') renderPassport();
    else if (tab === 'journal') renderJournal();
    updateTop();
    jumpTop();
  }

  function refreshAllAfterChange(opts = {}) {
    updateTop();
    if (state.tab === 'atlas') renderAtlas();
    else if (state.tab === 'map') renderMap();
    else if (state.tab === 'passport') renderPassport();
    else if (state.tab === 'journal') renderJournal();
    if (state.detailId) {
      const sheet = $('#detailSheet');
      const keep = opts.keepDetailScroll ? sheet.scrollTop : 0;
      renderDetail(state.detailId);
      sheet.scrollTop = keep;
    }
  }

  /* ================================================================== ATLAS */
  function heroHTML() {
    const total = ITEMS.length;
    const done = doneCount();
    const C = 2 * Math.PI * 21;
    const offset = C * (1 - clamp(done / total, 0, 1));
    const ctaText = done === 0 ? '开始打卡' : (done >= total ? '翻翻护照' : '继续打卡');
    return `
      <section class="hero" aria-label="寒假吃货护照封面">
        <img class="hero__img" src="assets/areas/fangyuanhui-night.jpg" alt="湄潭太阳城方圆荟广场的夜市灯火">
        <div class="hero__shade"></div><div class="hero__grain"></div>
        <div class="hero__inner">
          <div class="hero__top">
            <span class="hero__tag"><i></i>2027 寒假 · 回家吃饭</span>
            <div class="hero__edition">MEITAN · GUIZHOU<b>24 FLAVORS</b></div>
          </div>
          <div class="hero__stamp" aria-hidden="true">回家<br>吃饭</div>
          <div class="hero__ticket" aria-hidden="true">NO. 024 · 限定</div>
          <div class="hero__copy">
            <h1 class="hero__title">回湄潭<br>吃遍这 <em>24</em> 味</h1>
            <p class="hero__sub">从老街的清晨，到河边的夜宵。把想念的味道，一样一样盖个章。</p>
          </div>
          <div class="hero__bottom">
            <div class="hero__progress">
              <div class="ring" role="img" aria-label="已打卡 ${done} / ${total} 味">
                <svg viewBox="0 0 52 52"><circle class="ring__track" cx="26" cy="26" r="21"/><circle class="ring__bar" cx="26" cy="26" r="21" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"/></svg>
                <span class="ring__text">${done}/${total}</span>
              </div>
              <div class="hero__progress-text">
                <small>${done === 0 ? 'PASSPORT READY' : (done >= total ? 'ALL CLEAR' : 'KEEP EATING')}</small>
                <strong>${done === 0 ? '护照待启封' : (done >= total ? '廿四味全制霸' : `已盖 ${done} 枚章`)}</strong>
              </div>
            </div>
            <button class="btn btn--red hero__cta" type="button" data-action="continue">${ctaText} ${ICON.arrow}</button>
          </div>
        </div>
      </section>
      <div class="pick-strip">
        <div class="pick-strip__dice" aria-hidden="true">${ICON.dice}</div>
        <div class="pick-strip__text"><strong>选择困难？让胃来决定</strong><small>WHAT TO EAT TODAY</small></div>
        <button class="pick-strip__btn" type="button" data-action="random">今天吃什么 ${ICON.arrow}</button>
      </div>`;
  }

  function filterCounts() {
    const all = ITEMS.length;
    const done = doneCount();
    return {
      all,
      shop: ITEMS.filter(i => i.category === 'shop').length,
      stall: ITEMS.filter(i => i.category === 'stall').length,
      done,
      todo: all - done
    };
  }

  function refreshAtlasFilters() {
    const counts = filterCounts();
    const catWrap = $('#categoryFilters');
    if (catWrap) {
      catWrap.innerHTML = CAT_FILTERS.map(f => {
        const on = state.filters.category === f.id;
        return `<button class="filter-pill ${on ? 'is-active' : ''}" type="button" data-filter-cat="${f.id}" aria-pressed="${on}">${f.label}<span class="filter-pill__count">${counts[f.id]}</span></button>`;
      }).join('');
    }
    const cuisineWrap = $('#cuisineFilters');
    if (cuisineWrap) {
      cuisineWrap.innerHTML = [{ id: 'all', label: '全部口味' }, ...CUISINES.map(c => ({ id: c.id, label: c.label }))].map(c => {
        const on = state.filters.cuisine === c.id;
        return `<button class="chip ${on ? 'is-active' : ''}" type="button" data-filter-cuisine="${c.id}" aria-pressed="${on}">${esc(c.label)}</button>`;
      }).join('');
    }
  }

  function matchesFilters(it) {
    const f = state.filters;
    const done = isDone(it.id);
    if (f.category === 'shop' && it.category !== 'shop') return false;
    if (f.category === 'stall' && it.category !== 'stall') return false;
    if (f.category === 'done' && !done) return false;
    if (f.category === 'todo' && done) return false;
    if (f.cuisine !== 'all' && it.cuisine !== f.cuisine) return false;
    const q = normalize(f.query);
    if (q) {
      const area = areaById(it.area);
      const hay = normalize([
        it.name, it.vendor, it.vendorShort, it.vendorNote, it.address, it.addressSub,
        it.searchKeywords, (it.aliases || []).join(' '), area ? area.name + ' ' + (area.shortName || '') + ' ' + (area.aliases || '') : '',
        cuisineById(it.cuisine)?.label, catLabel(it.category)
      ].join(' '));
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function cardHTML(it) {
    const c = store.checkins[it.id];
    const done = Boolean(c);
    const area = areaById(it.area);
    const cu = cuisineById(it.cuisine);
    const long = it.name.length >= 7;
    return `
      <button class="dish-card ${done ? 'is-done' : ''}" type="button" data-open-item="${it.id}" aria-label="第 ${it.no} 味，${esc(it.name)}，${done ? '已打卡' : '待打卡'}，点击查看详情">
        <div class="dish-card__media">
          <img src="${it.foodImg}" alt="${esc(it.name)}" loading="lazy" decoding="async">
          <span class="dish-card__no">NO.${pad2(it.no)}</span>
          <span class="badge badge--${it.category}">${catLabel(it.category)}</span>
          ${done ? '<span class="dish-card__stamp" aria-hidden="true">已吃</span>' : ''}
        </div>
        <div class="dish-card__body">
          <h3 class="dish-card__title ${long ? 'dish-card__title--long' : ''}">${esc(it.name)}</h3>
          <p class="dish-card__vendor">${esc(it.vendorShort || it.vendor)}</p>
          <div class="dish-card__meta">
            <span>${ICON.pin}${esc(area ? (area.shortName || area.name) : '')}</span>
            <i class="dish-card__dot"></i>
            <span>${esc(cu ? cu.label : '')}</span>
          </div>
          <div class="dish-card__foot">
            <span class="dish-card__status">${done ? `已吃 · ${fmtDot(c.date)}` : '待打卡'}</span>
            <span class="dish-card__go" aria-hidden="true">${ICON.arrow}</span>
          </div>
        </div>
      </button>`;
  }

  function atlasHeading(list) {
    const f = state.filters;
    const cu = f.cuisine === 'all' ? null : cuisineById(f.cuisine);
    if (f.query.trim()) return { eyebrow: 'SEARCH · 寻味', title: `“${f.query.trim()}” 的结果` };
    if (cu) return { eyebrow: 'BY CRAVING · 按口味', title: cu.title || cu.label };
    switch (f.category) {
      case 'shop': return { eyebrow: 'SIT-DOWN · 有店面', title: '有店面的，慢慢找去' };
      case 'stall': return { eyebrow: 'STREET FOOD · 路边摊', title: '路边摊，认准烟火气' };
      case 'done': return { eyebrow: 'STAMPED · 已盖章', title: '已经吃到的味道' };
      case 'todo': return { eyebrow: 'NEXT UP · 待打卡', title: '接下来要吃的' };
      default: return { eyebrow: 'THE LIST · 清单', title: '寒假要吃的 24 味' };
    }
  }

  function refreshAtlasResults() {
    const list = ITEMS.filter(matchesFilters);
    const heading = atlasHeading(list);
    const titleEl = $('#atlasTitle');
    const eyebrowEl = $('#atlasEyebrow');
    const countEl = $('#resultCount');
    const gridEl = $('#cardGrid');
    const emptyEl = $('#atlasEmpty');
    if (titleEl) titleEl.textContent = heading.title;
    if (eyebrowEl) eyebrowEl.textContent = heading.eyebrow;
    if (countEl) countEl.textContent = `${list.length} / ${ITEMS.length} 味`;
    if (gridEl) gridEl.innerHTML = list.map(cardHTML).join('');
    if (emptyEl) emptyEl.hidden = list.length !== 0;
  }

  function updateSearchClear() {
    const clearBtn = $('#searchClear');
    if (clearBtn) clearBtn.hidden = !state.filters.query;
  }

  function renderAtlas() {
    const hero = $('#atlasHero');
    if (hero) hero.innerHTML = heroHTML();
    const input = $('#searchInput');
    if (input && input.value !== state.filters.query) input.value = state.filters.query;
    updateSearchClear();
    refreshAtlasFilters();
    refreshAtlasResults();
  }

  function resetFilters() {
    state.filters = { category: 'all', cuisine: 'all', query: '' };
    const input = $('#searchInput');
    if (input) input.value = '';
    updateSearchClear();
    refreshAtlasFilters();
    refreshAtlasResults();
  }

  /* ================================================================== SVG SCENES */
  const PALETTES = {
    green: { sky1: '#f8efd9', sky2: '#efdfc4', hill: '#cbdcc7', hill2: '#b6cdb3', wall: '#f2e6cf', trim: '#214a3a', trim2: '#2f604b', awning: '#214a3a', awning2: '#f8eedb', sign: '#1c2822', signText: '#f6e4bd', door: '#8e5134', glow: '#f6c86a', accent: '#c5432f', ground: '#d8c7a7', shadow: 'rgba(30,45,35,.16)' },
    red: { sky1: '#f9eedb', sky2: '#f1dcc3', hill: '#d2dcc5', hill2: '#bdd0b4', wall: '#f5e7d1', trim: '#a63324', trim2: '#c5432f', awning: '#c5432f', awning2: '#fbefd8', sign: '#b73726', signText: '#fff1d9', door: '#7c4028', glow: '#f8ca6c', accent: '#214a3a', ground: '#d9c5a4', shadow: 'rgba(50,30,20,.16)' },
    gold: { sky1: '#faf0d7', sky2: '#f0ddb6', hill: '#d0d8bb', hill2: '#bccfa9', wall: '#f7e9cd', trim: '#8a5a17', trim2: '#b37b26', awning: '#e3a23c', awning2: '#fff6e2', sign: '#1f352b', signText: '#f4c267', door: '#7e4a2a', glow: '#f8cc71', accent: '#c5432f', ground: '#dcc8a1', shadow: 'rgba(55,40,15,.16)' },
    ink: { sky1: '#f4eedf', sky2: '#e7ddc8', hill: '#cdd7c8', hill2: '#b7c9b4', wall: '#eee6d5', trim: '#24322b', trim2: '#3c4f45', awning: '#2b3d34', awning2: '#f5ecda', sign: '#24322b', signText: '#f4e6c8', door: '#7f4a2e', glow: '#f4c367', accent: '#c5432f', ground: '#d6c7aa', shadow: 'rgba(25,35,30,.16)' }
  };

  function steamPath(x, y, scale = 1, color = '#ffffff', opacity = 0.75) {
    const s = scale;
    return `<path d="M${x} ${y} c${-7 * s} ${-9 * s} ${7 * s} ${-14 * s} 0 ${-23 * s} c${-6 * s} ${-8 * s} ${6 * s} ${-13 * s} 0 ${-21 * s}" fill="none" stroke="${color}" stroke-width="${3.2 * s}" stroke-linecap="round" opacity="${opacity}"/>`;
  }

  function storefrontSVG(item) {
    const sk = item.sketch || { variant: item.category === 'shop' ? 'shop' : 'stall', sign: item.vendorShort || item.name, palette: 'green' };
    const p = PALETTES[sk.palette] || PALETTES.green;
    const sign = sk.sign || item.vendorShort || item.name;
    const fs = sign.length > 8 ? 22 : (sign.length > 6 ? 26 : (sign.length > 4 ? 31 : 36));
    const font = 'KaiTi, STKaiti, Songti SC, SimSun, serif';
    if (sk.variant === 'stall') {
      return `<svg viewBox="0 0 640 380" role="img" aria-label="${esc(sign)}手绘摊位示意" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky1}"/><stop offset="1" stop-color="${p.sky2}"/></linearGradient>
          <clipPath id="st-clip"><rect x="0" y="0" width="640" height="380" rx="0"/></clipPath>
        </defs>
        <g clip-path="url(#st-clip)">
          <rect width="640" height="380" fill="url(#st-sky)"/>
          <circle cx="540" cy="70" r="34" fill="#f2c36b" opacity=".7"/>
          <path d="M0 176 C70 118 150 112 222 144 C270 166 300 190 290 212 L0 212 Z" fill="${p.hill}" opacity=".8"/>
          <path d="M360 190 C430 124 540 106 640 138 L640 230 L340 230 Z" fill="${p.hill2}" opacity=".55"/>
          <path d="M30 178 C90 150 160 142 230 158" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round" opacity=".55"/>
          <rect x="0" y="292" width="640" height="88" fill="${p.ground}"/>
          <path d="M0 292 H640" stroke="#1c2822" stroke-opacity=".25" stroke-width="3"/>
          <path d="M0 332 H640 M0 362 H640" stroke="#ffffff" stroke-opacity=".28" stroke-width="2" stroke-dasharray="18 22"/>
          <!-- cart shadow -->
          <ellipse cx="322" cy="330" rx="178" ry="15" fill="${p.shadow}"/>
          <!-- stools -->
          <g stroke="#1c2822" stroke-width="3.5" stroke-linejoin="round">
            <rect x="82" y="286" width="54" height="12" rx="6" fill="${p.accent}"/><path d="M92 298 82 334 M126 298 136 334 M106 298 106 330" fill="none"/>
            <rect x="504" y="292" width="48" height="11" rx="5.5" fill="${p.accent}"/><path d="M514 303 506 334 M542 303 550 334" fill="none"/>
          </g>
          <!-- cart body -->
          <rect x="190" y="212" width="268" height="108" rx="13" fill="${p.wall}" stroke="#1c2822" stroke-width="4"/>
          <rect x="190" y="212" width="268" height="20" rx="10" fill="${p.trim}" opacity=".18"/>
          <rect x="204" y="247" width="240" height="56" rx="9" fill="${p.sign}" stroke="#1c2822" stroke-width="3.5"/>
          <rect x="209" y="252" width="230" height="46" rx="6" fill="none" stroke="${p.signText}" stroke-opacity=".4" stroke-width="1.5"/>
          <text x="324" y="${sign.length > 6 ? 280 : 286}" text-anchor="middle" font-family="${font}" font-weight="900" font-size="${fs}" fill="${p.signText}" letter-spacing="1">${esc(sign)}</text>
          <!-- wheels -->
          <g stroke="#1c2822" stroke-width="4" fill="${p.trim2}">
            <circle cx="242" cy="324" r="25"/><circle cx="408" cy="324" r="25"/>
          </g>
          <g fill="#f6e7c8" stroke="#1c2822" stroke-width="2.5">
            <circle cx="242" cy="324" r="8"/><circle cx="408" cy="324" r="8"/>
          </g>
          <path d="M242 300v8M242 340v8M218 324h8M258 324h8M408 300v8M408 340v8M384 324h8M424 324h8" stroke="#1c2822" stroke-width="2.5" stroke-linecap="round"/>
          <!-- counter -->
          <rect x="164" y="194" width="320" height="24" rx="10" fill="${p.awning2}" stroke="#1c2822" stroke-width="4"/>
          <path d="M182 206 H466" stroke="${p.trim}" stroke-width="2.5" stroke-dasharray="2 9" stroke-linecap="round" opacity=".6"/>
          <!-- grill -->
          <rect x="196" y="160" width="118" height="34" rx="9" fill="#2a332e" stroke="#1c2822" stroke-width="3.5"/>
          <path d="M212 170h86M212 179h86" stroke="#7c8c80" stroke-width="2.5" stroke-linecap="round"/>
          <g stroke="#c98a42" stroke-width="4" stroke-linecap="round">
            <path d="M220 158l34-20M242 160l26-18M264 162l32-22M284 162l20-16"/>
          </g>
          <g fill="${p.accent}"><circle cx="254" cy="142" r="6"/><circle cx="268" cy="144" r="6"/><circle cx="278" cy="138" r="6"/><circle cx="298" cy="140" r="5.5"/></g>
          <!-- pot -->
          <g>
            <path d="M358 154c0-18 16-28 38-28s38 10 38 28v22c0 12-16 20-38 20s-38-8-38-20v-22Z" fill="${p.trim2}" stroke="#1c2822" stroke-width="3.5"/>
            <ellipse cx="396" cy="153" rx="38" ry="11" fill="${p.glow}" stroke="#1c2822" stroke-width="3.5"/>
            <path d="M438 160c16 0 22 8 22 14s-8 12-20 12" fill="none" stroke="#1c2822" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M460 124 424 150" stroke="#1c2822" stroke-width="4" stroke-linecap="round"/>
            <ellipse cx="396" cy="153" rx="18" ry="5" fill="#fff3d4" opacity=".45"/>
          </g>
          <!-- steam -->
          ${steamPath(236, 134, 1.15, '#ffffff', 0.7)}${steamPath(268, 126, 0.9, '#ffffff', 0.55)}${steamPath(396, 110, 1.2, '#ffffff', 0.72)}${steamPath(416, 116, 0.8, '#ffffff', 0.5)}
          <!-- umbrella / canopy -->
          <path d="M322 62v76" stroke="#1c2822" stroke-width="5" stroke-linecap="round"/>
          <g stroke="#1c2822" stroke-width="4" stroke-linejoin="round">
            <path d="M170 132 C196 58 448 58 476 132 Z" fill="${p.awning}"/>
          </g>
          <path d="M212 126 C228 78 290 66 322 66 C354 66 416 78 432 126 Z" fill="${p.awning2}" opacity=".95"/>
          <path d="M250 126 C260 86 296 68 322 66 C300 86 288 108 286 126 Z" fill="${p.awning}" opacity=".9"/>
          <path d="M394 126 C384 86 348 68 322 66 C344 86 356 108 358 126 Z" fill="${p.awning}" opacity=".9"/>
          <path d="M170 132 H476" stroke="#1c2822" stroke-width="5" stroke-linecap="round"/>
          <g fill="${p.awning2}" stroke="#1c2822" stroke-width="3">
            <path d="M170 132a17 17 0 0 0 34 0Z"/><path d="M238 132a17 17 0 0 0 34 0Z"/><path d="M306 132a17 17 0 0 0 34 0Z"/><path d="M374 132a17 17 0 0 0 34 0Z"/><path d="M442 132a17 17 0 0 0 34 0Z"/>
          </g>
          <circle cx="322" cy="58" r="7" fill="${p.accent}" stroke="#1c2822" stroke-width="3"/>
          <!-- string lights -->
          <path d="M30 38 C120 88 210 96 306 62" fill="none" stroke="#1c2822" stroke-width="2.5" opacity=".7"/>
          <g fill="${p.accent}" stroke="#1c2822" stroke-width="2">
            <circle cx="86" cy="66" r="7"/><circle cx="150" cy="85" r="7"/><circle cx="218" cy="88" r="6.5"/>
          </g>
          <g fill="#f8d27c"><circle cx="86" cy="66" r="2.5"/><circle cx="150" cy="85" r="2.5"/><circle cx="218" cy="88" r="2.2"/></g>
          <!-- little bush -->
          <g fill="${p.hill2}" stroke="#1c2822" stroke-width="3">
            <circle cx="566" cy="286" r="20"/><circle cx="592" cy="274" r="15"/><circle cx="604" cy="292" r="17"/>
          </g>
          <rect x="576" y="300" width="22" height="26" rx="4" fill="${p.accent}" stroke="#1c2822" stroke-width="3"/>
        </g>
      </svg>`;
    }

    return `<svg viewBox="0 0 640 380" role="img" aria-label="${esc(sign)}手绘门头示意" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sh-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky1}"/><stop offset="1" stop-color="${p.sky2}"/></linearGradient>
        <linearGradient id="sh-win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6a8"/><stop offset="1" stop-color="${p.glow}"/></linearGradient>
      </defs>
      <rect width="640" height="380" fill="url(#sh-sky)"/>
      <circle cx="92" cy="62" r="30" fill="#f2c36b" opacity=".65"/>
      <path d="M0 200 C80 150 170 138 250 166 C310 188 360 208 420 200 L420 260 L0 260 Z" fill="${p.hill}" opacity=".75"/>
      <path d="M360 206 C440 150 550 142 640 168 L640 262 L360 262 Z" fill="${p.hill2}" opacity=".5"/>
      <path d="M60 182 C120 158 190 152 250 166" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round" opacity=".55"/>
      <rect x="0" y="304" width="640" height="76" fill="${p.ground}"/>
      <path d="M0 304 H640" stroke="#1c2822" stroke-opacity=".25" stroke-width="3"/>
      <path d="M0 342 H640 M0 368 H640" stroke="#ffffff" stroke-opacity=".28" stroke-width="2" stroke-dasharray="16 22"/>
      <!-- shadow -->
      <ellipse cx="330" cy="320" rx="232" ry="16" fill="${p.shadow}"/>
      <!-- side wall -->
      <rect x="122" y="84" width="396" height="230" rx="8" fill="${p.wall}" stroke="#1c2822" stroke-width="4"/>
      <path d="M122 276 H518" stroke="#1c2822" stroke-opacity=".18" stroke-width="2.5"/>
      <!-- signboard -->
      <rect x="176" y="68" width="288" height="60" rx="9" fill="${p.sign}" stroke="#1c2822" stroke-width="4.5"/>
      <rect x="183" y="75" width="274" height="46" rx="5" fill="none" stroke="${p.signText}" stroke-opacity=".45" stroke-width="1.6"/>
      <circle cx="196" cy="98" r="3.5" fill="${p.signText}" opacity=".7"/><circle cx="444" cy="98" r="3.5" fill="${p.signText}" opacity=".7"/>
      <text x="320" y="${sign.length > 7 ? 103 : (sign.length > 5 ? 106 : 109)}" text-anchor="middle" font-family="${font}" font-weight="900" font-size="${fs}" fill="${p.signText}" letter-spacing="1.5">${esc(sign)}</text>
      <!-- striped awning -->
      <g stroke="#1c2822" stroke-width="4" stroke-linejoin="round">
        <path d="M104 130 H536 L522 176 H118 Z" fill="${p.awning}"/>
      </g>
      <g fill="${p.awning2}">
        <path d="M104 130 H160 L168 176 H118 Z"/><path d="M216 130 H272 L272 176 H226 Z"/><path d="M328 130 H384 L376 176 H334 Z"/><path d="M440 130 H536 L522 176 H468 Z"/>
      </g>
      <path d="M104 130 H536" stroke="#1c2822" stroke-width="4" stroke-linecap="round"/>
      <path d="M118 176 H522" stroke="#1c2822" stroke-width="4" stroke-linecap="round"/>
      <g fill="${p.awning2}" stroke="#1c2822" stroke-width="3.2">
        <path d="M118 176a17 17 0 0 0 34 0Z"/><path d="M184 176a17 17 0 0 0 34 0Z"/><path d="M250 176a17 17 0 0 0 34 0Z"/><path d="M316 176a17 17 0 0 0 34 0Z"/><path d="M382 176a17 17 0 0 0 34 0Z"/><path d="M448 176a17 17 0 0 0 34 0Z"/><path d="M488 176a17 17 0 0 0 34 0Z"/>
      </g>
      <!-- hanging lanterns -->
      <g stroke="#1c2822" stroke-width="3" stroke-linecap="round">
        <path d="M140 180v18M500 180v18"/>
      </g>
      <g stroke="#1c2822" stroke-width="3">
        <ellipse cx="140" cy="210" rx="12" ry="15" fill="${p.accent}"/><rect x="133" y="193" width="14" height="6" rx="2" fill="${p.sign}"/><path d="M140 225v12" stroke="${p.accent}" stroke-width="3"/>
        <ellipse cx="500" cy="210" rx="12" ry="15" fill="${p.accent}"/><rect x="493" y="193" width="14" height="6" rx="2" fill="${p.sign}"/><path d="M500 225v12" stroke="${p.accent}" stroke-width="3"/>
      </g>
      <!-- left window -->
      <rect x="164" y="212" width="96" height="86" rx="7" fill="url(#sh-win)" stroke="#1c2822" stroke-width="4"/>
      <path d="M212 212v86M164 254h96" stroke="#1c2822" stroke-width="3" opacity=".65"/>
      <path d="M184 280h44c0 12-8 16-22 16s-22-4-22-16Z" fill="${p.trim}" stroke="#1c2822" stroke-width="3"/>
      ${steamPath(196, 272, 0.7, '#ffffff', 0.8)}${steamPath(212, 268, 0.85, '#ffffff', 0.65)}
      <!-- door -->
      <rect x="286" y="214" width="84" height="112" rx="7" fill="${p.door}" stroke="#1c2822" stroke-width="4"/>
      <rect x="298" y="226" width="60" height="44" rx="4" fill="url(#sh-win)" stroke="#1c2822" stroke-width="3"/>
      <path d="M328 226v44" stroke="#1c2822" stroke-width="2.5" opacity=".6"/>
      <circle cx="354" cy="288" r="4.5" fill="${p.signText}" stroke="#1c2822" stroke-width="2.5"/>
      <path d="M286 302h84" stroke="#1c2822" stroke-width="3" opacity=".45"/>
      <!-- right window -->
      <rect x="386" y="212" width="92" height="86" rx="7" fill="url(#sh-win)" stroke="#1c2822" stroke-width="4"/>
      <path d="M432 212v86M386 254h92" stroke="#1c2822" stroke-width="3" opacity=".65"/>
      <g fill="${p.trim}" stroke="#1c2822" stroke-width="2.6">
        <rect x="398" y="262" width="18" height="26" rx="4"/><rect x="422" y="268" width="18" height="20" rx="4"/><rect x="446" y="258" width="18" height="30" rx="4"/>
      </g>
      <g fill="${p.accent}" opacity=".85"><circle cx="407" cy="258" r="5"/><circle cx="431" cy="264" r="4"/><circle cx="455" cy="254" r="5"/></g>
      <!-- window sill plants -->
      <rect x="158" y="298" width="108" height="8" rx="4" fill="${p.trim}" stroke="#1c2822" stroke-width="3"/>
      <g fill="${p.hill2}" stroke="#1c2822" stroke-width="2.6"><circle cx="176" cy="292" r="9"/><circle cx="190" cy="288" r="7"/></g>
      <!-- standing sign / chalkboard -->
      <g stroke="#1c2822" stroke-width="3.5" stroke-linejoin="round">
        <path d="M62 262 H112 L120 314 H54 Z" fill="${p.sign}"/>
        <path d="M70 320 62 338 M104 320 112 338" fill="none" stroke-linecap="round"/>
      </g>
      <text x="87" y="286" text-anchor="middle" font-family="${font}" font-weight="700" font-size="17" fill="${p.signText}">今日</text>
      <text x="87" y="307" text-anchor="middle" font-family="${font}" font-weight="700" font-size="17" fill="${p.signText}">开吃</text>
      <!-- basket at right -->
      <g stroke="#1c2822" stroke-width="3.2">
        <path d="M540 302h56l-8 32h-40Z" fill="${p.accent}"/>
        <path d="M548 302c0-16 8-24 20-24s20 8 20 24" fill="none"/>
        <path d="M540 314h56" fill="none" opacity=".5"/>
      </g>
      <g fill="${p.hill2}" stroke="#1c2822" stroke-width="2.2"><circle cx="556" cy="294" r="6"/><circle cx="570" cy="286" r="6"/><circle cx="583" cy="296" r="5"/></g>
      <!-- potted plant -->
      <g stroke="#1c2822" stroke-width="3">
        <path d="M84 300c0-16 6-30 16-40M90 300c4-18 14-28 28-32M84 300c-2-14-8-24-16-30" fill="none" stroke-linecap="round" stroke="${p.trim2}"/>
        <path d="M72 300h36l-6 26H78Z" fill="${p.trim}"/>
      </g>
      <!-- falling leaf accents -->
      <g fill="${p.accent}" opacity=".75"><ellipse cx="588" cy="70" rx="7" ry="3.5" transform="rotate(-24 588 70)"/><ellipse cx="46" cy="112" rx="6" ry="3" transform="rotate(18 46 112)"/></g>
    </svg>`;
  }

  function photoCard(photo, opts = {}) {
    if (!photo) return '';
    const tag = opts.tag || '实拍';
    const tagClass = opts.tagClass || '';
    const small = opts.small ? ' visual-card--small' : '';
    const title = opts.title || photo.title || '';
    const desc = photo.desc || opts.desc || '';
    const cap = `${title || ''} · ${photo.credit || ''}`;
    return `<figure class="visual-card${small}" style="margin:0">
      <div class="visual-card__media">
        <span class="visual-card__tag ${tagClass}">${esc(tag)}</span>
        <img src="${photo.src}" alt="${esc(title || '实拍照片')}" loading="lazy" data-lightbox="${photo.src}" data-lightbox-cap="${esc(cap)}">
      </div>
      <figcaption class="visual-card__foot">
        ${title ? `<div class="visual-card__title">${esc(title)}</div>` : ''}
        ${desc ? `<p class="visual-card__desc">${esc(desc)}</p>` : ''}
        <p class="visual-card__credit">图源：${esc(photo.credit || '公开资料')}</p>
      </figcaption>
    </figure>`;
  }

  function sketchCard(it, opts = {}) {
    const isShop = it.category === 'shop';
    const tag = isShop ? '手绘门头 · 非实拍' : '手绘摊位 · 非实拍';
    const title = opts.title || (isShop ? (it.storeSketchTitle || it.vendorShort || it.name) : `${it.vendorShort || it.name}的小摊`);
    const desc = opts.desc || (isShop
      ? '按店名和街区气质画的门头示意，认路请以招牌和地图定位为准。'
      : '按出摊气质画的摊位示意，真实摊车以现场为准。');
    return `<figure class="visual-card" style="margin:0">
      <div class="visual-card__media visual-card__media--svg">
        <span class="visual-card__tag visual-card__tag--hand">${tag}</span>
        ${storefrontSVG(it)}
      </div>
      <figcaption class="visual-card__foot">
        <div class="visual-card__title">${esc(title)}</div>
        <p class="visual-card__desc">${esc(desc)}</p>
        <p class="visual-card__credit">图源：手绘示意（非实拍）</p>
      </figcaption>
    </figure>`;
  }

  function visualSection(it) {
    const area = areaById(it.area);
    let inner = '';
    if (it.category === 'shop') {
      if (it.storefront) {
        const sfTag = it.storefront.tag || '门头实拍';
        inner += photoCard(it.storefront, { tag: sfTag, tagClass: sfTag === '门头实拍' ? 'live' : '', title: it.storefront.title || it.vendorShort, desc: it.storefront.desc || '' });
        if (it.areaPhoto) {
          inner += `<div class="visual-grid" style="grid-template-columns:1fr">${photoCard(it.areaPhoto, { tag: '街区实景', tagClass: '', small: true, title: it.areaPhoto.title || `再认认${area ? area.name : '这条街'}`, desc: it.areaPhoto.desc || '' })}</div>`;
        }
      } else {
        inner += sketchCard(it);
        if (it.areaPhoto) {
          inner += `<div class="visual-grid" style="grid-template-columns:1fr">${photoCard(it.areaPhoto, { tag: '街区实景', tagClass: '', small: true, title: it.areaPhoto.title || `再认认${area ? area.name : '这条街'}`, desc: it.areaPhoto.desc || '' })}</div>`;
        }
      }
    } else {
      if (it.areaPhoto) {
        inner += `<div class="visual-grid" style="grid-template-columns:1fr 1fr; align-items:stretch">
          ${photoCard(it.areaPhoto, { tag: '出摊街区 · 实拍', tagClass: 'live', small: true, title: it.areaPhoto.title || '先找到这条街', desc: it.areaPhoto.desc || '' })}
          ${sketchCard(it, { title: '想象一下小摊', desc: '到了街区，找冒热气的那一辆。' })}
        </div>`;
      } else {
        inner += sketchCard(it);
      }
    }
    return `<section class="detail-section">
      <h3 class="detail-section__title">${it.category === 'shop' ? '先认门头' : '先找摊位'} <small>${it.category === 'shop' ? 'STOREFRONT' : 'STREET STALL'}</small></h3>
      ${inner}
    </section>`;
  }

  /* ================================================================== DETAIL */
  function locationBadge(it) {
    const loc = it.locationStatus || 'verified';
    if (loc === 'unverified') return '<span class="badge badge--soft-stall">位置待核实</span>';
    if (loc === 'area') return '<span class="badge badge--gold">片区参考</span>';
    return '<span class="badge badge--soft-shop">地址已核实</span>';
  }

  function starsHTML(rating, cls = '') {
    const r = Math.round(Number(rating) || 0);
    return `<span class="rating ${cls}" aria-label="${r} 星">${[1, 2, 3, 4, 5].map(n => `<span class="rating__star ${n <= r ? 'is-on' : ''}" aria-hidden="true">★</span>`).join('')}</span>`;
  }

  function mapLinks(it) {
    const q = it.mapQuery || `${it.vendor} 湄潭`;
    return {
      amap: `https://uri.amap.com/search?keyword=${encodeURIComponent(q)}&city=${encodeURIComponent('湄潭县')}&view=map&src=meitan-passport`,
      baidu: `https://map.baidu.com/search/${encodeURIComponent(q)}`
    };
  }

  function detailInfoRows(it) {
    const links = mapLinks(it);
    const rows = [];
    rows.push(`<div class="info-row">
      <div class="info-row__icon">${ICON.pin}</div>
      <div class="info-row__main">
        <div class="info-row__label">${it.category === 'shop' ? '店铺地址' : '寻味位置'}</div>
        <div class="info-row__value">${esc(it.address)}</div>
        ${it.addressSub ? `<div class="info-row__sub">${esc(it.addressSub)}</div>` : ''}
      </div>
    </div>`);
    if (it.hours) {
      rows.push(`<div class="info-row">
        <div class="info-row__icon">${ICON.clock}</div>
        <div class="info-row__main">
          <div class="info-row__label">${it.category === 'shop' ? '营业时间' : '出摊时段'}</div>
          <div class="info-row__value">${esc(it.hours)}</div>
          ${it.hoursSub ? `<div class="info-row__sub">${esc(it.hoursSub)}</div>` : ''}
        </div>
      </div>`);
    }
    if (it.price) {
      rows.push(`<div class="info-row">
        <div class="info-row__icon">${ICON.wallet}</div>
        <div class="info-row__main">
          <div class="info-row__label">参考花费</div>
          <div class="info-row__value">${esc(it.price)}</div>
          ${it.priceSub ? `<div class="info-row__sub">${esc(it.priceSub)}</div>` : ''}
        </div>
      </div>`);
    }
    if (it.phone) {
      const tel = String(it.phone).replace(/[^\d+]/g, '');
      rows.push(`<div class="info-row">
        <div class="info-row__icon">${ICON.phone}</div>
        <div class="info-row__main">
          <div class="info-row__label">电话</div>
          <div class="info-row__value"><a href="tel:${tel}">${esc(it.phone)}</a></div>
          <div class="info-row__sub">来自公开平台，若打不通就以现场为准</div>
        </div>
      </div>`);
    }
    const phoneBtn = it.phone ? `<a class="mini-btn" href="tel:${String(it.phone).replace(/[^\d+]/g, '')}">${ICON.phone}打电话</a>` : '';
    return `<div class="info-card">
      ${rows.join('')}
      <div class="info-actions">
        <a class="mini-btn mini-btn--green" href="${links.amap}" target="_blank" rel="noopener noreferrer">${ICON.nav}高德地图</a>
        <a class="mini-btn" href="${links.baidu}" target="_blank" rel="noopener noreferrer">${ICON.nav}百度地图</a>
        <button class="mini-btn" type="button" data-action="copy-address" data-item="${it.id}">${ICON.copy}复制地址</button>
        ${phoneBtn}
      </div>
    </div>`;
  }

  function checkinHTML(c, it) {
    if (!c) {
      return `<div class="checkin-box">
        <div class="checkin-empty">
          <div class="checkin-empty__stamp" aria-hidden="true">待盖</div>
          <p><b>这一口还没打卡</b>吃到了就回来盖个章，记下日期、评分和当时的心情。不想写长文，打几颗星也算数。</p>
        </div>
      </div>`;
    }
    const tags = c.tags && c.tags.length ? `<div class="checkin-box__tags">${c.tags.map(t => `<span>#${esc(t)}</span>`).join('')}</div>` : '';
    const note = c.note ? `<p class="checkin-box__note">${esc(c.note)}</p>` : '';
    const photo = c.photo ? `<div class="checkin-box__photo" data-lightbox="${c.photo}" data-lightbox-cap="${esc(it.name)} · 我的打卡照片"><img src="${c.photo}" alt="${esc(it.name)}打卡照片"></div>` : '';
    return `<div class="checkin-box checkin-box--done">
      <div class="checkin-box__top">
        <div><strong>${RATING_WORDS[c.rating]}！</strong></div>
        <span class="checkin-box__date">${fmtFull(c.date)} · ${weekday(c.date)}</span>
      </div>
      <div class="checkin-box__rating">${starsHTML(c.rating)}<span>${c.rating}.0 分</span></div>
      ${note}${tags}${photo}
      <div class="checkin-box__actions">
        <button class="mini-btn" type="button" data-action="checkin-open" data-item="${it.id}">${ICON.edit}编辑打卡</button>
        <button class="mini-btn" type="button" data-action="share-item">${ICON.share}分享这一口</button>
      </div>
    </div>`;
  }

  function sourceHTML(it) {
    const list = (it.sources || []).map(s => {
      if (s.url) return `<li>${esc(s.label)} · <a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">查看来源</a></li>`;
      return `<li>${esc(s.label)}</li>`;
    }).join('');
    return `<details class="source-details">
      <summary>资料与图源 · 点开看看</summary>
      <ul>
        <li>菜品图：${esc(it.foodCredit || '公开资料')}（${esc(it.foodNature || '图片')}）</li>
        ${list}
      </ul>
      <p class="source-note">${esc(it.verifyNote || '信息整理自公开平台，营业时间、门头与摊位位置可能变化；出发前请以地图、电话或现场为准。部分照片为同类菜品或街区示意图，已在图注标明。')}</p>
    </details>`;
  }

  function renderDetail(id) {
    const it = itemById(id);
    if (!it) return;
    const c = store.checkins[id];
    const done = Boolean(c);
    const area = areaById(it.area);
    const cu = cuisineById(it.cuisine);
    const sheet = $('#detailSheet');
    if (!sheet) return;
    sheet.setAttribute('aria-label', `${it.name} 详情`);
    const long = it.name.length >= 8;
    const quickPrice = it.price ? `<span>参考 <b>${esc(it.price)}</b></span>` : '';
    const cta = done
      ? `<button class="btn btn--green" type="button" data-action="checkin-open" data-item="${it.id}">${ICON.check} 已打卡 · 编辑手记</button>`
      : `<button class="btn btn--red" type="button" data-action="checkin-open" data-item="${it.id}">到此一吃 · 盖个章</button>`;
    sheet.innerHTML = `
      <div class="detail-hero">
        <img class="detail-hero__img" src="${it.foodImg}" alt="${esc(it.name)}" data-lightbox="${it.foodImg}" data-lightbox-cap="${esc(it.name)} · ${esc(it.foodCredit || '')}">
        <div class="detail-hero__shade"></div>
        <div class="detail-hero__top">
          <button class="icon-btn" type="button" data-action="close-detail" aria-label="返回图鉴">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>
          </button>
          <div class="detail-hero__top-right">
            <button class="icon-btn" type="button" data-action="share-item" aria-label="分享这一口">${ICON.share}</button>
          </div>
        </div>
        <span class="detail-hero__no">NO.${pad2(it.no)} · ${esc(cu ? cu.label : '')}</span>
        <span class="detail-hero__credit">${esc(it.foodNature || '图片')} · ${esc(it.foodCredit || '公开资料')}</span>
      </div>
      <div class="detail-body">
        <div class="detail-head">
          <div class="detail-head__main">
            <div class="detail-badges">
              <span class="badge badge--${it.category}">${catLabel(it.category)}</span>
              <span class="badge badge--soft-${it.category}">${esc(area ? area.name : '')}</span>
              ${locationBadge(it)}
              ${done ? `<span class="badge badge--gold">已打卡 · ${fmtDot(c.date)}</span>` : ''}
            </div>
            <h2 class="detail-title ${long ? 'detail-title--long' : ''}">${esc(it.name)}</h2>
            <p class="detail-vendor"><b>${esc(it.vendor)}</b>${it.vendorNote ? ` · ${esc(it.vendorNote)}` : ''}</p>
          </div>
          <div class="detail-seal" aria-hidden="true">${esc(it.seal)}</div>
        </div>
        <div class="detail-quick">
          <span>${ICON.pin}${esc(area ? area.name : '')}</span>
          <span>${esc(cu ? cu.label : '')}</span>
          ${quickPrice}
          ${it.signature ? `<span>招牌 <b>${esc(it.signature)}</b></span>` : ''}
        </div>

        <section class="detail-section">
          <h3 class="detail-section__title">这一口，是什么味 <small>THE BITE</small></h3>
          <p class="prose">${esc(it.intro)}</p>
          ${it.quote ? `<div class="quote-line">“${esc(it.quote)}”</div>` : ''}
        </section>

        <section class="detail-section">
          <h3 class="detail-section__title">${it.category === 'shop' ? '去哪吃' : '去哪找'} <small>FIND IT</small></h3>
          ${detailInfoRows(it)}
        </section>

        ${visualSection(it)}

        <section class="detail-section">
          <h3 class="detail-section__title">点单小抄 <small>HOW TO ORDER</small></h3>
          <ul class="tips-list">
            ${(it.tips || []).map(t => `<li>${t}</li>`).join('')}
          </ul>
        </section>

        <section class="detail-section" id="myCheckin">
          <h3 class="detail-section__title">我的打卡 <small>MY STAMP</small></h3>
          ${checkinHTML(c, it)}
        </section>

        ${sourceHTML(it)}

        <div class="detail-cta-bar">
          ${cta}
          <button class="btn btn--ghost btn--icon" type="button" data-action="share-item" aria-label="分享这一口">${ICON.share}</button>
        </div>
      </div>`;
  }

  function openDetail(id) {
    const it = itemById(id);
    if (!it) return;
    if (!$('#randomModal').hidden) closeLayer('randomModal');
    const wasOpen = !$('#detailLayer').hidden;
    state.detailId = id;
    renderDetail(id);
    const sheet = $('#detailSheet');
    sheet.scrollTop = 0;
    if (!wasOpen) openLayer('detailLayer'); else setTimeout(() => sheet.focus({ preventScroll: true }), 10);
  }

  function closeDetail() {
    closeLayer('detailLayer');
  }

  /* ================================================================== LAYERS */
  const LAYER_IDS = ['detailLayer', 'checkinModal', 'randomModal', 'infoLayer', 'completeModal'];
  let lastFocused = null;

  function anyLayerOpen() { return LAYER_IDS.some(id => { const el = document.getElementById(id); return el && !el.hidden; }); }

  function openLayer(id) {
    const el = document.getElementById(id);
    if (!el) return;
    if (!anyLayerOpen()) lastFocused = document.activeElement;
    el.hidden = false;
    document.body.classList.add('is-locked');
    const dialog = el.querySelector('[role="dialog"]');
    if (dialog) setTimeout(() => { try { dialog.focus({ preventScroll: true }); } catch (_) {} }, 30);
  }

  function closeLayer(id) {
    const el = document.getElementById(id);
    if (!el || el.hidden) return;
    el.hidden = true;
    if (id === 'detailLayer') state.detailId = null;
    if (id === 'randomModal') { stopRandomTimers(); state.random.rolling = false; state.random.result = null; }
    if (!anyLayerOpen()) {
      document.body.classList.remove('is-locked');
      if (lastFocused && document.contains(lastFocused)) {
        try { lastFocused.focus({ preventScroll: true }); } catch (_) {}
      }
      lastFocused = null;
    }
  }

  function closeAllLayers() {
    LAYER_IDS.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.hidden = true;
    });
    stopRandomTimers();
    closeLightbox();
    document.body.classList.remove('is-locked');
    state.detailId = null;
    lastFocused = null;
  }

  function closeByKey(key) {
    const map = { detail: 'detailLayer', checkin: 'checkinModal', random: 'randomModal', info: 'infoLayer', complete: 'completeModal' };
    if (key === 'lightbox') { closeLightbox(); return; }
    if (map[key]) closeLayer(map[key]);
  }

  /* ================================================================== CHECK-IN */
  function openCheckin(id) {
    const it = itemById(id);
    if (!it) return;
    const existing = store.checkins[id];
    state.checkin = {
      id,
      editing: Boolean(existing),
      rating: existing ? existing.rating : 5,
      date: existing ? existing.date : todayStr(),
      note: existing ? existing.note : '',
      tags: existing ? [...existing.tags] : [],
      photo: existing ? existing.photo : null,
      error: ''
    };
    renderCheckinForm();
    openLayer('checkinModal');
  }

  function renderCheckinForm() {
    const c = state.checkin;
    if (!c) return;
    const it = itemById(c.id);
    const body = $('#checkinBody');
    if (!body || !it) return;
    const noteLen = c.note.length;
    body.innerHTML = `
      <div class="checkin-head">
        <img class="checkin-head__thumb" src="${it.foodImg}" alt="">
        <div>
          <h2 class="checkin-head__title" id="checkinTitle">${c.editing ? '编辑这次打卡' : '盖个章，记下这一口'}</h2>
          <p class="checkin-head__sub">NO.${pad2(it.no)} ${esc(it.name)} · ${esc(it.vendorShort || it.vendor)}</p>
        </div>
        <button class="icon-btn modal-close" type="button" data-close="checkin" aria-label="关闭打卡弹窗">×</button>
      </div>
      <form class="checkin-form" id="checkinForm" novalidate>
        <div class="field">
          <div class="field__label"><span>这一口，打几分？</span><small>${esc(RATING_WORDS[c.rating])}</small></div>
          <div class="star-input" role="group" aria-label="评分">
            ${[1, 2, 3, 4, 5].map(n => `<button type="button" class="${n <= c.rating ? 'is-on' : ''}" data-star="${n}" aria-label="${n} 星" aria-pressed="${n <= c.rating}">★</button>`).join('')}
            <span class="star-input__text">${RATING_WORDS[c.rating]}</span>
          </div>
        </div>
        <div class="field">
          <div class="field__label"><span>哪天吃的？</span><small>默认是今天，也可以补记</small></div>
          <input type="date" id="checkinDate" value="${esc(c.date)}" aria-label="打卡日期">
        </div>
        <div class="field">
          <div class="field__label"><span>贴几个小标签</span><small>可多选</small></div>
          <div class="tag-picker" role="group" aria-label="打卡标签">
            ${QUICK_TAGS.map(t => `<button type="button" class="${c.tags.includes(t) ? 'is-on' : ''}" data-tag="${esc(t)}" aria-pressed="${c.tags.includes(t)}">${esc(t)}</button>`).join('')}
          </div>
        </div>
        <div class="field">
          <div class="field__label"><span>写一句手记</span><small><span id="noteCount">${noteLen}</span>/160</small></div>
          <textarea class="textarea" id="checkinNote" maxlength="160" placeholder="味道、份量、排队值不值……写给自己下次看。">${esc(c.note)}</textarea>
        </div>
        <div class="field">
          <div class="field__label"><span>配一张现场图</span><small>选填，只存在本机</small></div>
          <div class="photo-row">
            ${c.photo ? `<div class="photo-preview"><img src="${c.photo}" alt="打卡照片预览"><button type="button" data-action="remove-photo" aria-label="移除照片">×</button></div>` : ''}
            <label class="photo-pick">${ICON.camera}<span>${c.photo ? '换一张照片' : '拍照 / 从相册选'}</span><input type="file" id="checkinPhoto" accept="image/*"></label>
          </div>
        </div>
        ${c.error ? `<p class="form-error" role="alert">${esc(c.error)}</p>` : ''}
        <div class="form-actions">
          <button class="btn btn--red" type="submit">${c.editing ? '保存修改' : '盖下这枚章'}</button>
        </div>
        ${c.editing ? `<button class="link-danger" type="button" data-action="delete-checkin">删除这次打卡</button>` : ''}
      </form>`;
  }

  function handlePhotoPick(file) {
    if (!file || !state.checkin) return;
    if (!file.type || !file.type.startsWith('image/')) {
      state.checkin.error = '请选择一张图片文件。';
      renderCheckinForm();
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      state.checkin.error = '这张照片太大了（超过 12MB），换一张小一点的吧。';
      renderCheckinForm();
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        try {
          const maxSide = 720;
          const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w; canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
          if (!state.checkin) return;
          state.checkin.photo = dataUrl;
          state.checkin.error = '';
          renderCheckinForm();
        } catch (err) {
          state.checkin.error = '照片处理失败了，换一张试试。';
          renderCheckinForm();
        }
      };
      img.onerror = () => {
        if (!state.checkin) return;
        state.checkin.error = '这张照片读不出来，换一张试试。';
        renderCheckinForm();
      };
      img.src = String(reader.result);
    };
    reader.onerror = () => {
      if (!state.checkin) return;
      state.checkin.error = '读取照片失败了，请再试一次。';
      renderCheckinForm();
    };
    reader.readAsDataURL(file);
  }

  function submitCheckin() {
    const c = state.checkin;
    if (!c) return;
    if (!isValidDate(c.date)) {
      c.error = '请选一个有效的日期。';
      renderCheckinForm();
      return;
    }
    const it = itemById(c.id);
    if (!it) return;
    const noteEl = $('#checkinNote');
    const noteVal = noteEl ? noteEl.value.trim().slice(0, 160) : String(c.note || '').trim().slice(0, 160);
    c.note = noteVal;
    if (noteVal.length > 160) {
      c.error = '手记最多 160 个字，删掉一点点吧。';
      renderCheckinForm();
      return;
    }
    const before = doneCount();
    const wasDone = isDone(c.id);
    const prev = store.checkins[c.id] ? { ...store.checkins[c.id] } : null;
    store.checkins[c.id] = {
      date: c.date,
      rating: clamp(Number(c.rating) || 5, 1, 5),
      note: noteVal,
      tags: [...c.tags],
      photo: c.photo || null,
      updatedAt: new Date().toISOString()
    };
    if (!persist()) {
      if (prev) store.checkins[c.id] = prev; else delete store.checkins[c.id];
      c.error = c.photo ? '本地存储空间不够，照片没能保存。可以先移除照片再试。' : '本地存储写入失败，请检查浏览器是否禁用了站点数据。';
      renderCheckinForm();
      return;
    }
    const after = doneCount();
    const detailScroll = $('#detailSheet') ? $('#detailSheet').scrollTop : 0;
    closeLayer('checkinModal');
    refreshAllAfterChange({ keepDetailScroll: true });
    if ($('#detailLayer').hidden === false) { const sheet = $('#detailSheet'); sheet.scrollTop = detailScroll; }
    if (!wasDone) {
      celebrate(after === 24 ? 36 : 16);
      if (after === 24) {
        showToast('第 24 枚章，全部吃遍！');
        setTimeout(openCompleteModal, 700);
      } else {
        const badge = MILESTONES.find(m => m.need === after);
        if (badge) showToast(`解锁「${badge.name}」徽章 · 已吃 ${after}/24`);
        else showToast(`盖下第 ${after} 枚章：${it.name}，真香！`);
      }
    } else {
      showToast('手记已更新');
    }
  }

  function deleteCheckin() {
    const c = state.checkin;
    if (!c) return;
    const it = itemById(c.id);
    if (!window.confirm(`确定删除「${it ? it.name : ''}」的打卡记录吗？照片和手记也会一起删掉。`)) return;
    delete store.checkins[c.id];
    if (!persist()) showToast('删除已生效，但写入本地存储失败', 'warn');
    const detailScroll = $('#detailSheet') ? $('#detailSheet').scrollTop : 0;
    closeLayer('checkinModal');
    refreshAllAfterChange({ keepDetailScroll: true });
    if (!$('#detailLayer').hidden) { const sheet = $('#detailSheet'); sheet.scrollTop = detailScroll; }
    showToast('已删除这次打卡', 'info');
  }

  /* ================================================================== RANDOM PICKER */
  function randomCandidates(scope) {
    const todo = ITEMS.filter(it => !isDone(it.id));
    if (scope === 'todo' && todo.length) return todo;
    return ITEMS.slice();
  }

  function stopRandomTimers() {
    if (state.random.timer) { clearTimeout(state.random.timer); state.random.timer = null; }
    if (state.random.flicker) { clearInterval(state.random.flicker); state.random.flicker = null; }
  }

  function openRandom() {
    stopRandomTimers();
    state.random.scope = ITEMS.some(it => !isDone(it.id)) ? 'todo' : 'all';
    state.random.result = null;
    state.random.rolling = false;
    renderRandom();
    openLayer('randomModal');
  }

  function renderRandom() {
    const r = state.random;
    const body = $('#randomBody');
    if (!body) return;
    const todoLeft = ITEMS.filter(it => !isDone(it.id)).length;
    let stage = '';
    if (r.rolling) {
      const it = r.rollingItem;
      stage = `<div class="random-stage"><div class="random-reel">
        <div class="random-reel__dice">${ICON.dice}</div>
        <div class="random-reel__name">${esc(it ? it.name : '……')}</div>
        <div class="random-reel__sub">${esc(it ? (it.vendorShort || it.vendor) : '正在翻你的寒假清单')}</div>
      </div><p class="random-note">正在翻你的寒假清单，看看今天和哪一味有缘…</p></div>`;
    } else if (r.result) {
      const it = r.result;
      const area = areaById(it.area);
      stage = `<div class="random-stage">
        <div class="random-result">
          <img class="random-result__img" src="${it.foodImg}" alt="${esc(it.name)}">
          <div class="random-result__body">
            <div class="detail-badges" style="margin-bottom:6px">
              <span class="badge badge--${it.category}">${catLabel(it.category)}</span>
              <span class="badge badge--soft-${it.category}">${esc(area ? area.name : '')}</span>
              <span class="badge badge--gold">NO.${pad2(it.no)}</span>
            </div>
            <div class="random-result__title">${esc(it.name)}</div>
            <div class="random-result__meta">${esc(it.vendor)}</div>
            <p class="random-result__desc">${esc(it.intro)}</p>
          </div>
        </div>
      </div>`;
    } else {
      stage = `<div class="random-stage"><div class="random-reel">
        <div class="random-reel__dice">${ICON.dice}</div>
        <div class="random-reel__name">？</div>
        <div class="random-reel__sub">点下面按钮，让今天的胃替你做决定</div>
      </div><p class="random-note">${todoLeft > 0 ? `还有 ${todoLeft} 味没打卡，优先从还没吃的里面挑。` : '24 味都吃过了？那就从全部里面再翻一次牌。'}</p></div>`;
    }
    body.innerHTML = `
      <div class="random-scope" role="group" aria-label="抽取范围">
        <button type="button" class="${r.scope === 'todo' ? 'is-active' : ''}" data-action="random-scope" data-scope="todo" ${todoLeft === 0 ? 'disabled' : ''}>还没吃的${todoLeft === 0 ? '（0）' : ''}</button>
        <button type="button" class="${r.scope === 'all' ? 'is-active' : ''}" data-action="random-scope" data-scope="all">全部 24 味</button>
      </div>
      ${stage}
      ${r.rolling ? '' : (r.result
        ? `<div class="random-actions">
            <button class="btn btn--ghost" type="button" data-action="random-roll">再摇一次</button>
            <button class="btn btn--red" type="button" data-action="random-go">就吃这个 ${ICON.arrow}</button>
          </div>`
        : `<div class="random-actions"><button class="btn btn--red btn--block" type="button" data-action="random-roll">${ICON.dice} 摇一摇，今天吃什么</button></div>`)}`;
  }

  function rollRandom() {
    const r = state.random;
    if (r.rolling) return;
    const pool = randomCandidates(r.scope);
    if (!pool.length) return;
    stopRandomTimers();
    r.result = null;
    r.rolling = true;
    let count = 0;
    const total = reducedMotion() ? 1 : 13;
    const finalItem = pool[Math.floor(Math.random() * pool.length)];
    r.rollingItem = pool[Math.floor(Math.random() * pool.length)];
    renderRandom();
    if (reducedMotion()) {
      r.rolling = false; r.result = finalItem; r.rollingItem = null; renderRandom();
      return;
    }
    r.flicker = setInterval(() => {
      r.rollingItem = pool[Math.floor(Math.random() * pool.length)];
      const nameEl = $('#randomBody .random-reel__name');
      const subEl = $('#randomBody .random-reel__sub');
      if (nameEl) nameEl.textContent = r.rollingItem.name;
      if (subEl) subEl.textContent = r.rollingItem.vendorShort || r.rollingItem.vendor;
    }, 65);
    r.timer = setTimeout(() => {
      clearInterval(r.flicker); r.flicker = null; r.timer = null;
      r.rolling = false;
      r.result = finalItem;
      r.rollingItem = null;
      renderRandom();
    }, 65 * (total - 1) + 140);
  }

  /* ================================================================== MAP VIEW */
  function mapArtSVG() {
    return `<svg class="map-art" viewBox="0 0 400 435" preserveAspectRatio="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mLand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#edf0dd"/><stop offset="1" stop-color="#e1e6d0"/></linearGradient>
        <linearGradient id="mRiver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8cfc7"/><stop offset="1" stop-color="#7fb3ae"/></linearGradient>
        <pattern id="mDots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#1c2822" opacity=".11"/></pattern>
      </defs>
      <rect width="400" height="435" fill="url(#mLand)"/>
      <rect width="400" height="435" fill="url(#mDots)"/>
      <!-- tea hills -->
      <path d="M-24 104 C34 44 112 24 182 48 C236 68 262 102 246 146 C164 164 62 168 -24 140 Z" fill="#c9d9bf" opacity=".9"/>
      <path d="M-14 92 C44 52 108 40 170 60" fill="none" stroke="#a7be9f" stroke-width="2.2" stroke-dasharray="2 8" stroke-linecap="round"/>
      <path d="M-6 114 C52 78 112 68 190 82" fill="none" stroke="#a7be9f" stroke-width="2.2" stroke-dasharray="2 8" stroke-linecap="round"/>
      <path d="M10 134 C66 106 126 100 200 114" fill="none" stroke="#a7be9f" stroke-width="2.2" stroke-dasharray="2 8" stroke-linecap="round" opacity=".7"/>
      <path d="M282 26 C334 2 390 8 424 42 L424 134 C372 122 322 100 290 70 Z" fill="#d3dfc6" opacity=".85"/>
      <!-- roads -->
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M36 92 C92 108 120 152 128 208 C138 270 178 302 244 322 C298 338 330 366 342 420" stroke="#faf4e5" stroke-width="13" opacity=".92"/>
        <path d="M334 84 C312 132 268 160 246 196 C214 246 220 286 254 334" stroke="#faf4e5" stroke-width="11" opacity=".92"/>
        <path d="M34 302 C86 296 142 286 212 292 C274 298 334 306 398 302" stroke="#faf4e5" stroke-width="10" opacity=".88"/>
        <path d="M36 92 C92 108 120 152 128 208 C138 270 178 302 244 322 C298 338 330 366 342 420" stroke="#d6c6a8" stroke-width="1.6" stroke-dasharray="5 8"/>
        <path d="M334 84 C312 132 268 160 246 196 C214 246 220 286 254 334" stroke="#d6c6a8" stroke-width="1.6" stroke-dasharray="5 8"/>
        <path d="M34 302 C86 296 142 286 212 292 C274 298 334 306 398 302" stroke="#d6c6a8" stroke-width="1.6" stroke-dasharray="5 8"/>
      </g>
      <!-- river -->
      <path d="M424 -12 C376 42 392 96 354 142 C320 184 326 216 296 252 C264 290 272 328 226 358 C182 386 156 406 140 452 L80 452 C98 400 144 380 180 346 C216 312 228 276 252 240 C280 199 294 166 310 128 C330 82 352 34 372 -12 Z" fill="url(#mRiver)" opacity=".95"/>
      <path d="M398 0 C364 48 370 88 338 134 C308 178 312 206 282 244 C254 278 254 314 216 342 C176 372 146 398 126 438" fill="none" stroke="#f6fbf4" stroke-width="2" stroke-dasharray="1 9" stroke-linecap="round" opacity=".8"/>
      <text x="300" y="318" fill="#3f707a" font-size="15" font-family="KaiTi, STKaiti, serif" font-weight="700" letter-spacing="5" transform="rotate(62 300 318)" opacity=".8">湄 江</text>
      <!-- bridge -->
      <g stroke="#8d6b45" stroke-width="3.4" stroke-linecap="round">
        <path d="M232 344 L296 368"/><path d="M238 334 L302 358" opacity=".45"/>
        <path d="M240 328 L240 350"/><path d="M296 350 L296 374"/>
      </g>
      <!-- trees -->
      <g fill="#9db895" opacity=".88">
        <circle cx="54" cy="50" r="9"/><circle cx="70" cy="42" r="6"/><circle cx="78" cy="56" r="5"/>
        <circle cx="366" cy="116" r="10"/><circle cx="382" cy="106" r="6"/>
        <circle cx="54" cy="352" r="11"/><circle cx="72" cy="366" r="6"/><circle cx="356" cy="238" r="8"/>
        <circle cx="322" cy="404" r="10"/><circle cx="304" cy="414" r="6"/><circle cx="150" cy="36" r="7"/><circle cx="136" cy="44" r="4.5"/>
      </g>
      <g fill="#fbf5e8" opacity=".9"><circle cx="108" cy="28" r="2"/><circle cx="126" cy="20" r="1.5"/><circle cx="328" cy="36" r="2"/><circle cx="346" cy="26" r="1.4"/><circle cx="52" cy="396" r="2"/><circle cx="38" cy="384" r="1.4"/></g>
      <!-- little houses -->
      <g opacity=".45" fill="none" stroke="#5c6d60" stroke-width="1.7" stroke-linejoin="round">
        <path d="M286 200l9-8 9 8v11h-18Z"/><path d="M310 211l7-6 7 6v9h-14Z"/><path d="M74 230l8-7 8 7v10H74Z"/><path d="M96 242l6-5 6 5v8H96Z"/>
      </g>
    </svg>`;
  }

  function areaStats(areaId) {
    const list = ITEMS.filter(it => it.area === areaId);
    const done = list.filter(it => isDone(it.id)).length;
    return { total: list.length, done, allDone: list.length > 0 && done === list.length };
  }

  function mappedAreas() {
    return AREAS.filter(a => a.onMap !== false);
  }

  function activeAreaId() {
    const mapped = mappedAreas();
    if (state.area && mapped.some(a => a.id === state.area)) return state.area;
    // default: area with most items, tie -> first
    const sorted = [...mapped].sort((a, b) => areaStats(b.id).total - areaStats(a.id).total);
    return sorted[0] ? sorted[0].id : (mapped[0] && mapped[0].id);
  }

  function renderMap() {
    const wrap = $('#mapContent');
    if (!wrap) return;
    const current = activeAreaId();
    state.area = current;
    const area = areaById(current);
    const pins = mappedAreas().map(a => {
      const st = areaStats(a.id);
      if (st.total === 0) return '';
      const active = a.id === current;
      const doneCls = st.allDone ? ' is-done' : '';
      const pos = a.map || { x: 50, y: 50 };
      return `<button class="map-pin ${active ? 'is-active' : ''}${doneCls}" type="button" data-area="${a.id}" style="left:${pos.x}%;top:${pos.y}%" aria-label="${esc(a.name)}，${st.total} 味，已吃 ${st.done} 味${active ? '，当前选中' : ''}" aria-pressed="${active}">
        <span class="map-pin__dot">${st.total}</span>
        <span class="map-pin__label">${esc(a.mapLabel || a.shortName || a.name)}</span>
      </button>`;
    }).join('');

    const tabs = mappedAreas().filter(a => areaStats(a.id).total > 0).map(a =>
      `<button class="area-tab ${a.id === current ? 'is-active' : ''}" type="button" data-area="${a.id}">${esc(a.shortName || a.name)}</button>`
    ).join('');

    const areaItemHTML = it => {
      const c = store.checkins[it.id];
      const cu = cuisineById(it.cuisine);
      const loc = it.locationStatus || 'verified';
      const locText = loc === 'unverified' ? '位置待确认' : (loc === 'area' ? (cu ? cu.label : '片区参考') : (cu ? cu.label : ''));
      return `<button class="area-item" type="button" data-open-item="${it.id}">
        <span class="area-item__thumb"><img src="${it.foodImg}" alt="" loading="lazy"></span>
        <span class="area-item__body">
          <span class="area-item__name">${esc(it.name)}</span>
          <span class="area-item__vendor">${esc(it.vendorShort || it.vendor)}</span>
          <span class="area-item__meta">
            <span class="badge badge--soft-${it.category}">${catLabel(it.category)}</span>
            ${c ? `<span class="badge badge--gold">已吃 · ${fmtDot(c.date)}</span>` : `<span class="badge badge--soft-${it.category}">${esc(locText)}</span>`}
          </span>
        </span>
        <span class="area-item__go" aria-hidden="true">${ICON.arrow}</span>
      </button>`;
    };

    const areaItems = ITEMS.filter(it => it.area === current);
    const areaList = areaItems.length ? areaItems.map(areaItemHTML).join('') : `<p class="area-empty">这一带暂时没有列进清单的打卡点，去别的街区看看吧。</p>`;
    const pendingItems = ITEMS.filter(it => it.area === 'pending');
    const pendingHTML = pendingItems.length ? `<section class="routes pending-section" aria-label="待解锁摊位">
      <div class="section-head">
        <div><p class="eyebrow">TO BE UNLOCKED · 待解锁</p><h2 class="section-title" style="font-size:23px;margin-top:2px">还没查到位置的 ${pendingItems.length} 味</h2></div>
      </div>
      <p class="pending-lead">这几样在公开平台查不到稳定门店或摊位，先不在地图上乱标。等你问到推荐人或本地朋友，再去现场解锁。</p>
      <div class="area-items">${pendingItems.map(areaItemHTML).join('')}</div>
    </section>` : '';

    const routes = ROUTES.map((r, idx) => {
      const steps = r.items.map(id => itemById(id)).filter(Boolean);
      if (!steps.length) return '';
      const doneN = steps.filter(s => isDone(s.id)).length;
      return `<article class="route-card">
        <span class="route-card__num" aria-hidden="true">${idx + 1}</span>
        <h3 class="route-card__title">${esc(r.title)}</h3>
        <p class="route-card__sub">${esc(r.sub)} · 已吃 ${doneN}/${steps.length}</p>
        <div class="route-steps">
          ${steps.map((s, i) => `<button class="route-step ${isDone(s.id) ? 'is-done' : ''}" type="button" data-open-item="${s.id}">${isDone(s.id) ? '✓ ' : ''}${esc(s.name)}</button>${i < steps.length - 1 ? '<span class="route-arrow" aria-hidden="true">→</span>' : ''}`).join('')}
        </div>
      </article>`;
    }).join('');

    wrap.innerHTML = `
      <div class="map-lead">
        <p class="eyebrow">NEIGHBORHOODS · 觅食地图</p>
        <h2 class="section-title">按街区，顺路吃过去</h2>
        <p>湄潭县城不大，好吃的沿着几条老街和河边散开：清早先嗦一碗粉，下午在老城找小吃，入夜再去河边和商场楼下觅食。点一点地图上的街区，看看那一带藏着哪几味。</p>
      </div>
      <div class="map-board" aria-label="湄潭县城觅食街区手绘示意图">
        ${mapArtSVG()}
        ${pins}
        <div class="map-compass" aria-hidden="true">茶乡<br>湄潭</div>
        <div class="map-note">手绘示意图 · 非精确比例与方位</div>
      </div>
      <div class="map-legend">
        <span><i style="background:var(--ink)"></i>街区里的打卡点数</span>
        <span><i style="background:var(--red)"></i>当前选中</span>
        <span><i style="background:var(--gold)"></i>这一带已全部吃完</span>
      </div>
      <div class="area-tabs" role="tablist" aria-label="选择街区">${tabs}</div>
      <div class="area-detail">
        <article class="area-card" aria-live="polite">
          <div class="area-card__cover">
            <img src="${area.photo}" alt="${esc(area.name)}实景" data-lightbox="${area.photo}" data-lightbox-cap="${esc(area.name)} · ${esc(area.photoCredit || '街区实景')}" loading="lazy">
            <div class="area-card__title"><h3>${esc(area.name)}</h3><p>${esc(area.tagline)}</p></div>
          </div>
          <div class="area-card__body">
            <p class="area-card__desc">${esc(area.desc)}</p>
            <div class="area-facts">
              <span><b>什么时候去</b> ${esc(area.bestTime)}</span>
              <span><b>怎么逛</b> ${esc(area.vibe)}</span>
              <span><b>清单</b> ${areaStats(current).done}/${areaStats(current).total} 已吃</span>
            </div>
            <div class="area-items">${areaList}</div>
          </div>
        </article>
      </div>
      <section class="routes" aria-label="顺路吃路线">
        <div class="section-head">
          <div><p class="eyebrow">ROUTES · 顺路吃四条线</p><h2 class="section-title" style="font-size:23px;margin-top:2px">一条街，一条胃</h2></div>
        </div>
        <div class="route-list">${routes}</div>
      </section>
      ${pendingHTML}
      <footer class="app-foot">
        <p>地图是画的，胃口是真的。</p>
        <p class="app-foot__tiny">街区位置为县城大致方位示意，出发前请打开地图导航。</p>
      </footer>`;
  }

  /* ================================================================== PASSPORT VIEW */
  function avgRating() {
    const arr = doneItems().map(it => store.checkins[it.id].rating).filter(n => Number.isFinite(n));
    if (!arr.length) return null;
    return Math.round((arr.reduce((a, b) => a + b, 0) / arr.length) * 10) / 10;
  }

  function renderPassport() {
    const wrap = $('#passportContent');
    if (!wrap) return;
    const done = doneCount();
    const total = ITEMS.length;
    const doneShop = ITEMS.filter(it => it.category === 'shop' && isDone(it.id)).length;
    const totalShop = ITEMS.filter(it => it.category === 'shop').length;
    const doneStall = ITEMS.filter(it => it.category === 'stall' && isDone(it.id)).length;
    const totalStall = ITEMS.filter(it => it.category === 'stall').length;
    const avg = avgRating();
    const stickerText = done === 0 ? '待启封' : (done >= total ? '全部吃遍' : `已盖章<br>${done}/24`);
    const stickerCls = done === 0 ? ' passport-cover__sticker--empty' : '';

    const stamps = ITEMS.map((it, idx) => {
      const c = store.checkins[it.id];
      const rot = STAMP_ROTS[idx % STAMP_ROTS.length];
      if (c) {
        return `<button class="stamp-cell is-done" type="button" data-open-item="${it.id}" aria-label="${esc(it.name)}，已打卡 ${fmtFull(c.date)}，${c.rating} 星">
          <span class="stamp" style="--rot:${rot}deg" aria-hidden="true"><span class="stamp__char">${esc(it.seal)}</span><span class="stamp__tiny">MEITAN · 24</span></span>
          <span class="stamp-label">${esc(it.name)}</span>
        </button>`;
      }
      return `<button class="stamp-cell is-empty" type="button" data-open-item="${it.id}" aria-label="${esc(it.name)}，还没打卡">
        <span class="stamp stamp--empty" aria-hidden="true"><span class="stamp__char">${pad2(it.no)}</span><span class="stamp__tiny">待吃</span></span>
        <span class="stamp-label">${esc(it.name)}</span>
      </button>`;
    }).join('');

    const milestones = MILESTONES.map(m => {
      const on = done >= m.need;
      return `<div class="milestone ${on ? 'is-unlocked' : ''}">
        <div class="milestone__icon" aria-hidden="true">${esc(m.char)}</div>
        <div class="milestone__name">${esc(m.name)}</div>
        <div class="milestone__req">${on ? '已解锁' : `<b>${done}</b>/${m.need} 味`}</div>
      </div>`;
    }).join('');

    const highlights = doneItems()
      .filter(it => (store.checkins[it.id].note || '').trim().length > 0)
      .sort((a, b) => {
        const ca = store.checkins[a.id], cb = store.checkins[b.id];
        return String(cb.updatedAt).localeCompare(String(ca.updatedAt));
      })
      .slice(0, 3);
    const highlightHTML = highlights.length ? `<div class="highlight-list">${highlights.map(it => {
      const c = store.checkins[it.id];
      return `<button class="highlight-card" type="button" data-open-item="${it.id}">
        <span class="highlight-card__thumb"><img src="${it.foodImg}" alt=""></span>
        <span class="highlight-card__top"><span class="highlight-card__name">${esc(it.name)}</span><span class="highlight-card__date">${fmtDot(c.date)} · ${c.rating}★</span></span>
        <span class="highlight-card__note" style="display:block">${esc(c.note)}</span>
      </button>`;
    }).join('')}</div>` : `<div class="highlight-empty">还没有手记。打卡时写一句“值不值得再来”，这里就会替你记住。</div>`;

    wrap.innerHTML = `
      <section class="passport-cover" aria-label="寒假吃货护照">
        <div class="passport-cover__grain"></div>
        <div class="passport-cover__top">
          <div class="passport-cover__kicker">GUIZHOU · MEITAN<b>寒假吃货护照</b></div>
          <div class="passport-cover__emblem" aria-hidden="true"><span>湄</span></div>
        </div>
        <div class="passport-cover__sticker${stickerCls}" aria-hidden="true">${stickerText}</div>
        <h2 class="passport-cover__title">回湄潭<br><em>吃遍廿四味</em></h2>
        <p class="passport-cover__en">MEITAN FOOD PASSPORT · 2026—2027</p>
        <div class="passport-cover__rule"></div>
        <div class="passport-cover__meta">
          <dl>
            <div><dt>持照人</dt><dd>回家的人</dd></div>
            <div><dt>签发地</dt><dd>贵州 · 湄潭</dd></div>
            <div><dt>有效期</dt><dd>整个寒假</dd></div>
          </dl>
          <div class="passport-progress">
            <div class="passport-progress__num">${done}<small> / ${total}</small></div>
            <div class="passport-progress__label">STAMPS COLLECTED</div>
          </div>
        </div>
      </section>

      <section class="passport-section">
        <div class="section-head">
          <div><p class="eyebrow">STAMPS · 风味印章</p><h2 class="section-title" style="font-size:23px;margin-top:2px">二十四枚章，慢慢盖</h2></div>
          <span class="section-note">点印章看详情</span>
        </div>
        <div class="stamp-grid-wrap"><div class="stamp-grid">${stamps}</div></div>
      </section>

      <section class="passport-section">
        <div class="section-head">
          <div><p class="eyebrow">MILESTONES · 小里程碑</p><h2 class="section-title" style="font-size:23px;margin-top:2px">吃着吃着，就解锁了</h2></div>
        </div>
        <div class="milestones">${milestones}</div>
      </section>

      <section class="passport-section">
        <div class="section-head">
          <div><p class="eyebrow">NUMBERS · 胃口小结</p><h2 class="section-title" style="font-size:23px;margin-top:2px">这个寒假的战绩</h2></div>
        </div>
        <div class="stat-cards">
          <div class="stat-card stat-card--green"><div class="stat-card__label">有店面</div><div class="stat-card__value">${doneShop}<small> / ${totalShop}</small></div><div class="stat-card__hint">坐下来慢慢吃</div></div>
          <div class="stat-card stat-card--red"><div class="stat-card__label">路边摊</div><div class="stat-card__value">${doneStall}<small> / ${totalStall}</small></div><div class="stat-card__hint">认准烟火气</div></div>
          <div class="stat-card stat-card--gold"><div class="stat-card__label">平均打分</div><div class="stat-card__value">${avg === null ? '—' : avg.toFixed(1)}</div><div class="stat-card__hint">${avg === null ? '还没打分' : `已评 ${done} 味`}</div></div>
        </div>
      </section>

      <section class="passport-section">
        <div class="section-head">
          <div><p class="eyebrow">HIGHLIGHTS · 高光手记</p><h2 class="section-title" style="font-size:23px;margin-top:2px">值得记下来的那几口</h2></div>
          ${highlights.length ? '<button class="section-head__link" type="button" data-tab="journal">全部手记</button>' : ''}
        </div>
        ${highlightHTML}
      </section>

      <div class="passport-actions">
        <button class="btn btn--green" type="button" data-action="poster">${ICON.download} 生成寒假食单海报</button>
        <button class="btn btn--ghost" type="button" data-action="export">${ICON.download} 导出打卡备份</button>
      </div>
      <p class="app-foot__tiny" style="text-align:center;margin-top:9px;color:var(--ink-faint)">海报是一张 1080×1440 的图片，会直接保存到你的设备。</p>
      <footer class="app-foot">
        <p>胃会记得，哪一口是回家的味道。</p>
      </footer>`;
  }

  /* ================================================================== JOURNAL VIEW */
  function renderJournal() {
    const wrap = $('#journalContent');
    if (!wrap) return;
    const done = doneItems();
    const isStandalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;

    let timelineHTML = '';
    if (!done.length) {
      timelineHTML = `<div class="journal-empty">
        <div class="journal-empty__seal" aria-hidden="true">还没<br>开吃</div>
        <h3>第一口，从哪里开始？</h3>
        <p>吃到好吃的就回来盖个章。<br>日期、分数、一句手记，都是这个寒假的证据。</p>
        <button class="btn btn--red" type="button" data-tab="atlas">去图鉴挑一个 ${ICON.arrow}</button>
      </div>`;
    } else {
      const groups = {};
      done.forEach(it => {
        const c = store.checkins[it.id];
        const key = c.date;
        if (!groups[key]) groups[key] = [];
        groups[key].push(it);
      });
      const keys = Object.keys(groups).sort((a, b) => b.localeCompare(a));
      timelineHTML = `<div class="timeline">${keys.map(day => {
        const items = groups[day].sort((a, b) => String(store.checkins[b.id].updatedAt).localeCompare(String(store.checkins[a.id].updatedAt)));
        return `<section class="timeline-day">
          <div class="timeline-day__head">
            <span class="timeline-day__date">${fmtFull(day)}</span>
            <span class="timeline-day__label">${weekday(day)} · 吃了 ${items.length} 味</span>
            <span class="timeline-day__count">${items.reduce((n, it) => n + store.checkins[it.id].rating, 0)} 星</span>
          </div>
          <div class="timeline-list">${items.map(it => {
            const c = store.checkins[it.id];
            const tags = c.tags && c.tags.length ? `<div class="timeline-item__tags">${c.tags.map(t => `<span>#${esc(t)}</span>`).join('')}</div>` : '';
            const note = c.note ? `<p class="timeline-item__note">${esc(c.note)}</p>` : '';
            const photoBadge = c.photo ? '<i>有图</i>' : '';
            return `<button class="timeline-item" type="button" data-open-item="${it.id}">
              <span class="timeline-item__thumb"><img src="${c.photo || it.foodImg}" alt="" loading="lazy">${photoBadge}<i>NO.${pad2(it.no)}</i></span>
              <span class="timeline-item__body">
                <span class="timeline-item__top"><span class="timeline-item__name">${esc(it.name)}</span>${starsHTML(c.rating)}</span>
                <span class="timeline-item__vendor">${esc(it.vendorShort || it.vendor)} · ${esc(areaById(it.area)?.shortName || areaById(it.area)?.name || '')}</span>
                ${note}${tags}
              </span>
              <span class="timeline-item__edit" aria-hidden="true">${ICON.edit}</span>
            </button>`;
          }).join('')}</div>
        </section>`;
      }).join('')}</div>`;
    }

    const nextUp = ITEMS.filter(it => !isDone(it.id));
    const nextHTML = nextUp.length ? `<section class="next-up">
      <div class="section-head">
        <div><p class="eyebrow">NEXT UP · 接下来吃</p><h2 class="section-title" style="font-size:23px;margin-top:2px">清单上还没盖章的</h2></div>
        <span class="section-note" style="font-size:11px;color:var(--ink-faint)">还有 ${nextUp.length} 味</span>
      </div>
      <div class="next-scroll">
        ${nextUp.slice(0, 8).map(it => `<button class="next-card" type="button" data-open-item="${it.id}">
          <span class="next-card__img" style="display:block"><img src="${it.foodImg}" alt="" loading="lazy"><span class="badge badge--${it.category}">${catLabel(it.category)}</span></span>
          <span class="next-card__body" style="display:block"><span class="next-card__name" style="display:block">${esc(it.name)}</span><span class="next-card__area" style="display:block">${esc(areaById(it.area)?.shortName || areaById(it.area)?.name || '')} · ${esc(it.vendorShort || it.vendor)}</span></span>
        </button>`).join('')}
      </div>
      ${nextUp.length > 8 ? `<p class="app-foot__tiny" style="text-align:left;margin:4px 2px 0">图鉴里还有 ${nextUp.length - 8} 味没展示在这里。</p>` : ''}
    </section>` : `<section class="next-up"><div class="highlight-empty" style="text-align:center">清单已经全部盖满啦！去「护照」生成一张寒假食单海报吧。</div></section>`;

    wrap.innerHTML = `
      <div class="journal-lead">
        <p class="eyebrow">JOURNAL · 我的打卡手记</p>
        <h2 class="section-title">吃过的，都算数</h2>
        <p>这里按日期收着每一枚章背后的手记和评分。只有你自己能看到，数据只存在这台设备里。</p>
      </div>
      ${timelineHTML}
      ${nextHTML}
      <section class="tools-panel" aria-label="数据与关于">
        <div class="tools-panel__head"><h3>数据与关于</h3><span>本地保存 · 不上传云端</span></div>
        <div class="tools-grid">
          <button class="tool-btn" type="button" data-action="export">${ICON.download}<span>导出备份<small>存成 JSON 文件</small></span></button>
          <button class="tool-btn" type="button" data-action="import">${ICON.upload}<span>导入备份<small>从文件恢复打卡</small></span></button>
          <button class="tool-btn" type="button" data-action="open-info">${ICON.info}<span>关于图鉴<small>数据、图源与致谢</small></span></button>
          <button class="tool-btn tool-btn--danger" type="button" data-action="reset">${ICON.trash}<span>清空记录<small>重新开始这个寒假</small></span></button>
        </div>
        ${isStandalone ? '' : `<div class="install-tip">${ICON.install}<div><b>放到手机桌面，像小程序一样用</b>在浏览器菜单里选「添加到主屏幕」；部分浏览器叫「安装应用」或「添加到桌面」。之后断网也能翻图鉴。</div></div>`}
      </section>
      <footer class="app-foot">
        <p>把日子过成一张张餐巾纸，也是一种本事。</p>
        <p class="app-foot__tiny">湄潭 · 廿四味 ｜ 2026—2027 寒假限定 ｜ 个人打卡使用</p>
      </footer>`;
  }

  /* ================================================================== SHARE / COPY / EXPORT / IMPORT / RESET */
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed'; ta.style.left = '-9999px'; ta.style.top = '0';
      ta.setAttribute('readonly', '');
      document.body.appendChild(ta);
      ta.select(); ta.setSelectionRange(0, ta.value.length);
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (_) { return false; }
  }

  function itemShareText(it) {
    const c = store.checkins[it.id];
    const parts = [`【湄潭·廿四味】NO.${pad2(it.no)} ${it.name}`, it.vendor, it.address];
    if (it.hours) parts.push(`时间：${it.hours}`);
    if (c) parts.push(`我的打卡：${fmtFull(c.date)} · ${c.rating} 星`);
    parts.push(`进度 ${doneCount()}/${ITEMS.length}｜回湄潭吃什么·寒假打卡图鉴`);
    return parts.filter(Boolean).join('\n');
  }

  async function shareItem(id) {
    const it = itemById(id || state.detailId);
    if (!it) return;
    const text = itemShareText(it);
    try {
      if (navigator.share) {
        await navigator.share({ title: `${it.name} · 湄潭廿四味`, text });
        return;
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
    const ok = await copyText(text);
    showToast(ok ? '这一口的文案已复制，去发给饭搭子吧' : '复制失败了，手动截个图吧', ok ? 'success' : 'warn');
  }

  function exportData() {
    const payload = {
      app: 'meitan-food-passport',
      version: 1,
      exportedAt: new Date().toISOString(),
      done: doneCount(),
      total: ITEMS.length,
      checkins: store.checkins
    };
    try {
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `meitan-food-passport-backup-${todayStr()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      showToast(doneCount() ? `已导出 ${doneCount()} 条打卡备份` : '已导出空白备份');
    } catch (err) {
      showToast('导出失败，请换个浏览器试试', 'warn');
    }
  }

  function triggerImport() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json,.json';
    input.style.position = 'fixed'; input.style.left = '-9999px';
    document.body.appendChild(input);
    input.addEventListener('change', () => {
      const file = input.files && input.files[0];
      if (!file) { input.remove(); return; }
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ''));
          const raw = parsed && parsed.checkins && typeof parsed.checkins === 'object' ? parsed.checkins : null;
          if (!raw) throw new Error('格式不对');
          const clean = {};
          let skipped = 0;
          Object.keys(raw).forEach(id => {
            if (!itemById(id)) { skipped++; return; }
            const c = sanitizeCheckin(raw[id]);
            if (c) clean[id] = c; else skipped++;
          });
          const count = Object.keys(clean).length;
          if (!count && skipped) throw new Error('没有可导入的记录');
          if (doneCount() > 0 && !window.confirm(`导入后会覆盖当前的 ${doneCount()} 条打卡记录，确定继续吗？`)) { input.remove(); return; }
          store = { version: 1, checkins: clean };
          if (!persist()) { showToast('写入本地存储失败，导入未保存', 'warn'); input.remove(); return; }
          refreshAllAfterChange({});
          showToast(`已恢复 ${count} 条打卡记录${skipped ? `，跳过 ${skipped} 条无法识别的项目` : ''}`);
        } catch (err) {
          showToast('导入失败：文件不是有效的图鉴备份', 'warn');
        }
        input.remove();
      };
      reader.onerror = () => { showToast('读取文件失败，请再试一次', 'warn'); input.remove(); };
      reader.readAsText(file);
    });
    input.click();
  }

  function resetData() {
    if (!doneCount()) { showToast('现在本来就是空白的，放心去吃吧', 'info'); return; }
    if (!window.confirm(`确定清空全部 ${doneCount()} 条打卡记录吗？手记和照片会一起删除，且无法恢复。`)) return;
    store = defaultStore();
    persist();
    refreshAllAfterChange({});
    showToast('已清空，这个寒假重新开始', 'info');
  }

  /* ================================================================== INFO SHEET */
  function openInfo() {
    const body = $('#infoBody');
    if (body) {
      body.innerHTML = `
        <div class="about-block">
          <h3>这份图鉴是什么</h3>
          <p>这是一份给自己用的寒假吃饭清单：把想吃的 24 味做成图鉴，每吃到一个就盖一枚章。有店面的 14 味和路边摊 10 味分开标注，地图、门头、营业时间和点单小抄都尽量备齐，省得回家以后临时想不起来吃什么。</p>
          <p>它不接外卖、不带广告、不排名，只负责记录一个寒假里被认真对待的胃口。</p>
        </div>
        <div class="about-block">
          <h3>关于地址与图片</h3>
          <p>店铺地址、营业时间和电话整理自大众点评、360/百度地图、携程·永安旅游镜像、工商公开摘要及「微美湄潭」等公开信息（2026 年 12 月整理）。每个打卡点的详情页都标了位置可信度：<b>地址已核实</b>（有门牌或门店页）、<b>片区参考</b>（只查到大致街区）、<b>位置待核实</b>（公开平台查不到，暂放“待解锁”清单）。小摊位置与出摊时间以现场为准，不做虚假精确。</p>
          <p><b>真实照片</b>：部分菜品图来自「微美湄潭」《遵义：骑行湄潭 乐享美食》及大众点评/百度图片中的食客实拍；瓦罐鸭脚板（冯家院子店）有门头实拍，老邹蹄花糯米饭有档口实拍；方圆荟、盛世名城、茗城外滩、小南街、茶乡广场等有街区实拍。<br><b>示意图</b>：没有找到可靠实拍的门店，用手绘门头代替；没有本店实拍的菜品，用同类菜品/街区实景图并标了“同类示意图/街区实景”。这些都不是本店当天的实拍，请以现场为准。</p>
        </div>
        <div class="about-block">
          <h3>怎么用最顺手</h3>
          <ul>
            <li>吃到了就点开对应卡片，点「到此一吃 · 盖个章」，打星、写一句手记，还能配一张现场图。</li>
            <li>打卡记录、手记和照片只保存在当前浏览器的本地存储里，不会上传到任何服务器。换设备或清浏览器数据前，记得在「手记 → 导出备份」存一份 JSON。</li>
            <li>想像小程序一样全屏用？在浏览器菜单里选「添加到主屏幕 / 安装应用」即可。</li>
          </ul>
        </div>
        <div class="about-block">
          <h3>图片来源与资料致谢</h3>
          <p class="about-sources">菜品图与实拍：微美湄潭《遵义：骑行湄潭 乐享美食》（腾讯新闻转载）、大众点评食客实拍（百度图片公开索引）、百度地图、抖音/小红书公开视频与笔记封面、360 地图、百度图片。店铺资料：大众点评、携程/永安旅游、360/百度/高德地图、工商公开摘要、贵州省人民政府网《畅游贵州｜湄潭除了有好茶还有美食！》。特别感谢本地公开信息里关于“老吊桥夜市搬迁至香江半岛”、琪琪辣卤出摊排期、蒙家肠旺面两家门店等线索。</p>
          <div class="tag-cloud">
            <span>微美湄潭</span><span>大众点评</span><span>百度地图</span><span>360 地图</span><span>携程 · 永安旅游</span><span>工商公开摘要</span><span>百度图片</span><span>抖音公开线索</span>
          </div>
          <p style="margin-top:8px">图片版权归原作者与平台所有，本图鉴仅作个人非商业打卡记录使用。若你是权利人并希望撤下某张图片，直接删除对应文件即可，或换成自己的实拍。</p>
        </div>
        <div class="about-block">
          <h3>温馨提醒</h3>
          <p>小城的小店和小摊变化很快：可能搬家、歇业、过年休息，也可能换招牌。出发前给店家打个电话、看一眼地图营业状态，扑空也别扫兴，拐进旁边巷子常常还有惊喜。吃辣量力而行，折耳根不习惯就提前说“不要放”。</p>
        </div>
        <div class="about-block">
          <h3>版本</h3>
          <p class="about-sources">湄潭 · 廿四味 ｜ 2026—2027 寒假限定 ｜ 单文件本地网页（可离线，可添加到主屏幕）<br>资料整理日期：2026 年 12 月 25 日</p>
        </div>`;
    }
    openLayer('infoLayer');
    state.infoReturnFocus = document.activeElement;
  }

  /* ================================================================== POSTER */
  function roundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function wrapCanvasText(ctx, text, maxWidth, maxLines = 1) {
    const chars = Array.from(String(text || ''));
    const lines = [];
    let cur = '';
    for (const ch of chars) {
      if (ch === '\n') { lines.push(cur); cur = ''; if (lines.length >= maxLines) break; continue; }
      const test = cur + ch;
      if (ctx.measureText(test).width > maxWidth && cur) {
        lines.push(cur); cur = ch;
        if (lines.length >= maxLines) break;
      } else cur = test;
    }
    if (lines.length < maxLines && cur) lines.push(cur);
    if (lines.length === maxLines && chars.length && lines.join('').length < chars.length) {
      let last = lines[maxLines - 1];
      while (last.length && ctx.measureText(last + '…').width > maxWidth) last = last.slice(0, -1);
      lines[maxLines - 1] = last + '…';
    }
    return lines;
  }

  function generatePoster() {
    if (!$('#completeModal').hidden) closeLayer('completeModal');
    const canvas = $('#posterCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 1080, H = 1440;
    const done = doneCount();
    const avg = avgRating();
    const SERIF = '"Songti SC","STSong","Noto Serif SC","SimSun",serif';
    const KAI = '"Kaiti SC","STKaiti","KaiTi","FangSong",serif';
    const SANS = '"PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif';
    const NUM = 'Georgia,"Times New Roman",serif';

    // paper base
    ctx.fillStyle = '#f4eddf';
    ctx.fillRect(0, 0, W, H);
    // subtle paper dots
    ctx.fillStyle = 'rgba(28,40,34,.045)';
    for (let y = 20; y < H; y += 28) for (let x = 20 + ((y / 28) % 2) * 14; x < W; x += 28) { ctx.beginPath(); ctx.arc(x, y, 1.6, 0, Math.PI * 2); ctx.fill(); }

    // top hero band
    const bandH = 352;
    const g = ctx.createLinearGradient(0, 0, W, bandH);
    g.addColorStop(0, '#285a45'); g.addColorStop(0.6, '#183c2e'); g.addColorStop(1, '#102a20');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, bandH);
    // warm glow
    const glow = ctx.createRadialGradient(920, 20, 10, 920, 20, 380);
    glow.addColorStop(0, 'rgba(227,162,60,.35)'); glow.addColorStop(1, 'rgba(227,162,60,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, bandH);
    // gold frame line
    ctx.strokeStyle = 'rgba(242,220,171,.42)'; ctx.lineWidth = 2; ctx.strokeRect(28, 28, W - 56, bandH - 56);
    ctx.strokeStyle = 'rgba(242,220,171,.22)'; ctx.setLineDash([5, 8]); ctx.strokeRect(40, 40, W - 80, bandH - 80); ctx.setLineDash([]);
    // emblem
    ctx.save(); ctx.translate(92, 110);
    ctx.strokeStyle = 'rgba(242,220,171,.85)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, 0, 40, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([3, 5]); ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#f1c56d'; ctx.font = `900 40px ${SERIF}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('湄', 0, 4);
    ctx.restore();
    // kicker
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = 'rgba(242,220,171,.72)'; ctx.font = `700 19px ${NUM}`;
    ctx.fillText('MEITAN FOOD PASSPORT  ·  2026—2027', 156, 104);
    ctx.fillStyle = '#f1c56d'; ctx.font = `700 25px ${KAI}`;
    ctx.fillText('贵州 · 湄潭 ｜ 寒假吃货护照', 156, 140);
    // title
    ctx.fillStyle = '#fbf1db'; ctx.font = `900 78px ${SERIF}`;
    ctx.fillText('回湄潭，吃遍廿四味', 72, 252);
    ctx.fillStyle = 'rgba(251,241,219,.8)'; ctx.font = `400 25px ${SANS}`;
    ctx.fillText('从老街的清晨，到河边的夜宵。把想念的味道，一样一样盖个章。', 74, 300);
    // progress on right
    ctx.textAlign = 'right';
    const suffix = ' / 24';
    ctx.font = `400 30px ${NUM}`;
    const suffixW = ctx.measureText(suffix).width;
    ctx.fillStyle = 'rgba(244,233,207,.65)';
    ctx.fillText(suffix, 1008, 226);
    ctx.fillStyle = '#f1c56d'; ctx.font = `700 72px ${NUM}`;
    ctx.fillText(String(done), 1008 - suffixW, 226);
    ctx.fillStyle = 'rgba(244,233,207,.8)'; ctx.font = `600 21px ${SANS}`;
    ctx.fillText('已盖章 STAMPS', 1008, 262);
    // progress bar
    roundRect(ctx, 800, 286, 208, 10, 5); ctx.fillStyle = 'rgba(251,245,232,.2)'; ctx.fill();
    if (done > 0) { roundRect(ctx, 800, 286, Math.max(10, 208 * done / 24), 10, 5); ctx.fillStyle = '#f1c56d'; ctx.fill(); }

    // section title
    ctx.textAlign = 'left';
    ctx.fillStyle = '#c5432f'; ctx.font = `700 19px ${NUM}`;
    ctx.fillText('STAMPS COLLECTED', 72, 414);
    ctx.fillStyle = '#1c2822'; ctx.font = `900 34px ${KAI}`;
    ctx.fillText('我的二十四枚风味印章', 72, 458);
    ctx.textAlign = 'right'; ctx.fillStyle = '#8b9288'; ctx.font = `400 20px ${SANS}`;
    ctx.fillText(done === 24 ? '廿四味全制霸！' : `还差 ${24 - done} 味就集满`, 1008, 456);

    // stamps grid 6 x 4
    const cols = 6, cellW = 156, cellH = 146, gx = 72 + (936 - cols * cellW) / 2, gy = 500;
    ITEMS.forEach((it, idx) => {
      const col = idx % cols, row = Math.floor(idx / cols);
      const cx = gx + col * cellW + cellW / 2;
      const cy = gy + row * cellH + 62;
      const c = store.checkins[it.id];
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((STAMP_ROTS[idx % STAMP_ROTS.length] * Math.PI) / 180 * 0.6);
      if (c) {
        ctx.beginPath(); ctx.arc(0, 0, 48, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,250,240,.55)'; ctx.fill();
        ctx.strokeStyle = '#c5432f'; ctx.lineWidth = 5; ctx.stroke();
        ctx.beginPath(); ctx.arc(0, 0, 39, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(197,67,47,.55)'; ctx.lineWidth = 1.8; ctx.stroke();
        ctx.fillStyle = '#c5432f'; ctx.font = `900 46px ${SERIF}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(it.seal, 0, 2);
        ctx.fillStyle = 'rgba(197,67,47,.8)'; ctx.font = `700 9px ${NUM}`; ctx.textBaseline = 'alphabetic';
        ctx.fillText('MEITAN · 24', 0, 30);
      } else {
        ctx.beginPath(); ctx.arc(0, 0, 46, 0, Math.PI * 2); ctx.setLineDash([5, 6]); ctx.strokeStyle = 'rgba(28,40,34,.24)'; ctx.lineWidth = 2.5; ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(28,40,34,.34)'; ctx.font = `700 24px ${NUM}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(pad2(it.no), 0, 1);
        ctx.fillStyle = 'rgba(28,40,34,.36)'; ctx.font = `600 16px ${KAI}`; ctx.textBaseline = 'alphabetic';
        ctx.fillText('待吃', 0, 27);
      }
      ctx.restore();
      // label
      ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = c ? '#1c2822' : 'rgba(28,40,34,.5)';
      const labelSize = it.name.length >= 10 ? 13 : (it.name.length >= 8 ? 15 : (it.name.length >= 7 ? 17 : 20));
      ctx.font = `${c ? '700' : '500'} ${labelSize}px ${KAI}`;
      ctx.fillText(it.name, cx, cy + 82);
    });

    // divider
    const divY = 1112;
    ctx.strokeStyle = 'rgba(28,40,34,.18)'; ctx.lineWidth = 2; ctx.setLineDash([6, 8]);
    ctx.beginPath(); ctx.moveTo(72, divY); ctx.lineTo(1008, divY); ctx.stroke(); ctx.setLineDash([]);

    // stats line
    const totalShop = ITEMS.filter(i => i.category === 'shop').length;
    const totalStall = ITEMS.filter(i => i.category === 'stall').length;
    const doneShop = ITEMS.filter(i => i.category === 'shop' && isDone(i.id)).length;
    const doneStall = ITEMS.filter(i => i.category === 'stall' && isDone(i.id)).length;
    ctx.textAlign = 'left'; ctx.fillStyle = '#1c2822'; ctx.font = `900 28px ${KAI}`;
    ctx.fillText('这个寒假的战绩', 72, divY + 48);
    ctx.fillStyle = '#536057'; ctx.font = `400 23px ${SANS}`;
    ctx.fillText(`有店面 ${doneShop}/${totalShop}   ·   路边摊 ${doneStall}/${totalStall}   ·   平均 ${avg === null ? '—' : avg.toFixed(1)} 分`, 72, divY + 88);

    // highlight notes (up to 2)
    const notes = doneItems().filter(it => (store.checkins[it.id].note || '').trim()).sort((a, b) => String(store.checkins[b.id].updatedAt).localeCompare(String(store.checkins[a.id].updatedAt))).slice(0, 2);
    let ny = divY + 140;
    if (notes.length) {
      notes.forEach(it => {
        const c = store.checkins[it.id];
        ctx.fillStyle = '#c5432f'; ctx.font = `900 23px ${KAI}`;
        ctx.fillText(`“`, 68, ny - 4);
        const prefix = `${it.name}（${c.rating}★）：`;
        ctx.fillStyle = '#1f3d31'; ctx.font = `700 22px ${KAI}`;
        const preW = ctx.measureText(prefix).width;
        ctx.fillText(prefix, 96, ny);
        ctx.fillStyle = '#536057'; ctx.font = `400 21px ${SANS}`;
        const lines = wrapCanvasText(ctx, c.note.replace(/\s+/g, ' '), 900 - preW, 1);
        ctx.fillText(lines[0] || '', 96 + preW, ny);
        ny += 40;
      });
    } else {
      ctx.fillStyle = '#8b9288'; ctx.font = `400 22px ${KAI}`;
      ctx.fillText(done === 0 ? '护照刚启封，第一口还没盖章。' : '还没写手记，先去图鉴里补一句吧。', 72, ny);
    }

    // footer
    ctx.strokeStyle = 'rgba(28,40,34,.2)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(72, 1352); ctx.lineTo(1008, 1352); ctx.stroke();
    ctx.fillStyle = 'rgba(28,40,34,.55)'; ctx.font = `400 19px ${SANS}`;
    ctx.fillText('湄潭 · 廿四味 ｜ 寒假回家吃饭图鉴 ｜ 个人打卡纪念', 72, 1394);
    ctx.textAlign = 'right'; ctx.fillStyle = '#c5432f'; ctx.font = `700 20px ${KAI}`;
    ctx.fillText(`生成于 ${fmtCn(todayStr())}`, 1008, 1394);

    // export
    try {
      const a = document.createElement('a');
      a.download = `湄潭寒假食单-${todayStr()}.png`;
      a.href = canvas.toDataURL('image/png');
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast(done === 0 ? '空白食单已生成，先盖几枚章更好看' : '寒假食单海报已生成，正在保存');
    } catch (err) {
      showToast('海报生成失败了，请换个浏览器试试', 'warn');
    }
  }

  /* ================================================================== CONFETTI & TOAST */
  let toastTimer = null;
  function showToast(msg, type = 'success') {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.className = `toast is-show${type === 'warn' ? ' toast--warn' : (type === 'info' ? ' toast--info' : '')}`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.classList.remove('is-show'); }, 2600);
  }

  function celebrate(n = 16, big = false) {
    if (reducedMotion()) return;
    const layer = $('#confettiLayer');
    if (!layer) return;
    const colors = ['#c5432f', '#e3a23c', '#214a3a', '#f1c56d', '#f4eddf', '#6f8f6f'];
    const seals = ['香', '吃', '赞', '饱', '辣', '甜', '鲜'];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < n; i++) {
      const el = document.createElement('span');
      const isSeal = big && i % 6 === 0;
      el.className = `confetti-piece${i % 3 === 0 ? ' confetti-piece--round' : ''}${isSeal ? ' confetti-piece--seal' : ''}`;
      const color = colors[i % colors.length];
      if (isSeal) {
        el.textContent = seals[i % seals.length];
        el.style.color = color;
        el.style.left = `${8 + Math.random() * 84}%`;
      } else {
        el.style.background = color;
        el.style.left = `${4 + Math.random() * 92}%`;
      }
      el.style.setProperty('--dx', `${(Math.random() - 0.5) * 180}px`);
      el.style.setProperty('--rot', `${(Math.random() - 0.5) * 900}deg`);
      el.style.setProperty('--dur', `${1.3 + Math.random() * 0.8}s`);
      el.style.animationDelay = `${Math.random() * 0.25}s`;
      frag.appendChild(el);
    }
    layer.appendChild(frag);
    setTimeout(() => { layer.innerHTML = ''; }, 2600);
  }

  /* ================================================================== COMPLETE */
  function openCompleteModal() {
    const body = $('#completeBody');
    if (body) {
      body.innerHTML = `
        <div class="complete-seal" aria-hidden="true">满</div>
        <p class="eyebrow">24 / 24 · ALL CLEAR</p>
        <h2 class="modal-title" id="completeTitle">廿四味，全部吃遍！</h2>
        <p>从老街的清晨到河边的夜宵，这个寒假想念的味道，一样都没落下。<br>把这张食单存下来，留给以后的自己眼馋。</p>
        <div class="complete-actions">
          <button class="btn btn--red btn--block" type="button" data-action="poster">${ICON.download} 生成我的寒假食单海报</button>
          <button class="btn btn--ghost btn--block" type="button" data-action="complete-to-passport">先看看护照</button>
        </div>`;
    }
    openLayer('completeModal');
    celebrate(44, true);
  }

  /* ================================================================== LIGHTBOX */
  function openLightbox(src, cap) {
    const box = $('#lightbox');
    const img = $('#lightboxImg');
    const p = $('#lightboxCap');
    if (!box || !img) return;
    img.src = src;
    img.alt = cap || '大图';
    if (p) p.textContent = cap || '';
    box.hidden = false;
    box.classList.add('is-open');
  }
  function closeLightbox() {
    const box = $('#lightbox');
    if (!box || box.hidden) return;
    box.hidden = true;
    box.classList.remove('is-open');
    const img = $('#lightboxImg');
    if (img) img.removeAttribute('src');
  }

  /* ================================================================== EVENTS */
  function handleAction(action, el) {
    switch (action) {
      case 'continue': {
        const todo = ITEMS.find(it => !isDone(it.id));
        if (!todo) { setTab('passport'); break; }
        openDetail(todo.id);
        break;
      }
      case 'random': openRandom(); break;
      case 'random-scope': {
        const scope = el.dataset.scope === 'all' ? 'all' : 'todo';
        if (scope === 'todo' && !ITEMS.some(it => !isDone(it.id))) break;
        state.random.scope = scope; state.random.result = null; state.random.rolling = false; stopRandomTimers(); renderRandom();
        break;
      }
      case 'random-roll': rollRandom(); break;
      case 'random-go': {
        const it = state.random.result;
        if (!it) break;
        closeLayer('randomModal');
        openDetail(it.id);
        break;
      }
      case 'close-detail': closeDetail(); break;
      case 'complete-to-passport':
        closeLayer('completeModal');
        if (state.detailId) closeLayer('detailLayer');
        setTab('passport');
        break;
      case 'share-item': shareItem(el.dataset.item || state.detailId); break;
      case 'checkin-open': openCheckin(el.dataset.item || state.detailId); break;
      case 'delete-checkin': deleteCheckin(); break;
      case 'remove-photo': if (state.checkin) { state.checkin.photo = null; state.checkin.error = ''; renderCheckinForm(); } break;
      case 'copy-address': {
        const it = itemById(el.dataset.item || state.detailId);
        if (!it) break;
        copyText(`${it.address}${it.addressSub ? '（' + it.addressSub + '）' : ''}`).then(ok => showToast(ok ? '地址已复制，去导航吧' : '复制失败了，手动长按复制吧', ok ? 'success' : 'warn'));
        break;
      }
      case 'clear-search': {
        state.filters.query = '';
        const input = $('#searchInput'); if (input) { input.value = ''; input.focus(); }
        updateSearchClear(); refreshAtlasResults();
        break;
      }
      case 'poster': generatePoster(); break;
      case 'export': exportData(); break;
      case 'import': triggerImport(); break;
      case 'reset': resetData(); break;
      case 'open-info': openInfo(); break;
      default: break;
    }
  }

  document.addEventListener('click', e => {
    const tabBtn = e.target.closest('[data-tab]');
    if (tabBtn) {
      if (anyLayerOpen()) closeAllLayers();
      setTab(tabBtn.dataset.tab);
      return;
    }
    const closeEl = e.target.closest('[data-close]');
    if (closeEl) { closeByKey(closeEl.dataset.close); return; }
    const catEl = e.target.closest('[data-filter-cat]');
    if (catEl) {
      state.filters.category = catEl.dataset.filterCat;
      refreshAtlasFilters(); refreshAtlasResults();
      return;
    }
    const cuisineEl = e.target.closest('[data-filter-cuisine]');
    if (cuisineEl) {
      state.filters.cuisine = cuisineEl.dataset.filterCuisine;
      refreshAtlasFilters(); refreshAtlasResults();
      return;
    }
    const starEl = e.target.closest('[data-star]');
    if (starEl && state.checkin) {
      state.checkin.rating = clamp(Number(starEl.dataset.star) || 5, 1, 5);
      state.checkin.error = '';
      renderCheckinForm();
      return;
    }
    const tagEl = e.target.closest('[data-tag]');
    if (tagEl && state.checkin) {
      const t = tagEl.dataset.tag;
      const arr = state.checkin.tags;
      const i = arr.indexOf(t);
      if (i >= 0) arr.splice(i, 1); else if (arr.length < 6) arr.push(t);
      renderCheckinForm();
      return;
    }
    const actionEl = e.target.closest('[data-action]');
    if (actionEl) { handleAction(actionEl.dataset.action, actionEl, e); return; }
    const areaEl = e.target.closest('[data-area]');
    if (areaEl) { state.area = areaEl.dataset.area; renderMap(); return; }
    const lbEl = e.target.closest('[data-lightbox]');
    if (lbEl) { openLightbox(lbEl.dataset.lightbox, lbEl.dataset.lightboxCap || ''); return; }
    const itemEl = e.target.closest('[data-open-item]');
    if (itemEl) { openDetail(itemEl.dataset.openItem); return; }
    if (e.target.closest('.lightbox')) { closeLightbox(); return; }
  });

  document.addEventListener('input', e => {
    const t = e.target;
    if (t.id === 'searchInput') {
      state.filters.query = t.value;
      updateSearchClear();
      if (state.tab === 'atlas') refreshAtlasResults();
    } else if (t.id === 'checkinNote' && state.checkin) {
      state.checkin.note = t.value;
      const counter = $('#noteCount'); if (counter) counter.textContent = String(t.value.length);
    } else if (t.id === 'checkinDate' && state.checkin) {
      state.checkin.date = t.value;
    }
  });

  document.addEventListener('change', e => {
    if (e.target.id === 'checkinPhoto') {
      const file = e.target.files && e.target.files[0];
      handlePhotoPick(file);
    }
  });

  document.addEventListener('submit', e => {
    if (e.target.id === 'checkinForm') { e.preventDefault(); submitCheckin(); }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (!$('#lightbox').hidden) { closeLightbox(); return; }
      const order = ['completeModal', 'infoLayer', 'randomModal', 'checkinModal', 'detailLayer'];
      for (const id of order) {
        const el = document.getElementById(id);
        if (el && !el.hidden) { closeLayer(id); return; }
      }
    }
  });

  $('#lightbox')?.addEventListener('click', e => {
    if (e.target.id === 'lightbox' || e.target.id === 'lightboxImg' || e.target.classList.contains('lightbox__close')) closeLightbox();
  });

  /* ================================================================== BOOT */
  function boot() {
    // Render initial view
    renderAtlas();
    updateTop();
    // Bind search clear via delegation action already; initialize static handlers
    const clearBtn = $('#searchClear');
    if (clearBtn) clearBtn.addEventListener('click', () => { state.filters.query = ''; const input = $('#searchInput'); if (input) { input.value = ''; input.focus(); } updateSearchClear(); refreshAtlasResults(); });
    const resetBtn = $('#resetFilters');
    if (resetBtn) resetBtn.addEventListener('click', resetFilters);

    // Service worker (skip when ?dev in URL or file://)
    if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !location.search.includes('dev') && !location.search.includes('sw=off')) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(err => console.warn('Service worker 注册失败', err));
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
