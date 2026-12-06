/* MRKOON evolution video — deterministic timeline (v2: visual walls + evolution thread).
   Everything on screen is a pure function of t (ms) via window.seek(t).
   No CSS transitions, no rAF. */
(function () {
  'use strict';
  const N = window.NUMBERS;
  const Y = N.years, C = N.cumulative, E = N.engineering, P = N.public;
  const IMG = 'assets/img/';

  // ---------- math helpers ----------
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const easeIn = t => t * t * t;
  const easeInOut = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeOutExpo = t => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
  const prog = (t, s, d, e = easeOut) => e(clamp((t - s) / d));

  // ---------- number formatting ----------
  function split(n) {
    if (n >= 1e6) { const v = n / 1e6; return { v, d: (v < 10 && Math.abs(v - Math.round(v)) > 1e-9) ? 1 : 0, suf: 'M' }; }
    if (n >= 1e3) { const v = n / 1e3; return { v, d: (v < 10 && Math.abs(v - Math.round(v)) > 1e-9) ? 1 : 0, suf: 'K' }; }
    return { v: n, d: 0, suf: '' };
  }
  function fmt(v, d) { return d > 0 ? v.toFixed(d) : Math.round(v).toLocaleString('en-US'); }
  const EGP_FLOOR = y => Math.floor(Y[y].sales_egypt_egp.exact / 1e6) * 1e6; // "+126M" / "+154M" (floor of exact, matches numbers.json labels)

  // ---------- DOM helpers ----------
  function h(cls, html, style) {
    const el = document.createElement('div');
    if (cls) el.className = cls;
    if (html != null) el.innerHTML = html;
    if (style) Object.assign(el.style, style);
    return el;
  }
  const px = v => (typeof v === 'number' ? v + 'px' : v);
  function at(el, x, y, w, hgt) {
    el.classList.add('abs', 'el');
    el.style.left = px(x); el.style.top = px(y);
    if (w != null) el.style.width = px(w);
    if (hgt != null) el.style.height = px(hgt);
    return el;
  }
  function words(el) {
    const txt = el.innerHTML.replace(/<br\s*\/?>/gi, ' \n ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');
    el.innerHTML = '';
    const spans = [];
    txt.split(' ').filter(w => w.length).forEach((w, i, a) => {
      if (w === '\n') { el.appendChild(document.createElement('br')); return; }
      const s = document.createElement('span'); s.className = 'w el';
      s.textContent = w + (i < a.length - 1 ? ' ' : '');
      el.appendChild(s); spans.push(s);
    });
    return spans;
  }
  function logo(kind, color, w, hgt) {
    const el = h('logo-' + kind, `<img src="${IMG}logo-${kind === 'mark' ? 'icon' : 'wordmark'}-${color}.png">`);
    if (w) { el.style.width = px(w); el.style.height = px(hgt); }
    return el;
  }
  function setA(el, a, dx = 0, dy = 0, sc = 1) {
    el.style.opacity = a.toFixed(3);
    el.style.transform = `translate(${dx.toFixed(2)}px,${dy.toFixed(2)}px) scale(${sc.toFixed(4)})`;
    el.style.visibility = a <= 0.001 ? 'hidden' : 'visible';
  }

  // ---------- scene infrastructure ----------
  const CROSS = 800;
  const scenes = [];
  function Scene(id, dur, build, railYear) {
    const root = h('scene'); root.id = 'sc-' + id;
    const sc = { id, dur, root, items: [], fx: [], railYear };
    sc.item = (el, s, e, o = {}) => { sc.items.push({ el, s, e: e == null ? dur + 2000 : e, dy: o.dy == null ? 30 : o.dy, dx: o.dx || 0, din: o.din || 700, dout: o.dout || 500, sc0: o.sc0 == null ? 1 : o.sc0, ease: o.ease || easeOut, dxo: o.dxo || 0 }); return el; };
    sc.text = (el, s, e, o = {}) => {
      const ws = words(el); const st = o.stagger == null ? 70 : o.stagger;
      ws.forEach((w, i) => sc.item(w, s + i * st, e, { dy: o.dy == null ? 26 : o.dy, din: o.din || 600, dout: o.dout || 400 }));
      return el;
    };
    sc.add = (el) => { root.appendChild(el); return el; };
    sc.update = (t) => {
      for (const it of sc.items) {
        const a1 = it.ease(clamp((t - it.s) / it.din));
        const a2 = easeIn(clamp((t - (it.e - it.dout)) / it.dout));
        const a = a1 * (1 - a2);
        const dy = (1 - a1) * it.dy - a2 * it.dy * .5;
        const dx = (1 - a1) * it.dx + a2 * it.dxo;
        setA(it.el, a, dx, dy, lerp(it.sc0, 1, a1));
      }
      for (const f of sc.fx) f(t);
    };
    build(sc);
    document.getElementById('scenes').appendChild(root);
    scenes.push(sc);
    return sc;
  }

  // ---------- components ----------
  function numCard(spec, cls = '') {
    const el = h('num ' + cls);
    const bar = h('bar'); if (spec.color) bar.style.background = spec.color;
    const big = h('big'); const lab = h('lab', spec.label);
    el.appendChild(bar); el.appendChild(big); el.appendChild(lab);
    if (spec.sub) el.appendChild(h('sub', spec.sub));
    const sp = spec.text ? null : split(spec.n);
    el._big = big;
    el._render = (p) => {
      if (spec.text) { big.innerHTML = spec.text + (spec.unit ? `<small>${spec.unit}</small>` : ''); return; }
      const v = sp.v * p;
      big.innerHTML = (spec.pre || '') + fmt(v, spec.d != null ? spec.d : sp.d) + (sp.suf ? sp.suf : '') + (spec.unit ? `<small>${spec.unit}</small>` : '');
    };
    el._render(1);
    return el;
  }
  // eased count-up + landing pop/glow
  function countUp(sc, el, s, dur = 1600) {
    sc.fx.push(t => {
      const p = easeOutExpo(clamp((t - s) / dur));
      el._render(p);
      const pop = 1 - clamp((t - (s + dur * 0.55)) / 500); // pop around the moment the digits settle
      const k = t > s + dur * 0.55 ? pop : 0;
      el._big.style.transform = `scale(${(1 + 0.05 * k).toFixed(4)})`;
      el._big.style.transformOrigin = '0 100%';
      el._big.style.textShadow = k > 0.01 ? `0 0 ${Math.round(46 * k)}px rgba(74,185,105,${(0.85 * k).toFixed(2)})` : 'none';
    });
  }
  function browser(src, url, w, hgt) {
    const d = h('device browser'); d.style.width = px(w); d.style.height = px(hgt);
    d.innerHTML = `<div class="bar"><i></i><i></i><i></i><span>${url}</span></div><div class="screen"><img src="${IMG + src}"></div>`;
    d._img = d.querySelector('img'); return d;
  }
  function phone(src, w = 340, hgt) {
    if (hgt == null) hgt = Math.round((w - 20) / 0.46 + 20);
    const d = h('device phone'); d.style.width = px(w); d.style.height = px(hgt);
    d.innerHTML = `<div class="notch"></div><div class="screen"><img src="${IMG + src}" style="width:100%;height:100%;object-fit:cover;object-position:top;position:absolute;left:0;top:0"></div>`;
    d._img = d.querySelector('img'); return d;
  }
  function kenBurns(sc, dev, s, e, from, to) {
    sc.fx.push(t => { const p = easeInOut(clamp((t - s) / (e - s))); dev._img.style.transform = `translateY(${lerp(from.y, to.y, p)}px) scale(${lerp(from.s, to.s, p)})`; });
  }
  // deterministic frame-sequence player inside a browser frame (website scroll recording)
  const DYN = [];
  function webScroll(prefix, count, url, w, hgt) {
    const d = h('device browser webframe'); d.style.width = px(w); d.style.height = px(hgt);
    d.innerHTML = `<div class="bar"><i></i><i></i><i></i><span>${url}</span></div><div class="screen"><img src="${prefix}${String(1).padStart(4, '0')}.jpg" decoding="sync"></div>`;
    const im = d.querySelector('img'); DYN.push(im);
    d._set = (idx) => { const i = clamp(Math.round(idx), 1, count); const src = `${prefix}${String(i).padStart(4, '0')}.jpg`; if (!im.src.endsWith(src)) im.src = src; };
    d._count = count; return d;
  }
  window.__frameReady = () => Promise.all(DYN.map(im => im.decode().catch(() => null)));
  function twoLane(sc, S0, S1, biz, tech) {
    const ey = sc.add(at(h('eyebrow', 'What changed · business and technology'), 96, 200)); sc.item(ey, S0, S1, { dy: 14 });
    [['biz', 'Business', biz, 96, 0], ['tech', 'Technology', tech, 994, 900]].forEach(([k, name, d, x, delay]) => {
      const lane = sc.add(h('lane ' + k, `<div class="lk"><i></i>${name}</div><div class="lh">${d.t}</div>${d.lines.map(l => `<div class="ll el">${l}</div>`).join('')}`));
      lane.style.left = x + 'px'; lane.classList.add('el'); sc.item(lane, S0 + 200 + delay, S1, { dy: 40, din: 800, dout: 450 });
      lane.querySelectorAll('.ll').forEach((l, i) => sc.item(l, S0 + 900 + delay + i * 650, S1, { dy: 14, din: 550, dout: 300 }));
    });
  }
  function chip(txt, cls = '') { return h('chip ' + cls, `<i></i>${txt}`); }
  function devLabel(txt) { return h('devlabel', `<i></i>${txt}`); }
  function milestone(date, title, desc) { return h('card', `<div class="date">${date}</div><div class="t">${title}</div>${desc ? `<div class="d">${desc}</div>` : ''}`); }
  function yearChip(year, theme) { return h('yearchip', `<i></i><b>${year}</b>${theme}`); }
  function corner() { const c = h('corner', 'MRKOON'); c.prepend(logo('mark', 'green', 46, 30)); return c; }
  function lowerThird(sc, text, s, e, maxW) { const el = sc.add(h('lt', text)); el.classList.add('el'); if (maxW) el.style.maxWidth = maxW + 'px'; sc.item(el, s, e, { dy: 22, din: 600, dout: 450 }); return el; }
  function bgBlur(sc, name, s, e, op = 0.22) {
    const bg = sc.add(h('bgimg', '', { backgroundImage: `url(${IMG}${name})`, opacity: 0 }));
    sc.fx.push(t => { const a = clamp((t - s) / 900) * clamp((e - t) / 600); bg.style.opacity = (op * a).toFixed(3); bg.style.transform = `scale(${(1.02 + 0.06 * clamp((t - s) / (e - s))).toFixed(4)})`; });
    return bg;
  }

  // --- icons (filled silhouettes for icon rows) ---
  const SIL = {
    person: '<svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="4.2"/><path d="M3.5 22c0-4.8 3.8-8 8.5-8s8.5 3.2 8.5 8z"/></svg>',
    building: '<svg viewBox="0 0 24 24"><path d="M3 22V9l9-5 9 5v13h-6v-5H9v5z"/></svg>',
    crate: '<svg viewBox="0 0 24 24"><path d="M2 6l10-4 10 4v12l-10 4L2 18z" /><path d="M12 10v12" fill="rgba(0,0,0,.35)"/></svg>',
    gavel: '<svg viewBox="0 0 24 24"><path d="M3 21h9v2H3z"/><path d="M8 13l3-3 7 7-3 3z"/><path d="M11 4l5-2 6 6-2 5z"/></svg>',
    car: '<svg viewBox="0 0 48 24"><path d="M6 17l2-7c.4-1.3 1.5-2 2.8-2h20.4c1.3 0 2.4.7 2.8 2l2 7h4v3h-3a3 3 0 1 1-6 0H17a3 3 0 1 1-6 0H6z"/><path d="M11 10l1.4-3h9.4V10zM24 7h7.6l2 3H24z" fill="rgba(0,0,0,.45)"/></svg>',
  };
  // icon rows: [{label, value, count, icon, color}] ; _update(p) fills icons progressively, row by row
  function iconRows(rows) {
    const el = h('irows');
    const groups = rows.map(r => {
      const row = h('irow'); row.style.color = r.color || 'var(--green)';
      row.innerHTML = `<div class="il"><b>${r.value}</b>${r.label}</div>`;
      const g = h('ig'); for (let i = 0; i < r.count; i++) g.insertAdjacentHTML('beforeend', SIL[r.icon]);
      row.appendChild(g); el.appendChild(row);
      return Array.from(g.children);
    });
    el._update = (p) => groups.forEach((icons, ri) => {
      const n = icons.length, rp = clamp((p - ri * 0.08) / (1 - ri * 0.08));
      icons.forEach((ic, i) => { const q = clamp((rp * (n + 4) - i) / 4); ic.style.opacity = (0.15 + 0.85 * q).toFixed(3); ic.style.transform = `scale(${(0.6 + 0.4 * easeOut(q)).toFixed(3)})`; });
    });
    el._update(0); return el;
  }
  // bar chart across years. years: [[label, value, text]], filled: how many years are "known" so far
  function barChart(title, sub, years, filled, maxV, opts = {}) {
    const el = h('panel', `<div class="ph">${title}</div><div class="pt">${sub}</div>`);
    const ch = h('chart'); el.appendChild(ch); ch.appendChild(h('axis'));
    const W = opts.w || 764, inner = W - 72, n = years.length, colW = 150, gap = (inner - n * colW) / (n + 1);
    const cols = years.map(([lab, v, txt], i) => {
      const c = h('bcol' + (i >= filled ? ' ghost' : (i === filled - 1 ? ' on' : ' dim')));
      c.style.left = (gap + i * (colW + gap)) + 'px';
      const hgt = Math.max(16, Math.round((v / maxV) * (opts.hgt || 470)));
      c.innerHTML = `<div class="bar" style="height:${i >= filled ? Math.round((opts.hgt || 470) * 0.35) : hgt}px"></div><div class="val" style="bottom:${(i >= filled ? Math.round((opts.hgt || 470) * 0.35) : hgt) + 16}px">${i >= filled ? '2027?' === txt ? txt : '—' : txt}</div><div class="yr">${lab}</div>`;
      ch.appendChild(c); return c;
    });
    el._update = (p) => cols.forEach((c, i) => {
      if (i >= filled) { const q = clamp((p - 0.7) / 0.3); c.style.opacity = (q * 0.7).toFixed(3); return; }
      const seg = 1 / filled, q = easeOut(clamp((p - i * seg * 0.85) / (seg * 1.3)));
      c.querySelector('.bar').style.transform = `scaleY(${q.toFixed(4)})`;
      const val = c.querySelector('.val'); val.style.opacity = clamp((q - 0.6) / 0.4).toFixed(3); val.style.transform = `translateY(${((1 - q) * 20).toFixed(1)}px)`;
      c.querySelector('.yr').style.opacity = (0.4 + 0.6 * clamp(q * 3)).toFixed(3);
    });
    el._update(0); return el;
  }
  // ring gauge: pct 0..1, from (optional, dim ring behind)
  function ring(pct, label, size = 200, from = null) {
    const r = size / 2 - 12, circ = 2 * Math.PI * r;
    const el = h('ring', `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="14"/>
      ${from != null ? `<circle class="rf" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="rgba(243,160,166,.55)" stroke-width="14" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${circ}"/>` : ''}
      <circle class="rp" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#4ab969" stroke-width="14" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${circ}"/></svg>
      <div style="position:relative;text-align:center"><div class="rv">0%</div><div class="rl">${label}</div></div>`);
    el.style.width = el.style.height = size + 'px';
    const rp = el.querySelector('.rp'), rf = el.querySelector('.rf'), rv = el.querySelector('.rv');
    el._update = (p) => { const q = easeOutExpo(p); rp.setAttribute('stroke-dashoffset', (circ * (1 - pct * q)).toFixed(1)); if (rf) rf.setAttribute('stroke-dashoffset', (circ * (1 - from * clamp(q * 1.6))).toFixed(1)); rv.textContent = Math.round(pct * 100 * q) + '%'; };
    el._update(0); return el;
  }

  // ---- WALL v2: hero number + supporting cards + visual panel + sentence + blurred bg ----
  // o: {s, e, caption, hero, cards, visual (el with _update), sentence, bg, visualTitle}
  function wall(sc, o) {
    const s = o.s, e = o.e;
    if (o.bg) bgBlur(sc, o.bg, s - 200, e + 300, 0.2);
    const cap = sc.add(at(h('eyebrow', o.caption), 96, 170)); sc.item(cap, s, e, { dy: 14 });
    const hero = sc.add(at(numCard(o.hero, 'hero'), 96, 220, 900)); sc.item(hero, s + 100, e, { dy: 40, din: 800 }); countUp(sc, hero, s + 200, 1700);
    const so = sc.add(at(h('so', o.sentence), 96, 586, 900)); sc.item(so, s + 1500, e, { dy: 18 });
    const n = o.cards.length, cw = (904 - 24 * (n - 1)) / n;
    o.cards.forEach((spec, i) => {
      const card = h('scard'); const nc = numCard(spec); card.appendChild(nc);
      const el = sc.add(at(card, 96 + i * (cw + 24), 716, cw)); sc.item(el, s + 500 + i * 220, e, { dy: 36, din: 700 }); countUp(sc, nc, s + 650 + i * 220, 1500);
    });
    if (o.visual) {
      const v = o.visual; v.classList.add('panel');
      const el = sc.add(at(v, 1060, 170, 764, 770)); sc.item(el, s + 300, e, { dy: 40, din: 800, dout: 500 });
      sc.fx.push(t => v._update(clamp((t - (s + 700)) / 2600)));
    }
  }

  // ---- chapter intro: huge year slides in (previous slides out), focus phrase, subtitle; then the "then → now" sentence card ----
  // returns the local time at which chapter content starts
  function yearIntro(sc, year, prev, theme, subtitle, chipText, lanes) {
    if (prev) { const pv = sc.add(at(h('yearbig', prev, { opacity: .5 }), 96, 300)); sc.item(pv, -1, 1100, { dy: 0, din: 1, dout: 900, dxo: -600 }); }
    const yb = sc.add(at(h('yearbig', year), 96, 300)); sc.item(yb, 500, 4600, { dy: 0, dx: 300, din: 1200, dout: 600, dxo: -120 });
    const th = sc.add(at(h('eyebrow', theme), 100, 250)); sc.item(th, 900, 4600, { dy: 20 });
    const fo = sc.add(at(h('h2', subtitle), 104, 700, 1600)); sc.text(fo, 1300, 4600, { stagger: 55 });
    const yc = sc.add(at(yearChip(year, chipText || theme), 96, 56)); sc.item(yc, 4400, null, { dy: -16 });
    sc.add(corner());
    // then → now: two-lane card (business | technology)
    twoLane(sc, 4700, 12400, lanes.biz, lanes.tech);
    return 12600;
  }

  // ======================================================================
  // SCENE 0 — cold open (12s)
  // ======================================================================
  Scene('open', 12000, sc => {
    const lg = sc.add(at(logo('word', 'green'), 560, 300, 800, 200));
    sc.item(lg, 300, 6400, { dy: 0, sc0: .92, din: 1400, dout: 600 });
    const glowRing = sc.add(at(h('', '', { borderRadius: '50%', background: 'radial-gradient(circle,rgba(74,185,105,.35),rgba(74,185,105,0) 65%)' }), 560, 100, 800, 800));
    sc.item(glowRing, 0, 6400, { dy: 0, sc0: .6, din: 1800, dout: 600 });
    const tag = sc.add(at(h('h2', 'From an idea to a scrap-management platform', { textAlign: 'center' }), 260, 560, 1400));
    sc.text(tag, 2600, 6400, { stagger: 80 });
    const sub = sc.add(at(h('eyebrow dim', 'The evolution · 2024 → 2027', { textAlign: 'center', letterSpacing: '.3em' }), 460, 680, 1000));
    sc.item(sub, 3800, 6400, { dy: 14 });
    const years = [['2024', 'Launch & validate'], ['2025', 'Auctions & buyers'], ['2026', 'The app & sellers'], ['2027', 'Scrap ERP']];
    const xs = [360, 760, 1160, 1560], y = 470;
    const line = sc.add(at(h('tline'), xs[0], y + 9, 1200, 2));
    sc.fx.push(t => { const p = prog(t, 7000, 2800, easeInOut); line.style.transform = `scaleX(${p})`; line.style.opacity = t > 11300 ? clamp(1 - (t - 11300) / 500) : 1; });
    years.forEach(([yr, s], i) => {
      const el = sc.add(at(h('tyear' + (i === 3 ? ' future' : ''), `<div class="y">${yr}</div><div class="dot"></div><div class="s">${s}</div>`), xs[i], y - 90));
      sc.item(el, 6800 + i * 850, 11500, { dy: 24, din: 700, dout: 400 });
    });
    const head = sc.add(at(h('eyebrow', 'Four years, one platform', { textAlign: 'center' }), 460, 300, 1000));
    sc.item(head, 6600, 11500, { dy: 14 });
  }, null);

  // ======================================================================
  // SCENE 1 — the problem (19s)
  // ======================================================================
  Scene('problem', 19000, sc => {
    const bg = sc.add(h('bgimg', '', { backgroundImage: `url(${IMG}cat-lot-scrap.jpg)` }));
    sc.fx.push(t => { const p = clamp(t / 19000); bg.style.transform = `scale(${lerp(1.0, 1.12, p)})`; bg.style.opacity = (0.16 * clamp(t / 1000) * clamp((19000 - t) / 700)).toFixed(3); });
    sc.add(corner());
    const ey = sc.add(at(h('eyebrow', 'Before MRKOON'), 96, 200)); sc.item(ey, 200, 4900);
    const big = sc.add(at(numCard({ n: 180, pre: '', unit: '+', label: 'factories and large companies visited in three years' }), 96, 290, 1200));
    sc.item(big, 500, 4900, { dy: 40, din: 900 }); countUp(sc, big, 600, 1800);
    const q = sc.add(at(h('quote', '<span class="q">“</span>It’s not my core business.<br>And it’s a big hassle.<span class="q">”</span>'), 96, 320, 1500));
    sc.item(q, 5200, 10200, { dy: 36, din: 900 });
    const qs = sc.add(at(h('p small', 'What almost every factory told us'), 96, 560)); sc.item(qs, 6000, 10200, { dy: 16 });
    const l1 = sc.add(at(h('h2', 'Factories digitized everything — except scrap.'), 96, 300, 1600)); sc.text(l1, 10500, 14800, { stagger: 60 });
    const l2 = sc.add(at(h('h1', 'Scrap is the hidden line in the P&amp;L.'), 96, 420, 1700)); sc.text(l2, 11700, 14800, { stagger: 70 });
    const l3 = sc.add(at(h('p', 'How much is there? What is it worth? Where does it go?'), 96, 640, 1600)); sc.item(l3, 12900, 14800, { dy: 20 });
    const ms = sc.add(at(milestone('February 2024 · Shark Tank Egypt', 'The public launch — a deal on air.', 'Weeks later the platform build starts: website, admin dashboard and API.'), 96, 380, 1000));
    sc.item(ms, 15100, 18800, { dy: 40, din: 900, dout: 600 });
    const lab = sc.add(at(h('eyebrow', 'The starting point'), 96, 300)); sc.item(lab, 14900, 18800);
  }, null);

  // ======================================================================
  // SCENE 2 — 2024 (40s)
  // ======================================================================
  Scene('y2024', 41000, sc => {
    const y = Y['2024'];
    const C0 = yearIntro(sc, '2024', null, 'Launch & validate', 'Launch MRKOON and prove we can operate it.', 'Launch & validate', {
      biz: { t: 'Launch, and prove we can operate it.', lines: ['A website and an admin dashboard — operated by us, for our first clients.', 'The first buyers and sellers sign up: ~3.4K buyers, ~850 sellers.', 'The first trades: ~63M EGP in year one.'] },
      tech: { t: 'Everything built from scratch in one year.', lines: ['One Laravel API, a web marketplace and an admin dashboard.', '~2.2K commits across three repos, first commit in March 2024.', 'Arabic-first UI; auction accept and close flows live by autumn.'] },
    });
    // screenshots C0 .. C0+10.8s
    const SE = C0 + 10800;
    const b1 = sc.add(at(browser('2024-website-home.jpg', 'mrkoonapp.com — 2024', 1180, 660), 96, 200));
    sc.item(b1, C0, SE, { dy: 60, din: 900, dout: 600 }); kenBurns(sc, b1, C0, SE, { s: 1.0, y: 0 }, { s: 1.08, y: -140 });
    const b2 = sc.add(at(browser('2024-admin-products.jpg', 'admin — products (2024 build)', 900, 480), 924, 380));
    sc.item(b2, C0 + 3600, SE, { dy: 80, dx: 40, din: 900, dout: 600 }); kenBurns(sc, b2, C0 + 3600, SE, { s: 1.0, y: 0 }, { s: 1.06, y: -60 });
    const c1 = sc.add(at(h('h3', 'The first website and admin dashboard,<br>built from zero — Arabic-first.'), 1340, 220, 500)); sc.item(c1, C0 + 800, C0 + 3800, { dy: 24 });
    const l1 = sc.add(at(devLabel('Website · 2024'), 120, 176)); sc.item(l1, C0 + 600, SE, { dy: 10 });
    const l2 = sc.add(at(devLabel('Admin dashboard · 2024'), 948, 356)); sc.item(l2, C0 + 4200, SE, { dy: 10 });
    lowerThird(sc, 'One Laravel API, a web marketplace and an admin dashboard — ~2.2K commits, all built from scratch in 2024.', C0 + 1200, C0 + 4600);
    lowerThird(sc, 'Sellers sent us lots on WhatsApp; we listed them, ran the auction and closed the deal ourselves.', C0 + 4900, C0 + 8000);
    lowerThird(sc, 'By December, ~3.4K buyers and ~850 sellers had registered — the market wanted this.', C0 + 8300, SE);
    // wall A
    const WA = SE + 200, WAE = WA + 7600;
    wall(sc, {
      s: WA, e: WAE, caption: 'What the system recorded in year one', bg: 'cat-copper-blur.jpg',
      hero: { n: y.buyers_registered.approx, pre: '~', label: 'buyers registered', sub: 'in the first year, Egypt' },
      cards: [{ n: y.sellers_registered.approx, pre: '~', label: 'sellers registered' }, { n: y.products_listed.approx, pre: '~', label: 'products listed' }, { n: y.auctions_done.approx, pre: '~', label: 'auctions run' }],
      sentence: 'Thousands signed up before we had sold a single lot — <b>the demand was real</b>.',
      visual: (() => { const v = iconRows([{ label: 'buyers · each ≈ 100', value: '~3.4K', count: 34, icon: 'person' }, { label: 'sellers · each ≈ 100', value: '~850', count: 9, icon: 'building', color: 'var(--egypt)' }, { label: 'products · each ≈ 50', value: '~450', count: 9, icon: 'crate', color: 'var(--mint)' }, { label: 'auctions · each ≈ 50', value: '~240', count: 5, icon: 'gavel', color: 'var(--amber)' }]); const p = h('', `<div class="ph">Year one</div><div class="pt">Who showed up in 2024</div>`); p.appendChild(v); v.style.marginTop = '24px'; p._update = v._update; return p; })(),
    });
    // wall B
    const WB = WAE + 200, WBE = WB + 6400;
    wall(sc, {
      s: WB, e: WBE, caption: 'The first trades', bg: 'cat-aluminum-blur.jpg',
      hero: { n: y.sales_egypt_egp.approx, pre: '~', unit: 'EGP', label: 'traded in Egypt', sub: '2024 · first year of sales' },
      cards: [{ n: y.tons_egypt.approx, pre: '~', unit: 't', label: 'tons of scrap moved' }, { text: String(E.per_year['2024'].platforms_live.exact), label: 'products live', sub: 'website · admin · API' }, { n: E.per_year['2024'].commits.approx, pre: '~', label: 'commits shipped' }],
      sentence: 'Our first year of trades proved the model works — <b>and that we could run it</b>.',
      visual: barChart('EGP traded in Egypt', 'The curve we are about to build', [['2024', 63, '~63M<small>EGP</small>'], ['2025', 126, '—'], ['2026', 154, '—']], 1, 160),
    });
    const ms = sc.add(at(milestone('October 2024 · Forbes Middle East', '30 Under 30 — Commerce & Finance', 'Ahmed Mamdouh and Ahmed Amir, co-founders of MRKOON.'), 96, 400, 1100));
    sc.item(ms, WBE + 200, 40700, { dy: 40, din: 900, dout: 600 });
    const lab = sc.add(at(h('eyebrow', 'Validation'), 96, 320)); sc.item(lab, WBE + 100, 40700);
  }, '2024');

  // ======================================================================
  // SCENE 3 — 2025 (44s)
  // ======================================================================
  Scene('y2025', 45000, sc => {
    const y = Y['2025'];
    const C0 = yearIntro(sc, '2025', '2024', 'Auctions & buyers', 'We rebuilt the system around the live auction and the buyer.', 'Auctions & buyers', {
      biz: { t: 'The live auction becomes the sales channel.', lines: ['Buyers get insurance deposits, pay requests and inspections.', '+126M EGP traded with 15 selling companies — ~160 auctions sold.', 'A Ventures follows on: stake raised from 20% to 28%.'] },
      tech: { t: 'A native app and a real auction engine.', lines: ['Mobile app (React Native / Expo) in both stores, September 2025.', 'Real-time bidding with anti-sniping; Fawry payments; push notifications.', 'Release tagging begins — ~580 releases, ~6.7K commits in the year.'] },
    });
    const SE = C0 + 8000;
    const b1 = sc.add(at(browser('2025-admin-auctions.jpg', 'admin — auctions · bids · insurance (2025 build)', 1180, 660), 96, 200));
    sc.item(b1, C0, SE, { dy: 60, din: 900, dout: 600 }); kenBurns(sc, b1, C0, SE, { s: 1.0, y: 0 }, { s: 1.07, y: -120 });
    const b2 = sc.add(at(browser('2025-admin-pay-requests.jpg', 'admin — pay requests', 900, 480), 924, 380));
    sc.item(b2, C0 + 3400, SE, { dy: 80, dx: 40, din: 900, dout: 600 }); kenBurns(sc, b2, C0 + 3400, SE, { s: 1.0, y: 0 }, { s: 1.05, y: -40 });
    const c1 = sc.add(at(h('h3', 'Every auction, bid, insurance deposit<br>and pay request — in one admin.'), 1340, 220, 500)); sc.item(c1, C0 + 800, C0 + 3600, { dy: 24 });
    const l1 = sc.add(at(devLabel('Auctions · 2025'), 120, 176)); sc.item(l1, C0 + 600, SE, { dy: 10 });
    const l2 = sc.add(at(devLabel('Pay requests · 2025'), 948, 356)); sc.item(l2, C0 + 4000, SE, { dy: 10 });
    lowerThird(sc, 'What used to be a phone call became a bid: buyers compete in real time, sellers get the price the market will pay.', C0 + 1000, C0 + 4200);
    lowerThird(sc, 'Real-time bidding, anti-sniping, Fawry payments, push notifications — the auction engine, shipped in 2025.', C0 + 4500, SE);
    // app beat
    const AS = SE + 200, AE = AS + 7800;
    const ph = sc.add(at(phone('app-2025-bidding.jpg', 400), 1270, 110)); sc.item(ph, AS, AE, { dy: 80, din: 1000, dout: 600, sc0: .96 });
    const phA = sc.add(at(phone('app-2025-home.jpg', 300), 950, 300)); sc.item(phA, AS + 800, AE, { dy: 80, din: 1000, dout: 600, sc0: .96 });
    const phB = sc.add(at(phone('app-2025-product.jpg', 220), 1690, 420)); sc.item(phB, AS + 1400, AE, { dy: 80, din: 1000, dout: 600, sc0: .96 });
    const ey = sc.add(at(h('eyebrow', 'The mobile app · September 2025'), 96, 260)); sc.item(ey, AS + 200, AE);
    const hh = sc.add(at(h('h2', 'The live auction room.<br>Countdown, bid ladder, one tap to bid.'), 96, 330, 800)); sc.text(hh, AS + 600, AE, { stagger: 55 });
    const ch1 = sc.add(at(chip('Live on the App Store · Sep 2025'), 96, 620)); sc.item(ch1, AS + 2400, AE, { dy: 16 });
    const ch2 = sc.add(at(chip('5K+ downloads on Google Play', 'amber'), 96, 700)); sc.item(ch2, AS + 3000, AE, { dy: 16 });
    const ch3 = sc.add(at(chip('Wallet · Fawry payments · push notifications', 'violet'), 96, 780)); sc.item(ch3, AS + 3600, AE, { dy: 16 });
    const pp = sc.add(at(h('p', 'Buyers stopped calling us — they started bidding.'), 96, 880, 900)); sc.item(pp, AS + 4600, AE, { dy: 18 });
    // wall A — trade value
    const WA = AE + 200, WAE = WA + 6800;
    const r44 = ring(0.44, 'sold', 150);
    wall(sc, {
      s: WA, e: WAE, caption: 'The year the auction started paying', bg: 'cat-stainless-blur.jpg',
      hero: { n: EGP_FLOOR('2025'), pre: '+', unit: 'EGP', label: 'traded in Egypt', sub: '2025 · 15 selling companies' },
      cards: [{ n: y.auctions_done.approx, pre: '~', label: 'auctions run' }, { n: y.auctions_sold.approx, pre: '~', label: 'auctions sold', sub: '44% of auctions run' }, { n: y.tons_egypt.approx, pre: '~', unit: 't', label: 'tons moved', sub: '≈ 2,100 cars off the road' }],
      sentence: '+126M EGP in one year — <b>the auction became a real sales channel</b>.',
      visual: barChart('EGP traded in Egypt', '2024 → 2025: the curve starts', [['2024', 63, '~63M<small>EGP</small>'], ['2025', 126, '+126M<small>EGP</small>'], ['2026', 154, '—']], 2, 160),
    });
    sc.fx.push(t => r44._update(clamp((t - (WA + 1200)) / 1800)));
    // categories beat
    const CS = WAE + 200, CE = CS + 5400;
    bgBlur(sc, 'cat-plastic-blur.jpg', CS - 200, CE + 300, 0.18);
    const cap = sc.add(at(h('eyebrow', 'Top categories by value · Egypt 2025'), 96, 200)); sc.item(cap, CS, CE, { dy: 14 });
    const cats = [['Cartoon', 93e6, '~93M EGP'], ['Metal', 16e6, '~16M EGP'], ['Plastic', 9.9e6, '~9.9M EGP']];
    const cb = sc.add(at(h('catbar'), 96, 280, 1100));
    const rows = cats.map(([n, v, l]) => { const r = h('row', `<div class="name">${n}</div><div class="track"><div class="fill"></div></div><div class="val">${l}</div>`); cb.appendChild(r); return r; });
    sc.item(cb, CS + 200, CE, { dy: 30 });
    sc.fx.push(t => rows.forEach((r, i) => { const p = easeOutExpo(clamp((t - CS - 500 - i * 250) / 1600)); r.querySelector('.fill').style.transform = `scaleX(${(p * cats[i][1] / 93e6).toFixed(4)})`; }));
    const mp = sc.add(at(phone('app-2025-latest.jpg', 300), 1540, 180)); sc.item(mp, CS + 400, CE, { dy: 60, din: 900, dout: 500, sc0: .96 });
    const mp2 = sc.add(at(phone('app-2025-notifications.jpg', 230), 1270, 420)); sc.item(mp2, CS + 900, CE, { dy: 60, din: 900, dout: 500, sc0: .96 });
    const rg = sc.add(at(r44, 96, 560)); sc.item(rg, CS + 1200, CE, { dy: 20 });
    const sub = sc.add(at(h('so', 'Cartoon led the year, metal was next — and <b>44% of the auctions we ran found a buyer</b>. In 2026 that climbs to 61%.'), 290, 560, 900)); sc.item(sub, CS + 1500, CE, { dy: 16 });
    const sub2 = sc.add(at(h('p small', '13 scrap categories · lots sold within days of listing · buyers notified on every bid.'), 96, 780, 1100)); sc.item(sub2, CS + 2600, CE, { dy: 16 });
    sc.fx.push(t => r44._update(clamp((t - (CS + 1400)) / 1800)));
    // milestones
    const MS = CE + 200;
    const m1 = sc.add(at(milestone('March 2025 · A Ventures', 'Follow-on investment — stake raised 20% → 28%', '“20x growth since our first investment.” — Sherif Ramadan, A Ventures'), 96, 360, 820));
    sc.item(m1, MS, 44700, { dy: 40, din: 900, dout: 600 });
    const m2 = sc.add(at(milestone('September 2025 · App launch', 'MRKOON on the App Store and Google Play', 'Mobile app build started February 2025 · first Saudi listings · SAR pricing added'), 1000, 360, 820));
    sc.item(m2, MS + 500, 44700, { dy: 40, din: 900, dout: 600 });
    const lab = sc.add(at(h('eyebrow', 'Milestones'), 96, 280)); sc.item(lab, MS - 100, 44700);
  }, '2025');

  // ======================================================================
  // SCENE 4 — 2026 (62s)
  // ======================================================================
  Scene('y2026', 80000, sc => {
    const y = Y['2026'];
    const C0 = yearIntro(sc, '2026', '2025', 'The app & the sellers', 'Every action moves into the app.<br>Sellers get their own dashboard.', 'The app & the sellers', {
      biz: { t: 'App-first for buyers. A portal for sellers. Saudi Arabia live.', lines: ['Buyers browse, inspect, bid and pay from their phone.', 'Sellers get their own portal with team roles, warehouses and transport.', '35 selling companies · +154M EGP · ~20K tons — and a second market.'] },
      tech: { t: 'From one app to 9 live products.', lines: ['Seller portal, audit/KPI dashboard, META WhatsApp platform, OCR document AI, PDF service, in-app calls.', 'AI pricing engine (Scrap Exchange) and AI product content.', '~11K commits, ~540 releases — on one shared API.'] },
    });
    // Saudi
    const KS = C0, KE = KS + 6600;
    const ph = sc.add(at(phone('app-2026-home.jpg', 380), 1380, 110)); sc.item(ph, KS, KE, { dy: 80, din: 1000, dout: 600, sc0: .96 });
    const ph2 = sc.add(at(phone('app-2026-home-live.jpg', 280), 1080, 330)); sc.item(ph2, KS + 900, KE, { dy: 80, din: 1000, dout: 600, sc0: .96 });
    const ey = sc.add(at(h('eyebrow', 'Early 2026 · Saudi Arabia'), 96, 260)); sc.item(ey, KS + 200, KE);
    const hh = sc.add(at(h('h2', 'Egypt → Saudi Arabia.<br>Same app, second market.'), 96, 330, 900)); sc.text(hh, KS + 500, KE, { stagger: 55 });
    const c1 = sc.add(at(chip('Live in KSA · partnered with government associations', 'saudi'), 96, 600)); sc.item(c1, KS + 2000, KE, { dy: 16 });
    const c2 = sc.add(at(chip('+2.2M SAR traded · ~120 Saudi listings', 'saudi'), 96, 680)); sc.item(c2, KS + 2600, KE, { dy: 16 });
    const c3 = sc.add(at(chip('1,500+ Saudi buyers in one year', 'saudi'), 96, 760)); sc.item(c3, KS + 3200, KE, { dy: 16 });
    const kp = sc.add(at(h('p', 'A market about four times the size of Egypt — opened with the same product.'), 96, 860, 900)); sc.item(kp, KS + 4000, KE, { dy: 16 });
    // HERO: final 30 seconds
    const HS = KE + 200, HE = HS + 7200;
    const hero = sc.add(at(phone('app-2026-live-final30.jpg', 440), 1180, 80)); sc.item(hero, HS, HE, { dy: 70, din: 1000, dout: 600, sc0: .97 });
    const pulse = sc.add(at(h('pulse'), 1180 - 14, 80 - 14, 440 + 28, Math.round((440 - 20) / 0.46 + 20) + 28));
    const he = sc.add(at(h('eyebrow', 'The moment that matters'), 96, 230)); sc.item(he, HS + 200, HE);
    const ht = sc.add(at(h('h2', 'Live auction —<br>the final 30 seconds.'), 96, 290, 900)); sc.text(ht, HS + 400, HE, { stagger: 60 });
    const cd = sc.add(at(h('countdown', `<div class="seg"><div class="v">00</div><div class="k">Hours</div></div><div class="colon">:</div><div class="seg"><div class="v">00</div><div class="k">Minutes</div></div><div class="colon">:</div><div class="seg"><div class="v hot" id="cdsec">30</div><div class="k">Seconds</div></div>`), 96, 520));
    sc.item(cd, HS + 900, HE, { dy: 24 });
    const sec = cd.querySelector('#cdsec');
    const hp = sc.add(at(h('p', 'A bid in the last 30 seconds extends the countdown by 30 — no sniping, every buyer gets a fair last word.'), 96, 760, 980)); sc.item(hp, HS + 1800, HE, { dy: 18 });
    const hc = sc.add(at(chip('Highest bid 200,000 EGP · +500 step · Add bid', 'egypt'), 96, 900)); sc.item(hc, HS + 2600, HE, { dy: 14 });
    sc.fx.push(t => {
      const tt = t - (HS + 900);
      const n = tt < 0 ? 30 : Math.max(27, 30 - Math.floor(tt / 1000));
      sec.textContent = String(n).padStart(2, '0');
      const ph1 = ((tt % 1000) + 1000) % 1000 / 1000, beat = Math.pow(1 - ph1, 2);
      sec.style.transform = `scale(${(1 + 0.08 * beat).toFixed(3)})`; sec.style.transformOrigin = '50% 100%';
      const vis = clamp((t - (HS + 900)) / 600) * clamp((HE - 400 - t) / 400);
      pulse.style.opacity = (vis * (0.25 + 0.75 * beat)).toFixed(3); pulse.style.transform = `scale(${(1 + 0.02 * (1 - beat)).toFixed(4)})`;
    });
    // app-first
    const AS = HE + 200, AE = AS + 5000;
    const pA = sc.add(at(phone('app-2026-live-12h.jpg', 340), 940, 170)); sc.item(pA, AS, AE, { dy: 80, din: 1000, dout: 600, sc0: .96 });
    const pB = sc.add(at(phone('app-2026-product.jpg', 340), 1320, 110)); sc.item(pB, AS + 500, AE, { dy: 80, din: 1000, dout: 600, sc0: .96 });
    const pC = sc.add(at(phone('app-2026-listing.jpg', 240), 1660, 360)); sc.item(pC, AS + 1000, AE, { dy: 80, din: 1000, dout: 600, sc0: .96 });
    const ae0 = sc.add(at(h('eyebrow', 'App-first'), 96, 260)); sc.item(ae0, AS + 200, AE);
    const ah = sc.add(at(h('h2', 'Browse, inspect, bid, pay —<br>every action in the app.'), 96, 320, 860)); sc.text(ah, AS + 400, AE, { stagger: 55 });
    const ac1 = sc.add(at(chip('Seller mode · AI photo tagging · AI descriptions', 'violet'), 96, 600)); sc.item(ac1, AS + 1400, AE, { dy: 16 });
    const ac2 = sc.add(at(chip('WhatsApp support built in · in-app calls', 'amber'), 96, 680)); sc.item(ac2, AS + 1900, AE, { dy: 16 });
    const ac3 = sc.add(at(chip('v3.4 live on iOS and Android'), 96, 760)); sc.item(ac3, AS + 2400, AE, { dy: 16 });
    // QA r3: the "In 2024 we did these steps…" paragraph only had 0.6 s before the lower-third and collided with it; retired (the compare scene says the same line).
    lowerThird(sc, 'Portal, OCR, WhatsApp, PDF, audit, calls — 9 products on one API.', AE - 2800, AE, 860);
    // journey 4-up
    const JS = AE + 200, JE = JS + 5600;
    const je = sc.add(at(h('eyebrow', 'The buyer journey'), 96, 150)); sc.item(je, JS + 200, JE);
    const jh = sc.add(at(h('h3', 'Upcoming → live → outbid alert → counter-bid. One auction, four taps.'), 96, 196, 1500)); sc.item(jh, JS + 400, JE, { dy: 18 });
    [['app-2026-journey-1-soon.jpg', '01 · Upcoming'], ['app-2026-journey-2-live.jpg', '02 · Live — 13:48 left'], ['app-2026-journey-3-outbid.jpg', '03 · You were outbid'], ['app-2026-journey-4-bid.jpg', '04 · Counter-bid']].forEach(([src, lab], i) => {
      const x = 162 + i * 432;
      const p = sc.add(at(phone(src, 280), x + 10, 290)); sc.item(p, JS + 600 + i * 400, JE, { dy: 70, din: 900, dout: 500, sc0: .96 });
      const l = sc.add(at(h('eyebrow dim', lab, { fontSize: '19px', letterSpacing: '.14em', textAlign: 'center', width: '300px' }), x, 910)); sc.item(l, JS + 1000 + i * 400, JE, { dy: 10 });
    });
    // Seller portal
    const PS = JE + 200, PE = PS + 9000;
    const b1 = sc.add(at(browser('2026-portal-dashboard.jpg', 'portal.mrkoonapp.com — seller dashboard', 880, 530), 96, 290));
    sc.item(b1, PS, PE, { dy: 60, din: 900, dout: 600 }); kenBurns(sc, b1, PS, PE, { s: 1.0, y: 0 }, { s: 1.08, y: -120 });
    const pe = sc.add(at(h('eyebrow', 'February 2026 · The Seller Portal'), 96, 150)); sc.item(pe, PS + 300, PE);
    const pt = sc.add(at(h('h3', 'Sellers get their own dashboard: products, bids, inspections, sales.'), 96, 196, 1500)); sc.item(pt, PS + 600, PE, { dy: 20 });
    [['2026-portal-add-product.jpg', 'Add product', PS + 3000], ['2026-portal-users-permissions.jpg', 'Team & roles', PS + 4800], ['2026-portal-warehouses.jpg', 'Warehouses', PS + 6600], ['2026-portal-transportations.jpg', 'Transport & CO₂', PS + 7800]].forEach(([src, lab, s], i) => {
      const x = 1000 + i * 40, yy = 300 + i * 70;
      const b = sc.add(at(browser(src, 'portal — ' + lab.toLowerCase(), 780, 460), x, yy));
      sc.item(b, s, PE, { dy: 70, dx: 50, din: 900, dout: 600 }); kenBurns(sc, b, s, PE, { s: 1, y: 0 }, { s: 1.04, y: -40 });
      const l = sc.add(at(devLabel(lab), x + 24, yy - 24)); sc.item(l, s + 500, PE, { dy: 10 });
    });
    lowerThird(sc, 'What we used to do for sellers over WhatsApp, they now do themselves: list, inspect, auction, ship, invoice.', PS + 1200, PS + 5200, 880);
    lowerThird(sc, 'Add a product in two minutes. Invite your team with roles. Track every truck, every weight and every ton of CO₂.', PS + 5500, PE, 880);
    // admin
    const DS = PE + 200, DE = DS + 4000;
    const b2 = sc.add(at(browser('2026-admin-dashboard.jpg', 'admin.mrkoonapp.com — 2026', 1240, 660), 584, 200));
    sc.item(b2, DS, DE, { dy: 60, din: 900, dout: 600 }); kenBurns(sc, b2, DS, DE, { s: 1, y: 0 }, { s: 1.06, y: -100 });
    const ae = sc.add(at(h('eyebrow', 'One admin, two countries'), 96, 240)); sc.item(ae, DS + 400, DE);
    const at2 = sc.add(at(h('h3', 'Live auctions, transfers, trucks, Mrkoon Plus and WhatsApp — run from one place.'), 96, 300, 440)); sc.item(at2, DS + 700, DE, { dy: 20 });
    const ch9 = sc.add(at(chip('9 products live · portal, PDF, WhatsApp, audit, OCR', 'violet'), 96, 600)); sc.item(ch9, DS + 1500, DE, { dy: 16 });
    lowerThird(sc, 'October 2026 — MRKOON graduated the GreenShift accelerator: “more than 6,500 scrap buyers, one of the largest networks in the market.”', DS + 1200, DE);
    // "Where the product stands today" — (a) new website scroll recording, (b) new admin home + (c) app screens
    const TA = DE + 200, TAE = TA + 9000;
    const web = sc.add(at(webScroll('assets/web-scroll/f', 455, 'mrkoonapp.com — December 2026', 1240, 48 + 794), 96, 150));
    sc.item(web, TA, TAE, { dy: 60, din: 900, dout: 500 });
    sc.fx.push(t => web._set(30 + (t - (TA + 300)) / 1000 * 30 * 1.25));
    const te = sc.add(at(h('eyebrow', 'Where the product stands today'), 1400, 190)); sc.item(te, TA + 200, TAE);
    const th2 = sc.add(at(h('h3', 'A new website for two audiences: companies and traders.'), 1400, 236, 430)); sc.item(th2, TA + 500, TAE, { dy: 20 });
    const tp = sc.add(at(h('p small', 'Company solutions and trader solutions, the journey of every ton, the auction in four steps, sustainability figures and news — in Arabic and English.'), 1400, 420, 430)); sc.item(tp, TA + 1600, TAE, { dy: 16 });
    const tc = sc.add(at(chip('Egypt · Saudi Arabia · 3 languages', 'saudi'), 1400, 700)); sc.item(tc, TA + 2600, TAE, { dy: 14 });
    const TB = TAE + 200, TBE = TB + 6600;
    const adm = sc.add(at(browser('2026-admin-home-new.jpg', 'admin.mrkoonapp.com — home, December 2026', 980, 620), 96, 200));
    sc.item(adm, TB, TBE, { dy: 60, din: 900, dout: 500 }); kenBurns(sc, adm, TB, TBE, { s: 1.0, y: 0 }, { s: 1.12, y: -190 });
    const al = sc.add(at(devLabel('Admin home · 2026'), 120, 176)); sc.item(al, TB + 500, TBE, { dy: 10 });
    [['app-2026-live-final30.jpg', 1120, 180], ['app-2026-home.jpg', 1390, 130], ['app-2026-product.jpg', 1650, 200]].forEach(([src, x, yy], i) => {
      const p = sc.add(at(phone(src, i === 1 ? 250 : 230), x, yy)); sc.item(p, TB + 600 + i * 400, TBE, { dy: 70, din: 900, dout: 500, sc0: .96 });
    });
    const tl = sc.add(at(h('eyebrow', 'One API, every surface'), 1120, 100)); sc.item(tl, TB + 400, TBE);
    lowerThird(sc, 'Today: one website, one app, one portal, one dashboard — all live in Egypt and Saudi Arabia.', TB + 1800, TBE);

    // wall A — sellers
    const WA = TBE + 200, WAE = WA + 5600;
    wall(sc, {
      s: WA, e: WAE, caption: 'The seller side wakes up', bg: 'cat-trucks-blur.jpg',
      hero: { n: y.sellers_registered.approx, pre: '~', label: 'sellers registered', sub: '2.3x vs 2025' },
      cards: [{ n: y.buyers_registered.approx, pre: '~', label: 'buyers registered', sub: '+84% vs 2025' }, { n: y.products_listed.approx, pre: '~', label: 'products listed', sub: '2x vs 2025 · Egypt + Saudi' }, { text: '35', label: 'selling companies', sub: '2.3x vs 2025' }],
      sentence: 'Give sellers a portal and they come: <b>2.3x more sellers, 2.3x more selling companies</b> in one year.',
      visual: (() => { const v = iconRows([{ label: 'sellers 2025 · each ≈ 10', value: '~370', count: 37, icon: 'building', color: 'rgba(255,255,255,.35)' }, { label: 'sellers 2026 · each ≈ 10', value: '~860', count: 86, icon: 'building' }]); const p = h('', `<div class="ph">Sellers registered</div><div class="pt">2025 → 2026 · 2.3x</div>`); p.appendChild(v); v.style.marginTop = '24px'; p._update = v._update; return p; })(),
    });
    // wall B — trade value + conversion
    const WB = WAE + 200, WBE = 79700;
    const r61 = ring(0.61, 'sold', 170, 0.44);
    wall(sc, {
      s: WB, e: WBE, caption: 'Bigger, and better', bg: 'cat-batteries-blur.jpg',
      hero: { n: EGP_FLOOR('2026'), pre: '+', unit: 'EGP', label: 'traded in Egypt', sub: '+22% vs 2025 · 35 selling companies' },
      cards: [{ n: y.tons_egypt.approx, pre: '~', unit: 't', label: 'tons moved', sub: '+40% vs 2025' }, { text: '61%', label: 'of auctions sold', sub: 'up from 44% in 2025' }, { n: E.per_year['2026'].commits.approx, pre: '~', label: 'commits this year', sub: '9 products live' }],
      sentence: 'More volume and better conversion: <b>61% of auctions now sell, up from 44%</b>.',
      visual: barChart('EGP traded in Egypt', '2024 → 2026: three years, one curve', [['2024', 63, '~63M<small>EGP</small>'], ['2025', 126, '+126M<small>EGP</small>'], ['2026', 154, '+154M<small>EGP</small>']], 3, 160),
    });
    const rgel = sc.add(at(r61, 1130, 300)); sc.item(rgel, WB + 1600, WBE, { dy: 20, sc0: .9 });
    sc.fx.push(t => r61._update(clamp((t - (WB + 1900)) / 1800)));
  }, '2026');

  // ======================================================================
  // SCENE 5 — how we changed (14s): 2024 / 2025 / 2026 side by side
  // ======================================================================
  Scene('compare', 14000, sc => {
    sc.add(corner());
    const ey = sc.add(at(h('eyebrow', '2024 → 2026 · How the product changed'), 96, 96)); sc.item(ey, 200, 13600);
    const hh = sc.add(at(h('h3', 'From a website we operated by hand, to an app and a portal our clients run themselves.'), 96, 138, 1700)); sc.text(hh, 400, 13600, { stagger: 30 });
    const cols = [
      ['2024', 'Validate', 'Website + admin, operated by us', '2024-website-home.jpg', ['~63M<small>EGP</small>', '~8'], 'Laravel API · web marketplace · admin', ['~2.2K', '3']],
      ['2025', 'Auctions & buyers', 'Live auction room, app in the stores', 'app-2025-bidding.jpg', ['+126M<small>EGP</small>', '15'], 'Native app · real-time bids · payments', ['~6.7K', '4']],
      ['2026', 'App & sellers', 'Everything in the app + seller portal', '2026-portal-dashboard.jpg', ['+154M<small>EGP</small>', '35'], 'Portal · META · OCR · PDF · audit · AI pricing', ['~11K', '9']],
    ];
    const metrics = ['EGP traded', 'selling companies'], tmetrics = ['commits', 'products live'];
    cols.forEach(([yr, focus, desc, img, vals, stack, tv], i) => {
      const x = 96 + i * 600;
      const col = h('col', `<div class="cy">${yr}</div><div class="cf">${focus}</div><div class="cp">${desc}</div><div class="thumb"><img src="${IMG + img}"${i === 1 ? ' style="width:62%;margin:0 auto;display:block"' : ''}></div>`);
      col.insertAdjacentHTML('beforeend', `<div class="sec" style="top:378px">Business</div>`);
      vals.forEach((v, k) => col.insertAdjacentHTML('beforeend', `<div class="mrow" style="top:${412 + k * 64}px"><div class="ml">${metrics[k]}</div><div class="mv">${v}</div></div>`));
      col.insertAdjacentHTML('beforeend', `<div class="sec tech" style="top:552px">Technology</div><div class="stack" style="top:590px">${stack}</div>`);
      tv.forEach((v, k) => col.insertAdjacentHTML('beforeend', `<div class="mrow" style="top:${622 + k * 50}px"><div class="ml">${tmetrics[k]}</div><div class="mv" style="font-size:32px">${v}</div></div>`));
      col.style.left = x + 'px'; col.style.height = '730px'; // tech rows end at ~722 inside the box; box ends at y 950, footer at 962, rail at 1018+
      const el = sc.add(col); el.classList.add('el'); sc.item(el, 1400 + i * 700, 13600, { dy: 50, din: 900, dout: 500 });
      col.querySelectorAll('.mrow').forEach((r, k) => { r.classList.add('el'); sc.item(r, 3800 + k * 600 + i * 500, 13600, { dy: 16, din: 600 }); });
      if (i < 2) { const a = sc.add(at(h('arrow', '→'), x + 548, 440)); sc.item(a, 4200 + i * 700, 13600, { dy: 0, dx: -20 }); const b = sc.add(at(h('arrow', '→', { color: 'var(--teal)' }), x + 548, 640)); sc.item(b, 4600 + i * 700, 13600, { dy: 0, dx: -20 }); }
    });
    const foot = sc.add(at(h('so', 'Same mission, three generations of the product — business and technology <b>moving the right way, together</b>.'), 96, 962, 1700)); sc.item(foot, 8200, 13600, { dy: 16 });
  }, 'all');

  // ======================================================================
  // SCENE 6 — cumulative climax (24s)
  // ======================================================================
  Scene('total', 24000, sc => {
    sc.add(corner());
    bgBlur(sc, 'cat-lot-scrap-blur.jpg', 0, 23600, 0.18);
    const P1E = 13600;
    const ey = sc.add(at(h('eyebrow', 'Three years in · 2024 – 2026'), 96, 120)); sc.item(ey, 200, 23600);
    const hh = sc.add(at(h('h2', 'What MRKOON has moved so far'), 96, 160, 1400)); sc.text(hh, 400, 23600, { stagger: 60 });
    // left: EGP chart building 2024→2026 with a cumulative counter
    const ch = barChart('EGP traded in Egypt, per year', 'Each year added to the last', [['2024', 63, '~63M<small>EGP</small>'], ['2025', 126, '+126M<small>EGP</small>'], ['2026', 154, '+154M<small>EGP</small>']], 3, 160, { w: 900, hgt: 400 });
    const chEl = sc.add(at(ch, 96, 280, 900, 660)); sc.item(chEl, 800, P1E, { dy: 40, din: 900 });
    sc.fx.push(t => ch._update(clamp((t - 1200) / 4200)));
    // right: cumulative totals
    const tot = sc.add(at(numCard({ n: C.trade_value.egypt_egp.approx, pre: '+', unit: 'EGP', label: 'traded in Egypt in three years', sub: '+ 2.2M SAR in Saudi Arabia' }, 'hero'), 1060, 270, 780)); tot._big.style.fontSize = '168px';
    sc.item(tot, 4600, P1E, { dy: 40, din: 900 }); countUp(sc, tot, 4800, 2000);
    const smalls = [
      { text: '+43K', unit: 't', label: 'tons of scrap moved', sub: '~41K Egypt · ~2.5K Saudi' },
      { n: C.buyers_registered.approx, pre: '+', label: 'buyers registered', sub: '+2.1K sellers registered' },
      { n: P.egypt_network_companies.approx, pre: '', unit: '+', label: 'companies in the network', sub: '1,500+ buyers in Saudi Arabia' },
      { n: E.cumulative.commits.approx, pre: '+', label: 'commits · 1.1K releases', sub: '3 → 4 → 9 products live' },
    ];
    smalls.forEach((sp, i) => {
      const card = h('scard'); const nc = numCard(sp); card.appendChild(nc);
      const el = sc.add(at(card, 1060 + (i % 2) * 400, 610 + Math.floor(i / 2) * 196, 376)); el.style.padding = '16px 22px'; // 196 px pitch: cards are ~184 px tall, 178 made the rows overlap
      sc.item(el, 7200 + i * 350, P1E, { dy: 30, din: 700 }); countUp(sc, nc, 7400 + i * 350, 1500);
    });
    // phase 2: CO2 → cars array
    const P2 = 13900, P2E = 23600;
    const ce = sc.add(at(h('eyebrow', 'And the part the planet notices'), 96, 240)); sc.item(ce, P2, P2E, { dy: 14 });
    const cars = sc.add(at(numCard({ n: C.co2.cars_equiv.approx, pre: '≈ ', label: 'cars off the road for a year', sub: '+25K t CO₂ saved across Egypt and Saudi Arabia' }, 'hero'), 96, 290, 820));
    sc.item(cars, P2 + 200, P2E, { dy: 40, din: 900 }); countUp(sc, cars, P2 + 400, 2200);
    const grid = h('cars'); for (let i = 0; i < 100; i++) grid.insertAdjacentHTML('beforeend', SIL.car);
    grid.style.color = 'var(--green)'; grid.style.width = '860px';
    const gEl = sc.add(at(grid, 980, 300, 860)); sc.item(gEl, P2 + 300, P2E, { dy: 30, din: 800 });
    const icons = Array.from(grid.children);
    sc.fx.push(t => { const p = clamp((t - (P2 + 500)) / 3200); icons.forEach((ic, i) => { const q = clamp((p * 112 - i) / 12); ic.style.opacity = (0.12 + 0.88 * q).toFixed(3); ic.style.transform = `scale(${(0.6 + 0.4 * easeOut(q)).toFixed(3)})`; }); });
    const gl = sc.add(at(h('p small', 'Each car ≈ 55 cars · 4.6 t CO₂ per passenger car per year (US EPA)'), 980, 760, 860)); sc.item(gl, P2 + 2600, P2E, { dy: 10 });
    const cs = sc.add(at(h('so', 'Every ton that goes back into production instead of a landfill is CO₂ that never happens — <b>and MRKOON tracks it on every transfer</b>.'), 96, 700, 820)); sc.item(cs, P2 + 2400, P2E, { dy: 16 });
  }, 'all');

  // ======================================================================
  // SCENE 7 — 2027 (32s)
  // ======================================================================
  const ICONS = {
    sellers: '<path d="M3 21V8l9-5 9 5v13"/><path d="M9 21v-6h6v6"/>',
    buyers: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M17 11a4 4 0 0 1 0 8"/>',
    auctions: '<path d="M14 13l-8.5 8.5"/><path d="M9 7l7 7"/><path d="M12 4l7 7"/><path d="M3 21h8"/>',
    inspections: '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M9 12l2 2 4-4"/>',
    logistics: '<path d="M1 8h12v9H1z"/><path d="M13 11h5l4 4v2h-9z"/><circle cx="5" cy="19" r="2"/><circle cx="18" cy="19" r="2"/>',
    payments: '<rect x="2" y="6" width="20" height="13" rx="2"/><path d="M2 10h20"/><path d="M6 15h4"/>',
    warehouses: '<path d="M3 9l9-5 9 5v11H3z"/><path d="M8 20v-6h8v6"/><path d="M12 9v3"/>',
    co2: '<path d="M12 21c-5 0-8-3-8-8 0-6 8-10 8-10s8 4 8 10c0 5-3 8-8 8z"/><path d="M12 21V9"/>',
    team: '<circle cx="12" cy="7" r="3"/><circle cx="5" cy="10" r="2"/><circle cx="19" cy="10" r="2"/><path d="M7 21a5 5 0 0 1 10 0"/><path d="M1 19a4 4 0 0 1 4-4"/><path d="M23 19a4 4 0 0 0-4-4"/>',
    analytics: '<path d="M3 21h18"/><path d="M6 17v-6"/><path d="M11 17V7"/><path d="M16 17v-9"/><path d="M21 17V4"/>',
  };
  Scene('y2027', 38000, sc => {
    sc.add(corner());
    const pv = sc.add(at(h('yearbig', '2026', { opacity: .5 }), 96, 300)); sc.item(pv, -1, 1100, { dy: 0, din: 1, dout: 900, dxo: -600 });
    const yb = sc.add(at(h('yearbig', '2027'), 96, 300)); sc.item(yb, 500, 7000, { dy: 0, dx: 300, din: 1200, dout: 600, dxo: -120 });
    const arrow = sc.add(at(h('eyebrow', 'Ambition · beyond the auction'), 100, 250)); sc.item(arrow, 900, 7000, { dy: 20 });
    const f1 = sc.add(at(h('sent', 'Everyone knows MRKOON as an auction. In 2027 it becomes the ERP for scrap:'), 104, 690, 1700)); sc.text(f1, 1300, 7000, { stagger: 32 });
    const f2 = sc.add(at(h('sent', 'one dashboard that controls <span class="accent">every ton, every truck, every invoice</span> — for every seller and buyer.'), 104, 800, 1700)); sc.text(f2, 2800, 7000, { stagger: 32 });
    const yc = sc.add(at(yearChip('2027', 'From auction to scrap-management ERP'), 96, 56)); sc.item(yc, 6800, null, { dy: -16 });
    twoLane(sc, 7200, 13600,
      { t: 'From auction to scrap-management ERP.', lines: ['Sellers and buyers run their whole scrap flow on MRKOON — from the first weight to the last invoice.', 'Everyone knows MRKOON as an auction; in 2027 the auction is one module among many.'] },
      { t: 'One platform, every module connected.', lines: ['Warehouses and weights, trucks, invoices, CO₂, analytics — one record of every lot.', 'Integrations with the systems our clients already run; AI in every step.'] });
    // module map
    const MS = 13800, ME = 31400;
    const cx = 1100, cy = 580, rx = 620, ry = 330;
    const ring0 = sc.add(at(h('ring0'), 0, 0)); ring0.className = 'ring abs el'; ring0.style.cssText = `width:${rx * 2}px;height:${ry * 2}px;margin:-${ry}px 0 0 -${rx}px;left:${cx}px;top:${cy}px;border-radius:50%;border:1px dashed rgba(255,255,255,.14);position:absolute`;
    sc.item(ring0, MS + 400, ME, { dy: 0, sc0: .85, din: 1200 });
    const hub = sc.add(h('hub', '<div class="t">One dashboard</div><div class="s">controls everything</div>')); hub.prepend(logo('mark', 'green', 90, 56));
    hub.style.left = cx + 'px'; hub.style.top = cy + 'px'; sc.item(hub, MS + 400, ME, { dy: 0, sc0: .7, din: 1100 });
    const mods = [['sellers', 'Sellers'], ['buyers', 'Buyers'], ['auctions', 'Auctions'], ['inspections', 'Inspections'], ['logistics', 'Logistics & trucks'], ['payments', 'Payments & invoices'], ['warehouses', 'Warehouses & weights'], ['co2', 'CO₂ reporting'], ['team', 'Team & roles'], ['analytics', 'Analytics']];
    const spokes = [], cards = [];
    mods.forEach(([k, label], i) => {
      const sp = sc.add(h('spoke')); sp.style.left = cx + 'px'; sp.style.top = cy + 'px'; spokes.push(sp);
      const m = sc.add(h('module', `<div class="ic"><svg viewBox="0 0 24 24">${ICONS[k]}</svg></div><div>${label}</div>`)); cards.push(m);
      sc.item(m, MS + 1600 + i * 800, ME, { dy: 0, sc0: .6, din: 700, dout: 500 });
    });
    sc.fx.push(t => {
      const rot = (t - MS) / 1000 * 0.06;
      mods.forEach((_, i) => {
        const a = -Math.PI / 2 + i * (Math.PI * 2 / mods.length) + rot;
        const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
        cards[i].style.left = x + 'px'; cards[i].style.top = y + 'px';
        const sp = spokes[i], len = Math.hypot(x - cx, y - cy) - 150, p = prog(t, MS + 1400 + i * 800, 700);
        sp.style.width = (len * p) + 'px'; sp.style.transform = `rotate(${Math.atan2(y - cy, x - cx)}rad)`; sp.style.opacity = (p * clamp((ME - t) / 500)).toFixed(3);
      });
    });
    const me = sc.add(at(h('eyebrow', 'Every module, one system'), 96, 150)); sc.item(me, MS + 600, ME);
    const mh = sc.add(at(h('h3', 'Sellers and buyers, auctions and inspections, trucks, payments, warehouses, CO₂, teams — around one dashboard.'), 96, 200, 760)); sc.item(mh, MS + 1000, MS + 7000, { dy: 20 });
    lowerThird(sc, 'In 2024 we ran the auction for our clients. In 2027, the system runs their entire scrap operation.', MS + 9000, MS + 13000, 640);
    lowerThird(sc, 'One platform, every module connected: warehouses, trucks, invoices, CO₂, analytics, integrations.', MS + 13400, ME, 640);
    // statements
    const SS = ME + 200;
    ['Every ton tracked.', 'Every action digital.', 'One dashboard controls everything.'].forEach((s, i) => { const el = sc.add(at(h('h1', s), 96, 330 + i * 130, 1700)); sc.text(el, SS + i * 1000, 37700, { stagger: 70, dout: 600 }); });
    const am = sc.add(at(h('eyebrow', 'The ambition for 2027'), 96, 250)); sc.item(am, SS - 200, 37700);
    const st2 = sc.add(at(h('p', 'For every seller and every buyer — in Egypt, Saudi Arabia and beyond. Not just an online auction: a fully digitized scrap-management ERP.'), 96, 780, 1500)); sc.item(st2, SS + 3200, 37700, { dy: 18 });
  }, '2027');

  // ======================================================================
  // SCENE 8 — outro (10s)
  // ======================================================================
  Scene('outro', 10000, sc => {
    const glow = sc.add(at(h('', '', { borderRadius: '50%', background: 'radial-gradient(circle,rgba(74,185,105,.3),rgba(74,185,105,0) 65%)' }), 560, 60, 800, 800));
    sc.item(glow, 0, 9600, { dy: 0, sc0: .7, din: 1800, dout: 900 });
    const lg = sc.add(at(logo('word', 'green'), 560, 300, 800, 200)); sc.item(lg, 700, 9600, { dy: 0, sc0: .94, din: 1200, dout: 900 });
    const tg = sc.add(at(h('h2', 'Digitizing scrap, end to end.', { textAlign: 'center' }), 260, 560, 1400)); sc.text(tg, 1600, 9600, { stagger: 80, dout: 900 });
    const url = sc.add(at(h('eyebrow', 'mrkoonapp.com', { textAlign: 'center', letterSpacing: '.3em' }), 460, 680, 1000)); sc.item(url, 3000, 9600, { dy: 14, dout: 900 });
    const sub = sc.add(at(h('p small', 'Egypt · Saudi Arabia', { textAlign: 'center' }), 460, 740, 1000)); sc.item(sub, 3600, 9600, { dy: 14, dout: 900 });
  }, null);

  // ---------- global timeline ----------
  let acc = 0;
  for (const s of scenes) { s.start = acc; s.end = acc + s.dur; acc += s.dur - CROSS; }
  const TOTAL = scenes[scenes.length - 1].end;
  window.TIMELINE = { total: TOTAL, scenes: scenes.map(s => ({ id: s.id, start: s.start, end: s.end })) };

  const glowA = document.getElementById('glowA'), glowB = document.getElementById('glowB'), fade = document.getElementById('fade');
  const rail = document.getElementById('rail'), railYears = Array.from(rail.querySelectorAll('.ry')), railLines = Array.from(rail.querySelectorAll('.rl b'));
  const YEARS = ['2024', '2025', '2026', '2027'];
  window.seek = function (t) {
    t = clamp(t, 0, TOTAL);
    const ga = t / 1000;
    glowA.style.transform = `translate(${(300 + Math.sin(ga * 0.11) * 260).toFixed(1)}px,${(-500 + Math.cos(ga * 0.09) * 180).toFixed(1)}px)`;
    glowB.style.transform = `translate(${(900 + Math.cos(ga * 0.07) * 300).toFixed(1)}px,${(200 + Math.sin(ga * 0.08) * 160).toFixed(1)}px)`;
    let active = null, railA = 0;
    scenes.forEach((s, i) => {
      if (t < s.start || t > s.end + 50) { s.root.style.display = 'none'; return; }
      s.root.style.display = 'block'; s.root.style.zIndex = 10 + i;
      const ai = i === 0 ? 1 : easeInOut(clamp((t - s.start) / CROSS));
      const ao = i === scenes.length - 1 ? 1 : 1 - easeInOut(clamp((t - (s.end - CROSS)) / CROSS));
      s.root.style.opacity = (ai * ao).toFixed(3);
      s.update(t - s.start);
      if (s.railYear) { const a = ai * ao; if (a > railA) { railA = a; active = s; } }
    });
    // year rail: active year lit, earlier years done, progress line fills within the chapter
    rail.style.opacity = railA.toFixed(3);
    if (active) {
      const ry = active.railYear, idx = ry === 'all' ? 2 : YEARS.indexOf(ry);
      railYears.forEach((el, i) => { el.className = 'ry' + (ry === 'all' ? (i <= 2 ? ' on' : '') : (i < idx ? ' done' : i === idx ? ' on' : '')); });
      const lp = clamp((t - active.start) / (active.end - active.start));
      railLines.forEach((b, i) => { b.style.transform = `scaleX(${(i < idx ? 1 : i === idx ? (ry === 'all' ? 1 : lp) : 0).toFixed(3)})`; });
    }
    fade.style.opacity = Math.max(1 - clamp(t / 900), clamp((t - (TOTAL - 1200)) / 1200)).toFixed(3);
  };

  const qs = new URLSearchParams(location.search);
  const scale = parseFloat(qs.get('scale') || '1');
  if (scale !== 1) { document.getElementById('stage').style.transform = `scale(${scale})`; document.body.style.width = (1920 * scale) + 'px'; document.body.style.height = (1080 * scale) + 'px'; }

  window.__ready = (async () => {
    await document.fonts.ready;
    await Promise.all(['400 20px Inter', '600 20px Inter', '700 20px Inter', '800 20px Inter', '900 20px Inter'].map(f => document.fonts.load(f)));
    const imgs = Array.from(document.images);
    await Promise.all(imgs.map(im => im.complete ? null : new Promise(r => { im.onload = im.onerror = r; })));
    await Promise.all(Array.from({ length: 455 }, (_, i) => '../web-scroll/f' + String(i + 1).padStart(4, '0') + '.jpg').concat(['cat-lot-scrap.jpg', 'cat-copper-blur.jpg', 'cat-aluminum-blur.jpg', 'cat-stainless-blur.jpg', 'cat-plastic-blur.jpg', 'cat-trucks-blur.jpg', 'cat-batteries-blur.jpg', 'cat-lot-scrap-blur.jpg']).map(n => new Promise(r => { const im = new Image(); im.onload = im.onerror = r; im.src = IMG + n; })));
    return true;
  })();
  window.seek(parseFloat(qs.get('t') || '0'));
})();
