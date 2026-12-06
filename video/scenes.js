/* MRKOON evolution video — revision 4, documentary cut.
   Deterministic timeline: everything on screen is a pure function of t (ms) via window.seek(t).
   No CSS transitions, no rAF. Follows brief/SCRIPT.md scene by scene. */
(function () {
  'use strict';
  const IMG = 'assets/img/';
  const CL = window.CLIPS || {};

  // ---------- math ----------
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const easeIn = t => t * t * t;
  const easeInOut = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeOutExpo = t => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
  const prog = (t, s, d, e = easeOut) => e(clamp((t - s) / d));
  const win = (t, s, e, fi = 300, fo = 300) => clamp((t - s) / fi) * clamp((e - t) / fo); // 0..1 window with fades
  // deterministic noise
  const nz = (t, k = 1) => { const x = Math.sin(t * 12.9898 * k + 78.233) * 43758.5453; return x - Math.floor(x); };
  const sn = (t, f, ph = 0) => Math.sin(t / 1000 * f * Math.PI * 2 + ph);

  // ---------- DOM ----------
  function h(cls, html, style) { const el = document.createElement('div'); if (cls) el.className = cls; if (html != null) el.innerHTML = html; if (style) Object.assign(el.style, style); return el; }
  const px = v => (typeof v === 'number' ? v + 'px' : v);
  function at(el, x, y, w, hgt) { el.classList.add('abs', 'el'); el.style.left = px(x); el.style.top = px(y); if (w != null) el.style.width = px(w); if (hgt != null) el.style.height = px(hgt); return el; }
  function setA(el, a, dx = 0, dy = 0, sc = 1) { el.style.opacity = a.toFixed(3); el.style.transform = `translate(${dx.toFixed(2)}px,${dy.toFixed(2)}px) scale(${sc.toFixed(4)})`; el.style.visibility = a <= 0.001 ? 'hidden' : 'visible'; }
  const src = n => (n.startsWith('assets/') ? n : IMG + n);
  function logo(kind, color, w, hgt) { const el = h('logo-' + kind, `<img src="${IMG}logo-${kind === 'mark' ? 'icon' : 'wordmark'}-${color}.png">`); if (w) { el.style.width = px(w); el.style.height = px(hgt); } return el; }
  function fmtN(v) { return Math.round(v).toLocaleString('en-US'); }

  // ---------- global overlays ----------
  const OV = {};
  function ovReset() { OV.flash = 0; OV.leak = 0; OV.leakX = 0; OV.leakG = 0; OV.box = 0; OV.stat = 0; OV.scan = 0; OV.tear = 0; OV.vig = 0; OV.black = 0; OV.grain = .13; }
  const mx = (k, v) => { OV[k] = Math.max(OV[k], v); };
  const DYN = [];

  // ---------- scene infrastructure ----------
  const scenes = [];
  // enter: 'cut' | 'fade' | 'over' | 'wipe'; xin: overlap (ms) with previous scene
  function Scene(id, dur, build, railYear, enter = 'cut', xin = 0) {
    const root = h('scene'); root.id = 'sc-' + id;
    const sc = { id, dur, root, items: [], fx: [], railYear, enter, xin };
    sc.item = (el, s, e, o = {}) => { sc.items.push({ el, s, e: e == null ? dur + 2000 : e, dy: o.dy == null ? 30 : o.dy, dx: o.dx || 0, din: o.din || 700, dout: o.dout || 500, sc0: o.sc0 == null ? 1 : o.sc0, ease: o.ease || easeOut, dxo: o.dxo || 0, dyo: o.dyo }); return el; };
    sc.add = (el) => { root.appendChild(el); return el; };
    sc.update = (t) => {
      for (const it of sc.items) {
        const a1 = it.ease(clamp((t - it.s) / it.din)), a2 = easeIn(clamp((t - (it.e - it.dout)) / it.dout)), a = a1 * (1 - a2);
        const dy = (1 - a1) * it.dy - a2 * (it.dyo == null ? it.dy * .5 : -it.dyo);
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
  // typewriter caption. o: x,y,w,cls,per(ms/char),align,color,size
  function cap(sc, text, s, e, o = {}) {
    const el = sc.add(at(h('cap ' + (o.cls || '')), o.x == null ? 96 : o.x, o.y == null ? 860 : o.y, o.w));
    if (o.align) el.style.textAlign = o.align; if (o.size) el.style.fontSize = px(o.size); if (o.color) el.style.color = o.color;
    const per = o.per || 26, n = text.length, cur = document.createElement('span'); cur.className = 'cur'; cur.textContent = '|';
    const tx = document.createTextNode(''); el.appendChild(tx); el.appendChild(cur);
    sc.fx.push(t => {
      const vis = t >= s && t < e; el.style.visibility = vis ? 'visible' : 'hidden'; if (!vis) return;
      const k = Math.min(n, Math.floor((t - s) / per)); tx.nodeValue = text.slice(0, k);
      cur.style.visibility = (k < n || t < s + per * n + 600) && Math.floor(t / 420) % 2 === 0 ? 'visible' : 'hidden';
      const out = clamp((e - t) / 350); el.style.opacity = out.toFixed(3); el.style.transform = `translateY(${((1 - out) * 8).toFixed(1)}px)`;
    });
    return el;
  }
  // bottom-centred subtitle: Arabic + English
  function sub(sc, ar, en, s, e) { const el = sc.add(h('sub', `<div class="ar">${ar}</div><div class="en">${en}</div>`)); el.classList.add('el'); sc.item(el, s, e, { dy: 10, din: 220, dout: 220 }); return el; }
  function credit(sc, text, s, e, x, y) { const el = sc.add(at(h('credit', text), x, y)); sc.item(el, s, e, { dy: 6, din: 400, dout: 300 }); return el; }
  // photo with cover fit; kb() drives Ken Burns on its img
  function photo(name, w, hgt, o = {}) {
    const d = h('photo'); d.style.width = px(w); d.style.height = px(hgt); if (o.radius != null) d.style.borderRadius = px(o.radius);
    d.innerHTML = `<img src="${src(name)}" style="object-position:${o.pos || '50% 50%'}">`; d._img = d.querySelector('img'); if (o.filter) d._img.style.filter = o.filter; return d;
  }
  function kb(sc, d, s, e, from, to, origin) {
    d._img.style.transformOrigin = origin || '50% 50%';
    sc.fx.push(t => { const p = easeInOut(clamp((t - s) / (e - s))); d._img.style.transform = `translate(${lerp(from.x || 0, to.x || 0, p).toFixed(1)}px,${lerp(from.y || 0, to.y || 0, p).toFixed(1)}px) scale(${lerp(from.s, to.s, p).toFixed(4)})`; });
  }
  // JPEG frame-sequence player (generalised webScroll). returns full-size container with optional blurred backdrop.
  // o: {w,h (container), fw,fh (foreground box), bg, radius, fit}
  function clip(slug, o = {}) {
    const m = CL[slug] || { frames: 1, fps: 30, w: 16, h: 9 }, pre = `assets/clips/${slug}/f`;
    const d = h('clipfr'); d.style.width = px(o.w || 1920); d.style.height = px(o.h || 1080); if (o.radius != null) d.style.borderRadius = px(o.radius);
    const first = pre + '0001.jpg';
    d.innerHTML = `${o.bg ? `<img class="cbg" src="${first}">` : ''}<img class="cfg" src="${first}" decoding="sync">`;
    const fg = d.querySelector('.cfg'), bg = d.querySelector('.cbg'); DYN.push(fg); if (bg) DYN.push(bg);
    const W = o.w || 1920, H = o.h || 1080;
    let fw = o.fw, fh = o.fh;
    if (fw == null && fh == null) { if (o.fit === 'contain') { fh = H; fw = Math.round(fh * m.w / m.h); if (fw > W) { fw = W; fh = Math.round(fw * m.h / m.w); } } else { fw = W; fh = H; } }
    else if (fw == null) fw = Math.round(fh * m.w / m.h); else if (fh == null) fh = Math.round(fw * m.h / m.w);
    Object.assign(fg.style, { width: px(fw), height: px(fh), left: px(Math.round((W - fw) / 2)), top: px(Math.round((H - fh) / 2)), borderRadius: px(o.fr == null ? (o.fit === 'contain' ? 36 : 0) : o.fr), boxShadow: o.fit === 'contain' ? '0 40px 120px rgba(0,0,0,.7)' : 'none' });
    d._fg = fg; d._n = m.frames; d._fps = m.fps;
    d._set = (ms, rate = 1) => { const i = clamp(Math.floor(ms * m.fps * rate / 1000) + 1, 1, m.frames); const s = `${pre}${String(i).padStart(4, '0')}.jpg`; if (!fg.src.endsWith(s)) { fg.src = s; if (bg) bg.src = s; } };
    return d;
  }
  function play(sc, d, s, e, o = {}) { // drives the clip: frame by local time; optional push-in and freeze
    sc.fx.push(t => { const tt = clamp(t - s, 0, (e - s)); d._set(o.hold != null ? Math.min(tt, o.hold) : tt, o.rate || 1); if (o.push) { const p = easeInOut(clamp((t - s) / (e - s))); d._fg.style.transform = `scale(${lerp(1, o.push, p).toFixed(4)})`; } });
  }
  window.__frameReady = () => Promise.all(DYN.map(im => im.decode().catch(() => null)));
  function browser(name, url, w, hgt) { const d = h('device browser'); d.style.width = px(w); d.style.height = px(hgt); d.innerHTML = `<div class="bar"><i></i><i></i><i></i><span>${url}</span></div><div class="screen"><img src="${src(name)}"></div>`; d._img = d.querySelector('img'); return d; }
  function phone(name, w = 340, hgt, sm) { if (hgt == null) hgt = Math.round((w - 20) / 0.46 + 20); const d = h('device phone' + (sm ? ' sm' : '')); d.style.width = px(w); d.style.height = px(hgt); d.innerHTML = `<div class="notch"></div><div class="screen"><img src="${src(name)}" style="width:100%;height:100%;object-fit:cover;object-position:top;position:absolute;left:0;top:0"></div>`; d._img = d.querySelector('img'); return d; }
  function pan(sc, dev, s, e, from, to) { sc.fx.push(t => { const p = easeInOut(clamp((t - s) / (e - s))); dev._img.style.transform = `translateY(${lerp(from.y, to.y, p).toFixed(1)}px) scale(${lerp(from.s, to.s, p).toFixed(4)})`; }); }
  function bgBlur(sc, name, s, e, op = 0.2) { const bg = sc.add(h('bgimg', '', { backgroundImage: `url(${src(name)})`, opacity: 0 })); sc.fx.push(t => { const a = clamp((t - s) / 900) * clamp((e - t) / 600); bg.style.opacity = (op * a).toFixed(3); bg.style.transform = `scale(${(1.02 + 0.06 * clamp((t - s) / (e - s))).toFixed(4)})`; }); return bg; }
  // hero number (count-up). spec: {n, pre, unit, raw}
  function hero(sc, spec, x, y, s, e) {
    const el = sc.add(at(h('num hero', `<div class="bar"></div><div class="big"></div>${spec.label ? `<div class="lab">${spec.label}</div>` : ''}`), x, y));
    const big = el.querySelector('.big');
    const render = p => { const v = spec.n * p; let txt; if (spec.raw) txt = fmtN(v); else if (spec.n >= 1000) { const k = v / 1000; txt = (spec.n < 10000 ? k.toFixed(1) : Math.round(k)) + 'K'; } else txt = fmtN(v); big.innerHTML = (spec.pre || '') + txt + (spec.unit ? `<small>${spec.unit}</small>` : ''); };
    render(1); sc.item(el, s, e, { dy: 40, din: 800, dout: 500 });
    sc.fx.push(t => { const p = easeOutExpo(clamp((t - s - 150) / 1700)); render(p); const k = t > s + 1100 ? 1 - clamp((t - s - 1100) / 500) : 0; big.style.transform = `scale(${(1 + 0.04 * k).toFixed(4)})`; big.style.transformOrigin = '0 100%'; big.style.textShadow = k > 0.01 ? `0 0 ${Math.round(50 * k)}px rgba(74,185,105,${(0.9 * k).toFixed(2)})` : 'none'; });
    return el;
  }
  function chips(sc, list, x, y, w, s, e, o = {}) {
    const row = sc.add(at(h('chips'), x, y, w)); const els = list.map(txt => { const c = h('chip', `<i></i>${txt}`); c.classList.add('el'); row.appendChild(c); return c; });
    els.forEach((c, i) => sc.item(c, s + i * (o.step || 180), e, { dy: 24, din: 600, dout: 400, dyo: o.dyo }));
    return els;
  }
  function sentence(sc, html, x, y, w, s, e, cls = '') { const el = sc.add(at(h('sent ' + cls, html), x, y, w)); sc.item(el, s, e, { dy: 18, din: 700, dout: 400 }); return el; }
  function stamp(sc, year, s, e, o = {}) { // year punch-in with light leak
    const yb = sc.add(at(h('yearbig' + (o.green ? ' gr' : ''), year), o.x == null ? 96 : o.x, o.y == null ? 120 : o.y));
    sc.fx.push(t => { const p = easeOutExpo(clamp((t - s) / 700)), out = clamp((e - t) / 500); const vis = t >= s && t < e; yb.style.visibility = vis ? 'visible' : 'hidden'; yb.style.opacity = (p * out).toFixed(3); yb.style.transform = `translate(${((1 - out) * -80).toFixed(1)}px,0) scale(${lerp(1.7, 1, p).toFixed(4)})`; yb.style.transformOrigin = '0 50%'; if (o.green) mx('leakG', win(t, s - 300, s + 1600, 300, 1200)); else mx('leak', win(t, s - 300, s + 1500, 250, 1100)); OV.leakX = -300; });
    if (o.line) { const l = sc.add(at(h('chline', o.line), o.x == null ? 100 : o.x, (o.y == null ? 120 : o.y) + 380, 1700)); sc.item(l, s + 350, e, { dy: 18, din: 500, dout: 300 }); }
    if (o.biz) { const l = sc.add(at(h('biz', o.biz), o.x == null ? 100 : o.x, (o.y == null ? 120 : o.y) + 470, o.w || 1500)); sc.item(l, s + 700, e, { dy: 18, din: 500, dout: 300 }); }
    if (o.tech) { const l = sc.add(at(h('tech', o.tech), o.x == null ? 100 : o.x, (o.y == null ? 120 : o.y) + 640, o.w || 1500)); sc.item(l, s + 1000, e, { dy: 18, din: 500, dout: 300 }); }
    return yb;
  }
  function pop(sc, eyebrow, title, line, s0, s1, o = {}) { // big centred stamp with pop/blur in, fade out
    const st = sc.add(at(h('stamp', `<div class="n">${eyebrow}</div><div class="t">${title}</div><div class="l">${line}</div>`), 0, o.y == null ? 320 : o.y, 1920));
    sc.fx.push(t => { const vis = t >= s0 && t < s1; st.style.visibility = vis ? 'visible' : 'hidden'; if (!vis) return; const a = easeOut(clamp((t - s0) / 320)), f = o.hold ? 1 : 1 - easeIn(clamp((t - s1 + 320) / 320)); st.style.opacity = (a * f).toFixed(3); st.style.transform = `scale(${lerp(1.18, 1, a).toFixed(4)})`; st.style.filter = `blur(${((1 - a) * 6).toFixed(1)}px)`; });
    return st;
  }
  function board(sc, title, rows, x, y, s, e, o = {}) { // cumulative scoreboard: same metrics every year, NEW ones tagged
    const wrap = sc.add(at(h('board'), x, y, o.w || 1740));
    const lab = h('blab', title); lab.classList.add('el'); wrap.appendChild(lab); sc.item(lab, s, e, { dy: 14, din: 500, dout: 300 });
    const row = h('chips'); wrap.appendChild(row);
    const els = rows.map(r => { const [txt, isNew] = Array.isArray(r) ? r : [r, false]; const c = h('chip' + (isNew ? ' new' : ''), `<i></i>${txt}${isNew ? '<em>NEW</em>' : ''}`); c.classList.add('el'); row.appendChild(c); return c; });
    els.forEach((c, i) => sc.item(c, s + 250 + i * (o.step || 140), e, { dy: 24, din: 600, dout: 400, dyo: o.dyo }));
    return els;
  }
  const letterbox = (sc, s, e, h = 96) => sc.fx.push(t => mx('box', h * win(t, s, e, 400, 400)));
  const flashAt = (sc, t0, d = 120) => sc.fx.push(t => mx('flash', t >= t0 - 40 && t < t0 + d ? clamp((t0 + d - t) / d) : 0));
  const leakAt = (sc, t0, d = 1500, x = 0, g = false) => sc.fx.push(t => { const v = win(t, t0, t0 + d, d * .25, d * .6); if (g) mx('leakG', v); else mx('leak', v); if (v > 0) OV.leakX = x; });
  const glitchAt = (sc, t0, d = 260) => sc.fx.push(t => { const v = t >= t0 && t < t0 + d ? 1 : 0; mx('stat', v * .55); mx('scan', v * .5); mx('tear', v); });
  const CARSVG = '<svg viewBox="0 0 48 24"><path d="M6 17l2-7c.4-1.3 1.5-2 2.8-2h20.4c1.3 0 2.4.7 2.8 2l2 7h4v3h-3a3 3 0 1 1-6 0H17a3 3 0 1 1-6 0H6z"/><path d="M11 10l1.4-3h9.4V10zM24 7h7.6l2 3H24z" fill="rgba(0,0,0,.45)"/></svg>';

  // portrait clip beat: full-frame blurred backdrop + rounded portrait in the middle, letterboxed
  function portraitBeat(sc, slug, s, e, o = {}) {
    const d = sc.add(at(clip(slug, { bg: true, fit: 'contain', fh: o.fh || 980 }), 0, 0)); d.classList.add('el');
    sc.item(d, s, e, { dy: 0, din: o.din == null ? 1 : o.din, dout: o.dout == null ? 1 : o.dout, dx: o.dx || 0, dxo: o.dxo || 0 });
    play(sc, d, s, e, { push: o.push || 1.05, hold: o.hold, rate: o.rate });
    return d;
  }

  // ======================================================================
  // SCENE 0 — cold open (24 s): phrases in noise → black → mark → Shark Tank
  // ======================================================================
  Scene('open', 27500, sc => {
    const dark = sc.add(at(h('', '', { background: '#070a09' }), 0, 0, 1920, 1080));
    const lot = sc.add(at(photo('cat-lot-scrap-blur.jpg', 1920, 1080), 0, 0)); lot.classList.add('el');
    sc.fx.push(t => { const a = .1 * win(t, 9000, 14000, 2500, 1); lot.style.opacity = a.toFixed(3); lot.style.visibility = a > 0 ? 'visible' : 'hidden'; lot._img.style.transform = `translate(${(sn(t, .05) * 40).toFixed(1)}px,${(sn(t, .04, 1) * 30).toFixed(1)}px) scale(1.15)`; });
    const PH = [[600, 'Scrap piles up for months', 18, 30], [1600, 'Ten million tons, sitting still', 62, 62], [2600, 'Nobody knows the real price', 40, 48], [3500, 'Same lot. Six times the price.', 70, 22], [4400, '“It’s not my core business.”', 25, 70], [5200, '“And it’s a big hassle.”', 58, 38], [6000, 'Who do you trust with the cash?', 45, 80], [6800, 'Deals happen through middlemen', 15, 50], [7600, 'Everything digitised. Except scrap.', 66, 72], [8400, 'The hidden line in the P&amp;L', 35, 25], [9200, 'Approval has to come from abroad', 72, 50], [10000, 'Paperwork, by hand', 22, 88], [10800, 'No data. No price. No buyer.', 50, 58], [11600, '180 factories. The same story.', 50, 42]];
    const els = PH.map(([tin, txt, x, y], i) => { const el = sc.add(h('ph' + (i === 13 ? ' hero' : ''), txt)); el.style.left = (x / 100 * 1920) + 'px'; el.style.top = (y / 100 * 1080) + 'px'; el.style.fontSize = (i === 13 ? 84 : 52 + (i % 3) * 8) + 'px'; return el; });
    sc.fx.push(t => {
      const stat = t < 14000 ? lerp(.06, .42, easeIn(clamp(t / 14000))) : 0; // rev 4f: softer noise, fewer 'glitches'
      mx('stat', stat); mx('scan', t < 14000 ? lerp(.1, .32, clamp(t / 14000)) : 0); mx('tear', t < 14000 ? .5 * clamp((t - 9000) / 5000) : 0); mx('vig', t < 14000 ? .5 : 0);
      const endP = clamp((t - 11600) / 2400);
      PH.forEach(([tin, txt, x, y], i) => {
        const el = els[i]; const age = t - tin;
        if (age < 0 || t >= 14000) { el.style.visibility = 'hidden'; return; }
        el.style.visibility = 'visible';
        const grow = easeOut(clamp(age / 1800)); let sc0 = lerp(.6, 1.15, grow), a = clamp(age / 140), bl = 0;
        if (i === 13) { sc0 = lerp(.6, 1.1, grow) + easeIn(endP) * 2.6; a = 1; bl = 0; }
        else { const dieS = Math.max(tin + 1700, 11600), die = clamp((t - dieS) / 1200); a *= 1 - die * (i === 12 ? .9 : .85); bl = die * 14 + endP * 10; if (endP > 0) a *= 1 - endP * .7; }
        const jit = (i === 13 ? .6 : 1) * (3 + 30 * endP + 8 * stat), jx = (nz(Math.floor(t / 50) + i) - .5) * jit, jy = (nz(Math.floor(t / 50) + i * 7 + 3) - .5) * jit;
        const rgb = (3 + 10 * stat + 14 * endP) * (i === 13 ? 1 : .6);
        el.style.opacity = a.toFixed(3); el.style.filter = bl > .3 ? `blur(${bl.toFixed(1)}px)` : 'none';
        el.style.textShadow = `${(-rgb).toFixed(1)}px 0 rgba(255,40,80,.55), ${rgb.toFixed(1)}px 0 rgba(40,255,200,.55)`;
        el.style.transform = `translate(-50%,-50%) translate(${jx.toFixed(1)}px,${jy.toFixed(1)}px) scale(${sc0.toFixed(4)})`;
      });
    });
    // black → mark
    const blk = sc.add(at(h('', '', { background: '#000' }), 0, 0, 1920, 1080));
    sc.fx.push(t => { const v = t >= 14000 && t < 17000 ? 1 : 0; blk.style.opacity = v; blk.style.visibility = v ? 'visible' : 'hidden'; });
    const mark = sc.add(at(logo('mark', 'green'), 830, 330, 260, 170)); sc.item(mark, 15000, 17000, { dy: 0, sc0: .9, din: 900, dout: 1 });
    const word = sc.add(at(logo('word', 'green'), 680, 540, 560, 140)); sc.item(word, 16200, 17000, { dy: 12, din: 600, dout: 1 });
    leakAt(sc, 15000, 1800, 500);
    // Shark Tank beat
    const st = sc.add(at(photo('start-aventures.jpg', 1920, 1080, { pos: '50% 18%' }), 0, 0)); st.classList.add('el'); sc.item(st, 17000, 20500, { dy: 0, din: 1, dout: 1 });
    kb(sc, st, 17000, 20500, { s: 1.0 }, { s: 1.18, y: 30 }, '50% 20%');
    letterbox(sc, 17000, 27500, 90);
    const sc1 = sc.add(h('scrim')); sc.item(sc1, 17000, 27700, { dy: 0, din: 1, dout: 1 });
    // rev 4f: the real handshake from the episode (SOUND: studio applause)
    const hs = sc.add(at(clip('shark-handshake', { fit: 'cover', fw: 1920, fh: 1080 }), 0, 0)); hs.classList.add('el'); sc.item(hs, 20500, 27700, { dy: 0, din: 1, dout: 1 }); play(sc, hs, 20500, 27500, { push: 1.08 });
    flashAt(sc, 20500, 120);
    cap(sc, 'We started from Shark Tank', 17600, 27500, { y: 820, cls: 'big' });
    cap(sc, 'Feb 2024 · CBC Shark Tank Egypt', 19600, 22500, { y: 910, cls: 'ey', per: 20 });
    cap(sc, 'Five sharks. One handshake. A deal.', 22500, 27500, { y: 910, cls: 'sm' });
    credit(sc, 'Video: Shark Tank Egypt / CBC', 21300, 27500, 1400, 1000);
  }, null, 'cut', 0);

  // ======================================================================
  // SCENE 1 — Then / Now (10 s)
  // ======================================================================
  Scene('thennow', 10000, sc => {
    flashAt(sc, 0, 90);
    const L = sc.add(at(photo('sharktank-02.jpg', 960, 1080, { filter: 'grayscale(1) contrast(1.1) brightness(.55)' }), 0, 0)); kb(sc, L, 0, 10000, { s: 1.05 }, { s: 1.2 }, '50% 40%');
    const R = sc.add(at(photo('assets/web-scroll/f0040.jpg', 960, 1080, { pos: '50% 0' }), 960, 0)); R.style.opacity = .3; kb(sc, R, 0, 10000, { s: 1.0 }, { s: 1.08 });
    const dv = sc.add(h('divider')); sc.fx.push(t => { dv.style.left = (960 + 40 * easeInOut(clamp((t - 5000) / 1500)) - 1.5).toFixed(1) + 'px'; dv.style.opacity = clamp(t / 400); });
    letterbox(sc, 0, 10000, 70);
    const cL = sc.add(at(h('defcard'), 100, 300)); sc.item(cL, 400, 10400, { dy: 30, din: 600, dout: 1 });
    cap(sc, '2024 · THEN', 700, 10000, { x: 144, y: 340, cls: 'ey', per: 30 });
    cap(sc, 'An online auction intermediary\nfor scrap and surplus materials.', 1300, 10000, { x: 144, y: 390, w: 700, per: 30 });
    const cR = sc.add(at(h('defcard'), 1060, 300)); sc.item(cR, 4800, 10400, { dy: 30, din: 600, dout: 1 });
    cap(sc, '2027 · NOW →', 5000, 10000, { x: 1104, y: 340, cls: 'ey', per: 30 });
    cap(sc, 'A full scrap-management ERP\nfor every seller and buyer.', 5600, 10000, { x: 1104, y: 390, w: 700, per: 30 });
    cap(sc, 'This is how the first one became the second.', 8000, 10000, { x: 260, y: 880, w: 1400, align: 'center', cls: 'sm', per: 22 });
    leakAt(sc, 9100, 1600, 0);
  }, null, 'cut', 0);

  // ======================================================================
  // SCENE 2 — 2024 (48.5 s)
  // ======================================================================
  Scene('y2024', 48500, sc => {
    stamp(sc, '2024', 0, 2000, { line: '2024 · <b>Launch &amp; validate</b>', biz: 'A website, a first auction, and the market says yes.' });
    // 2a office talk (SOUND) 2000–14500
    const A0 = 2000, A1 = 14500;
    const ta = portraitBeat(sc, 'office-talk-b', A0, A1, { fh: 1000, push: 1.06, dxo: -1900, dout: 320 });
    letterbox(sc, A0, A1 + 18000, 80);
    sub(sc, 'ده عامل مهم جداً بيأكد على نجاح الشركة…', '“That’s what proves the company will make it…”', A0 + 400, A0 + 3600);
    sub(sc, 'كل حاجة ماشية، وإن شاء الله تبقى أحسن كمان', '“…everything is moving, and it will only get better.”', A0 + 3600, A0 + 8000);
    cap(sc, 'The office, 2024.', A0 + 8300, A1, { x: 96, y: 840 });
    cap(sc, 'A team that was chosen, not hired.', A0 + 9800, A1, { x: 96, y: 900, cls: 'sm' });
    // whip pan → 2b
    sc.fx.push(t => { const p = clamp((t - (A1 - 320)) / 320); if (p > 0 && p < 1) { ta.style.filter = `blur(${(24 * Math.sin(p * Math.PI)).toFixed(1)}px)`; } else ta.style.filter = 'none'; });
    // 2b chosen, not just hired 14500–20500 (SOUND: speech)
    const B0 = 14500, B1 = 20500;
    const tb = portraitBeat(sc, 'stage-chosen-b', B0, B1, { fh: 1000, push: 1.04, dx: 1900, din: 320 });
    sc.fx.push(t => { const p = clamp((t - B0) / 320); tb.style.filter = p > 0 && p < 1 ? `blur(${(24 * Math.sin(p * Math.PI)).toFixed(1)}px)` : 'none'; });
    cap(sc, 'A Ventures brings the team on stage.', B0 + 300, B1, { x: 96, y: 120, cls: 'sm' });
    sub(sc, 'إن انت كل يوم بتصحى علشان انت بتحب تشتغل في مركون', '“You wake up every day because you love working at MRKOON.”', B0 + 500, B0 + 4300);
    cap(sc, '“Chosen, not just hired.”', B0 + 4300, B1, { x: 96, y: 860, cls: 'q' });
    // 2c first auction (SOUND) 20500–32500
    const C0 = 20500, Cm = 26500, C1 = 32500;
    const ca = portraitBeat(sc, 'first-auction-a', C0, Cm, { fh: 1000, push: 1.05 });
    const cb = portraitBeat(sc, 'first-auction-b', Cm, C1, { fh: 1000, push: 1.0, hold: 5000 });
    cap(sc, 'The first auction.', C0 + 500, Cm, { x: 96, y: 120, cls: 'big' });
    sub(sc, 'خلاص بقى… خلاص… ثواني!', '“That’s it… seconds left!”', C0 + 2900, C0 + 5900);
    cap(sc, 'Laptops, one phone, everyone around a table.', Cm + 900, C1 - 1000, { x: 96, y: 860, cls: 'sm' });
    // freeze, desaturate, push into the laptop; match cut
    sc.fx.push(t => { const p = clamp((t - (C1 - 1100)) / 1100); if (p <= 0) { cb._fg.style.filter = 'none'; return; } cb._fg.style.filter = `grayscale(${(p).toFixed(2)}) contrast(1.1)`; cb._fg.style.transformOrigin = '50% 62%'; cb._fg.style.transform = `scale(${lerp(1, 1.9, easeIn(p)).toFixed(4)})`; });
    flashAt(sc, C1, 100);
    // 2d what was built 32500–37500
    const D0 = 32500, D1 = 37500;
    const b1 = sc.add(at(browser('2024-website-home.jpg', 'mrkoonapp.com — 2024', 1400, 760), 260, 120)); sc.item(b1, D0, D1, { dy: 0, sc0: 1.06, din: 500, dout: 450 }); pan(sc, b1, D0, D1, { s: 1, y: 0 }, { s: 1.06, y: -160 });
    const b2 = sc.add(at(browser('2024-admin-products.jpg', 'admin — products · 2024 build', 900, 500), 960, 420)); sc.item(b2, D0 + 3000, D1, { dy: 60, dx: 40, din: 700, dout: 450 }); pan(sc, b2, D0 + 3000, D1, { s: 1, y: 0 }, { s: 1.04, y: -60 });
    const sd = sc.add(h('scrim')); sc.item(sd, D0, D1, { dy: 0, din: 1, dout: 300 });
    cap(sc, 'Our first website. Our first auctions.', D0 + 600, D1, { y: 860 });
    cap(sc, 'Built from zero. Live within months.', D0 + 2600, D1, { y: 920, cls: 'sm' });
    // 2e hero — the market said yes 37500–44500
    const E0 = 37500, E1 = 44500;
    const ch = sc.add(at(clip('office-cheer', { fit: 'cover', fw: 1920, fh: 3400 }), 0, 0)); ch.classList.add('el'); ch._fg.style.top = '-1100px'; ch._fg.style.filter = 'blur(10px) brightness(.45) saturate(.8)';
    sc.item(ch, E0, E1, { dy: 0, din: 400, dout: 500 }); play(sc, ch, E0, E1, { rate: .7 });
    hero(sc, { n: 3400, pre: '~', unit: 'buyers' }, 96, 250, E0 + 200, E1);
    sentence(sc, '~3,400 buyers signed up before a single lot was sold.', 96, 600, 1300, E0 + 1700, E1);
    board(sc, 'SINCE LAUNCH · END OF 2024', ['~3.4K buyers', '~850 sellers', '~450 products', '~240 auctions run', '~2.6K payouts handled', '~7.1K tons', '~8 companies selling'], 96, 700, E0 + 2400, E1 - 200, { dyo: 120 });
    leakAt(sc, E1 - 400, 1400, 300);
    // 2f Forbes 44500–48500
    const F0 = 44500, F1 = 48500;
    const fb = sc.add(at(photo('forbes-30u30.jpg', 1920, 1080, { pos: '50% 30%' }), 0, 0)); sc.item(fb, F0, F1 + 400, { dy: 0, din: 300, dout: 1 }); kb(sc, fb, F0, F1, { s: 1.0 }, { s: 1.14, y: -30 }, '50% 35%');
    const sf = sc.add(h('scrim')); sc.item(sf, F0, F1 + 400, { dy: 0, din: 300, dout: 1 });
    cap(sc, 'Forbes Middle East · 30 Under 30, 2024', F0 + 500, F1, { y: 860 });
    const fg1 = sc.add(at(photo('gal-forbes-2024.jpg', 420, 700, { radius: 24 }), 1380, 110)); sc.item(fg1, F0 + 700, F1 + 400, { dy: 0, dx: 160, sc0: 1.05, din: 600, dout: 1, ease: easeOut });
    sc.fx.push(t => { fg1.style.transform += ` rotate(${lerp(6, 3, clamp((t - F0 - 700) / 600)).toFixed(1)}deg)`; });
    credit(sc, 'Photo: Forbes Middle East', F0 + 900, F1, 96, 930);
  }, '2024', 'cut', 0);

  // ======================================================================
  // SCENE 3 — 2025 (36 s) — enters with a clock wipe
  // ======================================================================
  Scene('y2025', 74600, sc => {
    stamp(sc, '2025', 0, 2000, { line: '2025 · <b>Auctions &amp; buyers</b>', biz: 'We launched our app — a smooth experience, and easy access everywhere. The auction in every pocket.' });
    // 3a investor 2000–7000
    const A0 = 2000, A1 = 7000;
    const p1 = sc.add(at(photo('aventures-signing-02.jpg', 1920, 1080), 0, 0)); sc.item(p1, A0, A1, { dy: 0, din: 1, dout: 1 }); kb(sc, p1, A0, A1, { s: 1.0 }, { s: 1.12 }, '55% 45%');
    const p2 = sc.add(at(photo('aventures-signing-01.jpg', 1920, 1080), 0, 0)); sc.item(p2, A0 + 2500, A1, { dy: 0, din: 900, dout: 1 }); kb(sc, p2, A0 + 2500, A1, { s: 1.05 }, { s: 1.22 }, '50% 50%');
    letterbox(sc, A0, A1, 90);
    const sa = sc.add(h('scrim')); sc.item(sa, A0, A1, { dy: 0, din: 1, dout: 1 });
    cap(sc, 'March 2025. A Ventures raises its stake.', A0 + 300, A1, { y: 780 });
    cap(sc, '“20x growth since our first investment.”', A0 + 2200, A1, { y: 850, cls: 'q' });
    cap(sc, '— Sherif Ramadan, A Ventures', A0 + 3600, A1, { y: 915, cls: 'xs', per: 18 });
    const gsr = sc.add(at(photo('gal-sherif-ramadan.jpg', 390, 650, { radius: 24, pos: '50% 40%' }), 1420, 120)); sc.item(gsr, A0 + 2600, A1, { dy: 0, dx: 160, sc0: 1.05, din: 600, dout: 300, ease: easeOut });
    sc.fx.push(t => { gsr.style.transform += ` rotate(${lerp(6, 2, clamp((t - A0 - 2600) / 600)).toFixed(1)}deg)`; });
    // 3a2 the co-founder, 18 months after launch (SOUND, clean lapel mic) 7000–24100
    const CF0 = 7000, CF1 = 15200, CF2 = 24100;
    const cf1 = sc.add(at(clip('cofounder-turning', { fit: 'cover', fw: 1920, fh: 1080 }), 0, 0)); cf1.classList.add('el'); sc.item(cf1, CF0, CF1, { dy: 0, din: 300, dout: 1 }); play(sc, cf1, CF0, CF1, { push: 1.06 });
    const cf2 = sc.add(at(clip('cofounder-6000', { fit: 'cover', fw: 1920, fh: 1080 }), 0, 0)); cf2.classList.add('el'); sc.item(cf2, CF1, CF2, { dy: 0, din: 1, dout: 300 }); play(sc, cf2, CF1, CF2, { push: 1.06 });
    letterbox(sc, CF0, CF2, 100);
    cap(sc, 'Ahmed, co-founder · 18 months after launch', CF0 + 400, CF2, { x: 96, y: 130, cls: 'ey', per: 20 });
    sub(sc, 'نص ساعة كانت نقطة فاصلة في بيزنس كامل قام من الصفر في تمنتاشر شهر', '“Half an hour was a turning point for a whole business that rose from zero in eighteen months.”', CF0 + 300, CF1 - 200);
    sub(sc, 'إحنا النهاردة بعد التمنتاشر شهر عندنا أكتر من ست آلاف تاجر خردة', '“Today, eighteen months later, we have more than six thousand scrap traders.”', CF1 + 200, CF1 + 5200);
    sub(sc, 'مش تاجر بس — تاجر ومصانع بتشتري ومصانع بتبيع', '“Not just traders: traders, factories that buy and factories that sell.”', CF1 + 5200, CF2 - 200);
    // rev 4f: glitch cut removed (read as a playback fault)
    // 3b engine room 7000–13000
    const B0 = 24100, B1 = 30100;
    const b1 = sc.add(at(browser('2025-admin-auctions.jpg', 'admin — auctions · 2025', 1400, 760), 260, 120)); sc.item(b1, B0, B1, { dy: 0, sc0: 1.05, din: 300, dout: 300 }); pan(sc, b1, B0, B1, { s: 1.0, y: 0 }, { s: 1.06, y: -120 });
    const b2 = sc.add(at(browser('2025-admin-pay-requests.jpg', 'admin — pay requests', 900, 500), 960, 420)); sc.item(b2, B0 + 3000, B1, { dy: 60, dx: 40, din: 700, dout: 300 }); pan(sc, b2, B0 + 3000, B1, { s: 1.0, y: -230 }, { s: 1.04, y: -300 });
    const sb = sc.add(h('scrim')); sc.item(sb, B0, B1, { dy: 0, din: 1, dout: 300 });
    cap(sc, 'Every bid, every payout — tracked in one place.', B0 + 500, B1, { y: 860 });
    cap(sc, '~2.4K payouts handled this year.', B0 + 2800, B1, { y: 920, cls: 'sm' });
    // 3c first inspection (SOUND) 13000–21000
    // 3b2 the new website goes live (SOUND: countdown + cheers) 30100–39600
    const L0 = 30100, L1 = 33100, L2 = 39600;
    const lc = sc.add(at(clip('launch-countdown', { fit: 'cover', fw: 1920, fh: 1080 }), 0, 0)); lc.classList.add('el'); sc.item(lc, L0, L1, { dy: 0, din: 200, dout: 1 }); play(sc, lc, L0, L1, { push: 1.1 });
    const lh = sc.add(at(clip('launch-cheer', { fit: 'cover', fw: 1920, fh: 1080 }), 0, 0)); lh.classList.add('el'); sc.item(lh, L1, L2, { dy: 0, din: 1, dout: 300 }); play(sc, lh, L1, L2, { push: 1.05 });
    flashAt(sc, L1, 140);
    letterbox(sc, L0, L2, 100);
    sub(sc, 'تلاتة… اتنين… واحد!', '“Three… two… one!”', L0 + 100, L1);
    cap(sc, 'The new website goes live.', L1 + 2400, L2, { x: 96, y: 840 });
    cap(sc, 'The office, 2025. Everyone in one room.', L1 + 3600, L2, { x: 96, y: 905, cls: 'sm' });
    const C0 = 39600, C1 = 47600;
    const ins = sc.add(at(clip('first-inspection', { fit: 'cover', fw: 1920, fh: 1087 }), 0, 0)); ins.classList.add('el'); sc.item(ins, C0, C1, { dy: 0, din: 1, dout: 1 }); play(sc, ins, C0, C1, { push: 1.08 });
    letterbox(sc, C0, C1, 110);
    cap(sc, 'The first inspection.', C0 + 600, C1, { x: 96, y: 150, cls: 'big' });
    cap(sc, 'A buyer checks the lot before the auction opens.', C0 + 2000, C1, { x: 96, y: 230, cls: 'sm' });
    sub(sc, 'أول طلب معاينة', '“The first inspection request.”', C0 + 4000, C0 + 7600);
    // screen slides down and becomes a phone
    sc.fx.push(t => { const p = easeInOut(clamp((t - (C1 - 900)) / 900)); if (p <= 0) return; ins._fg.style.transformOrigin = '50% 50%'; ins._fg.style.transform = `translate(0,${(p * 500).toFixed(1)}px) scale(${lerp(1.08, .25, p).toFixed(4)})`; ins.style.opacity = (1 - easeIn(p)).toFixed(3); });
    // 3d the app arrives 21000–37000 (rev 4e: longer, dramatic entry, highlights, both stores)
    const D0 = 47600, D1 = 67600;
    const sdk = sc.add(h('scrim dark')); sc.item(sdk, D0, D0 + 3600, { dy: 0, din: 300, dout: 400 });
    flashAt(sc, D0 + 200, 160);
    pop(sc, 'SEPTEMBER 2025 · THE APP', 'MRKOON, in your pocket.', 'Launched on the App Store and Google Play.', D0 + 200, D0 + 3600);
    const PH_END = D0 + 12600;
    const phC = sc.add(at(phone('app-2025-bidding.jpg', 400), 880, 110)); sc.item(phC, D0 + 3000, PH_END, { dy: 500, din: 1100, dout: 500, ease: easeInOut });
    const phL = sc.add(at(phone('app-2025-product.jpg', 300), 560, 330)); sc.item(phL, D0 + 3500, PH_END, { dy: 400, din: 900, dout: 500, ease: easeInOut });
    const phR = sc.add(at(phone('app-2025-home.jpg', 300), 1300, 330)); sc.item(phR, D0 + 3900, PH_END, { dy: 400, din: 900, dout: 500, ease: easeInOut });
    const PHS = [phC, phL, phR];
    // highlights: each one spotlights one phone, the others dim
    const HL = [['A smooth experience.', 'Browse. Bid. Pay. In seconds.', 0], ['Easy access, everywhere.', 'The whole market, from any site, any yard.', 2], ['Live bidding.', 'Every bid, every second, in your hand.', 0], ['Instant alerts.', 'Outbid? You know first.', 1]];
    const HS = D0 + 4800, HD = 1950;
    HL.forEach(([t1, t2, who], i) => { const s0 = HS + i * HD, s1 = i < HL.length - 1 ? s0 + HD : PH_END; cap(sc, t1, s0, s1, { x: 96, y: 130, cls: 'big' }); cap(sc, t2, s0 + 500, s1, { x: 96, y: 215, cls: 'sm' }); });
    sc.fx.push(t => { if (t < HS || t >= PH_END) return; const k = Math.min(HL.length - 1, Math.floor((t - HS) / HD)); const who = HL[k][2]; const q = easeInOut(clamp((t - HS - k * HD) / 350)); PHS.forEach((p, i) => { const on = i === who ? 1 : 0; const prev = k > 0 && i === HL[k - 1][2] ? 1 : 0; const f = lerp(prev, on, q); p.style.opacity = (parseFloat(p.style.opacity || 1) * lerp(.38, 1, f)).toFixed(3); p.style.filter = `brightness(${lerp(.6, 1, f).toFixed(2)})`; p.style.boxShadow = `0 50px 120px rgba(0,0,0,.65), 0 0 0 2px #1d2a31, 0 0 ${(f * 90).toFixed(0)}px rgba(74,185,105,${(f * .55).toFixed(2)})`; }); });
    // both stores
    const ST0 = D0 + 12600;
    flashAt(sc, ST0, 200);
    const ios = sc.add(at(photo('app-2025-ios-store-1.jpg', 330, 717, { radius: 28 }), 130, 180)); sc.item(ios, ST0, D1, { dy: 80, din: 700, dout: 400, ease: easeOut });
    const and = sc.add(at(photo('app-2025-android-store-5.jpg', 403, 717, { radius: 28 }), 500, 180)); sc.item(and, ST0 + 250, D1, { dy: 80, din: 700, dout: 400, ease: easeOut });
    cap(sc, 'Download', ST0 + 300, D1, { x: 1010, y: 300, cls: 'ey' });
    cap(sc, 'On both stores.', ST0 + 500, D1, { x: 1010, y: 350, w: 860, cls: 'big' });
    chips(sc, ['App Store · iPhone & iPad', 'Google Play · <b>5K+ downloads</b>'], 1010, 470, 860, ST0 + 1400, D1, { step: 260 });
    cap(sc, 'One market. Every buyer. Every pocket.', ST0 + 2400, D1, { x: 1010, y: 640, w: 860, cls: 'sm' });
    // 3e hero — the tons 41000–48000
    const E0 = 67600, E1 = 74600;
    bgBlur(sc, 'cat-copper-blur.jpg', E0 - 200, E1 + 1200, .2);
    const tk = sc.add(h('ticks')); sc.item(tk, E0 + 300, E1 + 1200, { dy: 0 }); sc.fx.push(t => { tk.style.backgroundPosition = `${((t - E0) / 40).toFixed(1)}px 0`; });
    hero(sc, { n: 14000, pre: '~', unit: 'tons' }, 96, 250, E0 + 200, E1 + 1200);
    sentence(sc, '~14,000 tons found a buyer in 2025.', 96, 600, 1300, E0 + 1700, E1 + 1200);
    board(sc, 'SINCE LAUNCH · END OF 2025', ['~5.5K buyers', '~1.2K sellers', '~800 products', '~600 auctions run', '~5.0K payouts handled', '~21K tons', '15 companies selling', ['~160 auctions sold', true], ['≈ 3,100 cars off the road', true]], 96, 700, E0 + 2400, E1 + 1200, {});
  }, '2025', 'wipe', 900);

  // ======================================================================
  // SCENE 4 — 2026 (66 s) — enters as a phone rising over the 2025 wall
  // ======================================================================
  Scene('y2026', 100000, sc => {
    const SH = 16000; // rev 4e: the year first, then the highlights, the new app, the new website — then the big move
    // 4a-1 the year 0–3800
    const dk0 = sc.add(at(h('', '', { background: '#050807' }), 0, 0, 1920, 1080)); sc.item(dk0, 0, SH, { dy: 0, din: 1, dout: 300 });
    stamp(sc, '2026', 200, 3800, { w: 1500, line: '2026 · <b>The app &amp; the sellers</b>', biz: 'Everything moves into the app. Sellers get a home of their own. WhatsApp, OCR and AI tags speed up every deal. Saudi Arabia goes live.' });
    // 4a-2 highlights 3800–8800
    cap(sc, '2026 · the highlights', 3800, 8800, { x: 96, y: 90, cls: 'ey' });
    const HL26 = ['Every buyer moves into the app', 'Every action, in the app', 'A new design for the app', 'The Seller Portal is born', 'WhatsApp, OCR & AI tags on every deal', 'Saudi Arabia goes live', 'A new website'];
    HL26.forEach((txt, i) => { const el = sc.add(at(h('hl', `<span class="k">${String(i + 1).padStart(2, '0')}</span>${txt}`), 96, 150 + i * 104, 1750)); sc.item(el, 3800 + i * 520, 8800, { dx: -40, dy: 0, din: 450, dout: 300 }); });
    // 4a-3 the new app design 8800–12400
    flashAt(sc, 8800, 300);
    const nph = sc.add(at(phone('app-2026-home.jpg', 440), 1230, 90)); nph.classList.add('el');
    sc.fx.push(t => { const vis = t >= 8800 && t < 12400; nph.style.visibility = vis ? 'visible' : 'hidden'; if (!vis) return; const p = easeOut(clamp((t - 8800) / 900)), o = 1 - easeIn(clamp((t - 12000) / 400)); nph.style.opacity = (p * o).toFixed(3); nph.style.transformOrigin = '50% 50%'; nph.style.transform = `perspective(2000px) translateY(${((1 - p) * 320).toFixed(1)}px) rotateY(${((1 - p) * -38).toFixed(1)}deg) scale(${lerp(1.3, 1, p).toFixed(4)})`; nph.style.boxShadow = `0 50px 120px rgba(0,0,0,.65), 0 0 0 2px #1d2a31, 0 0 ${(p * 110).toFixed(0)}px rgba(74,185,105,${(p * .5).toFixed(2)})`; });
    cap(sc, 'The app', 9000, 12400, { x: 96, y: 330, cls: 'ey' });
    cap(sc, 'A new design.', 9200, 12400, { x: 96, y: 380, w: 1000, cls: 'big' });
    cap(sc, 'Faster. Cleaner. Built around the buyer.', 10000, 12400, { x: 96, y: 470, w: 1000, cls: 'sm' });
    // 4a-4 the website 12400–16000
    flashAt(sc, 12400, 300);
    const nweb = sc.add(at(browser('2026-website-products.jpg', 'mrkoonapp.com — 2026', 1300, 720), 310, 70)); nweb.classList.add('el');
    sc.fx.push(t => { const vis = t >= 12400 && t < SH; nweb.style.visibility = vis ? 'visible' : 'hidden'; if (!vis) return; const p = easeOut(clamp((t - 12400) / 1000)), o = 1 - easeIn(clamp((t - SH + 350) / 350)); nweb.style.opacity = (p * o).toFixed(3); nweb.style.transformOrigin = '50% 50%'; nweb.style.transform = `perspective(2000px) translateY(${((1 - p) * 140).toFixed(1)}px) rotateX(${((1 - p) * 18).toFixed(1)}deg) scale(${lerp(1.35, 1, p).toFixed(4)})`; nweb.style.boxShadow = `0 50px 120px rgba(0,0,0,.65), 0 0 ${(p * 120).toFixed(0)}px rgba(74,185,105,${(p * .45).toFixed(2)})`; });
    const ws = sc.add(h('scrim')); sc.item(ws, 13000, SH, { dy: 0, din: 400, dout: 300 });
    cap(sc, 'The website, rebuilt with it.', 13200, SH, { y: 870, cls: 'big' });
    cap(sc, 'New look. Same market — open to everyone.', 14200, SH, { y: 955, cls: 'sm' });
    // 4a-5 the big move 16000–26000 (big phone rises, becomes a grid, every buyer in the app)
    const big = sc.add(at(phone('app-2026-home.jpg', 480), 1180, 120)); big.classList.add('el');
    const flashFreeze = sc.add(at(photo('assets/snaps/first-auction-06.jpg', 1920, 1080), 0, 0)); sc.fx.push(t => { const v = 0; flashFreeze.style.opacity = v; flashFreeze.style.visibility = v ? 'visible' : 'hidden'; flashFreeze.style.filter = 'grayscale(1) contrast(1.3)'; });
    // grid of twelve phones
    const GRID = ['app-2026-home-live.jpg', 'app-2026-listing.jpg', 'app-2026-product.jpg', 'app-2026-live-12h.jpg', 'app-2026-journey-1-soon.jpg', 'app-2026-journey-2-live.jpg', 'app-2026-journey-3-outbid.jpg', 'app-2026-journey-4-bid.jpg', 'app-2026-home.jpg', 'app-2026-listing.jpg', 'app-2026-live-12h.jpg', 'app-2026-home-live.jpg'];
    const grp = sc.add(at(h(''), 0, 0, 1920, 1080)); grp.classList.add('el');
    const slots = GRID.map((n, i) => { const c = i % 6, r = Math.floor(i / 6); const x = 262 + c * 240, y = 80 + r * 470; const p = phone(n, 200, 430, true); at(p, x, y); grp.appendChild(p); return p; });
    const OUT = 6; // outbid slot index
    sc.fx.push(t => {
      // big phone SH..SH+4200 rises then flies into slot 8
      const rise = easeOut(clamp((t - SH) / 1200)); const vis = t >= SH && t < SH + 4600;
      big.style.visibility = vis ? 'visible' : 'hidden'; big.style.opacity = vis ? '1' : '0';
      const to = easeInOut(clamp((t - SH - 4000) / 700));
      big.style.transformOrigin = '0 0';
      big.style.transform = `translate(${lerp(0, 262 + 2 * 240 - 1180, to).toFixed(1)}px,${lerp((1 - rise) * 1100, 550 - 120, to).toFixed(1)}px) scale(${lerp(1, 200 / 480, to).toFixed(4)})`;
      // grid group: appears at SH+4000, lights up one by one; push into outbid from SH+6500
      const gv = t >= SH + 4000 && t < SH + 10000 ? 1 : 0; grp.style.visibility = gv ? 'visible' : 'hidden'; grp.style.opacity = (gv * clamp((SH + 10000 - t) / 300)).toFixed(3);
      const push = easeInOut(clamp((t - SH - 6500) / 1800)); const wob = push > 0 ? 1 : 0;
      const ox = 262 + (OUT % 6) * 240 + 100, oy = 80 + Math.floor(OUT / 6) * 470 + 215;
      const wx = wob * (sn(t, 1.7) * 6 + sn(t, 3.1, 1) * 3) * push, wy = wob * (sn(t, 1.3, 2) * 5 + sn(t, 2.9) * 2) * push;
      grp.style.transformOrigin = `${ox}px ${oy}px`; grp.style.transform = `translate(${(wx + push * (960 - ox)).toFixed(1)}px,${(wy + push * (540 - oy)).toFixed(1)}px) scale(${lerp(1, 2.45, push).toFixed(4)})`;
      slots.forEach((p, i) => { const on = i === 8 ? clamp((t - SH - 4600) / 200) : clamp((t - SH - 4600 - (((i * 5) % 12) + 1) * 150) / 220); p.style.opacity = (0.08 + 0.92 * on).toFixed(3); p.querySelector('.screen').style.filter = `brightness(${(0.3 + 0.7 * on).toFixed(2)})`; });
    });
    cap(sc, 'September 2026.', SH + 300, SH + 4000, { x: 96, y: 150, cls: 'big' });
    cap(sc, 'The app becomes the market.', SH + 1200, SH + 4000, { x: 96, y: 235, cls: 'sm' });
    // user (rev 4d): highlight the move into the app — every buyer directed to the mobile app
    const s4d = sc.add(h('scrim dark')); sc.item(s4d, SH + 4300, SH + 10000, { dy: 0, din: 400, dout: 200 });
    pop(sc, '2026 · THE APP', 'THE BIG MOVE', 'Every buyer. One app.', SH + 4300, SH + 6900, { hold: true });
    pop(sc, '2026 · THE APP', 'Access everywhere.', 'With ease — from your mobile.', SH + 6900, SH + 10000);
    cap(sc, 'Every bid. Every alert. Every payout. In the app.', SH + 8200, SH + 10000, { x: 260, y: 975, w: 1400, align: 'center', cls: 'sm' });
    flashAt(sc, SH + 10000, 80);
    // 4b Egypt 10000–17000
    const B0 = 10000 + SH, B1 = 17000 + SH;
    const eg = sc.add(at(photo('expo-booth.jpg', 1920, 1080, { pos: '50% 20%' }), 0, 0)); sc.item(eg, B0, B1, { dy: 0, din: 1, dout: 400 }); kb(sc, eg, B0, B1, { s: 1.08, y: 60 }, { s: 1.28, y: -40 }, '50% 60%');
    letterbox(sc, B0, B1 + 7000, 90);
    const sg = sc.add(h('scrim')); sc.item(sg, B0, B1, { dy: 0, din: 1, dout: 400 });
    cap(sc, 'Egypt. 6,500+ companies in the network.', B0 + 500, B1, { y: 840 });
    cap(sc, 'Egypt Infrastructure Expo, 2026.', B0 + 2600, B1, { y: 905, cls: 'sm' });
    const pol = sc.add(at(h('polaroid', `<img src="${IMG}office-selfie.jpg">`), 1230, 120, 560, 475)); sc.item(pol, B0 + 4000, B1, { dy: 60, sc0: .8, din: 600, dout: 500 });
    sc.fx.push(t => { const p = clamp((t - B0 - 4000) / 600), f = easeIn(clamp((t - B1 + 500) / 500)); pol.style.transform += ` rotate(${lerp(-14, -6, easeOut(p)).toFixed(1)}deg) rotateY(${(f * 90).toFixed(1)}deg)`; });
    leakAt(sc, B1 - 600, 1800, 400);
    // 4b2 the people (rev 4f) 17000–26000: seven gallery cards, then the team
    const SH2 = SH + 9000, P0 = 17000 + SH, P1 = 23000 + SH, P2 = 26000 + SH;
    const GAL = ['gal-ayman-abbas.jpg', 'gal-hany-aman.jpg', 'gal-sherif-ramadan.jpg', 'gal-scatec.jpg', 'gal-greenshift.jpg', 'gal-ksa.jpg', 'gal-forbes-2024.jpg'];
    const pbg = sc.add(at(h('', '', { background: '#060a08' }), 0, 0, 1920, 1080)); sc.item(pbg, P0, P2, { dy: 0, din: 1, dout: 1 });
    GAL.forEach((n, i) => { const w = 250, hh = 417, x = 31 + i * 268, y = 170 + (i % 2 ? 40 : 0); const c = sc.add(at(photo(n, w, hh, { radius: 18, pos: '50% 35%' }), x, y)); sc.item(c, P0 + 250 + i * 330, P1 + 400, { dy: 90, sc0: .9, din: 550, dout: 350, ease: easeOut }); sc.fx.push(t => { c.style.transform += ` rotate(${((i % 2 ? 1 : -1) * 2.5).toFixed(1)}deg)`; }); });
    cap(sc, 'The people behind it', P0 + 200, P1 + 400, { x: 96, y: 90, cls: 'ey' });
    cap(sc, 'Partners, mentors, investors — and a team of 35.', P0 + 2800, P1 + 400, { y: 720, x: 260, w: 1400, align: 'center', cls: 'sm' });
    const tf = sc.add(at(photo('team-faces-2.jpg', 1920, 1080, { pos: '50% 40%' }), 0, 0)); sc.item(tf, P1 + 400, P2, { dy: 0, din: 500, dout: 1 }); kb(sc, tf, P1 + 400, P2, { s: 1.0 }, { s: 1.12 }, '50% 40%');
    const tfs = sc.add(h('scrim')); sc.item(tfs, P1 + 400, P2, { dy: 0, din: 400, dout: 1 });
    cap(sc, 'The team.', P1 + 800, P2, { y: 860, cls: 'big' });
    flashAt(sc, P1 + 400, 100);
    // 4c Saudi 17000–24000 (+SH2) then the mega project (SOUND) 24000–32900
    const C0 = 17000 + SH2, C1 = 24000 + SH2, SH3 = SH2 + 8900, CM0 = C1, CM1 = C1 + 8900;
    const sa = sc.add(at(photo('saudi-vest.jpg', 1920, 1080, { pos: '50% 35%' }), 0, 0)); sc.item(sa, C0, C1, { dy: 0, din: 1, dout: 1 }); kb(sc, sa, C0, C1, { s: 1.0 }, { s: 1.3, y: 20 }, '55% 45%');
    const ss = sc.add(h('scrim')); sc.item(ss, C0, C1, { dy: 0, din: 1, dout: 1 });
    const ksa = sc.add(at(phone('app-2026-home-live.jpg', 340), 1420, 120)); sc.item(ksa, C0 + 4000, C1, { dy: 0, dx: 500, din: 800, dout: 1, ease: easeOut });
    cap(sc, 'Saudi Arabia. Live since early 2026.', C0 + 400, C1, { y: 790 });
    cap(sc, '1,500+ buyers in one year.', C0 + 2300, C1, { y: 855, cls: 'sm' });
    cap(sc, '“Four times the size of the Egyptian market.”', C0 + 4200, C1, { y: 915, cls: 'q', per: 20 });
    const mg = portraitBeat(sc, 'mega-capacity', CM0, CM1, { fh: 1000, push: 1.06, din: 300, dout: 300 });
    const gk = sc.add(at(photo('gal-ksa.jpg', 330, 550, { radius: 20, pos: '50% 40%' }), 1500, 120)); sc.item(gk, CM0 + 2500, CM1, { dy: 0, dx: 140, din: 600, dout: 300, ease: easeOut });
    cap(sc, 'Yanbu, Saudi Arabia · 2026', CM0 + 400, CM1, { x: 96, y: 130, cls: 'ey', per: 20 });
    cap(sc, 'A mega project on the platform.', CM0 + 900, CM1, { x: 96, y: 180, w: 700, cls: 'sm' });
    sub(sc, 'لازم تكون عندك القدرة الفنية والقدرة المادية علشان تقدر تشارك في المزاد ده', '“You need the technical and the financial capacity to take part in this auction.”', CM0 + 3300, CM1 - 300);
    sc.fx.push(t => { const b = win(t, CM1 - 200, CM1 + 150, 120, 1); mx('black', b); });
    // 4d hero — the final 30 seconds 24000–32000 (+SH3)
    const D0 = 24000 + SH3, D1 = 32000 + SH3;
    const dk = sc.add(at(h('', '', { background: '#050807' }), 0, 0, 1920, 1080)); sc.item(dk, D0 - 100, D1, { dy: 0, din: 1, dout: 400 });
    const fin = sc.add(at(phone('app-2026-live-final30.jpg', 470), 1180, 40)); sc.item(fin, D0, D1 + 600, { dy: 40, din: 500, dout: 1 });
    const cnt = sc.add(at(h('countbig', '30'), 96, 300)); sc.item(cnt, D0 + 300, D1, { dy: 20, din: 400, dout: 300 });
    const clab = sc.add(at(h('countlab', 'seconds left'), 104, 580)); sc.item(clab, D0 + 500, D1, { dy: 10 });
    const ring = sc.add(at(h('ring'), 1180 - 16, 40 - 16, 470 + 32, Math.round((470 - 20) / 0.46 + 20) + 32)); ring.style.borderRadius = '70px'; ring.style.borderColor = 'rgba(255,107,94,.8)';
    sc.fx.push(t => {
      const tt = t - (D0 + 300); const n = tt < 0 ? 30 : Math.max(27, 30 - Math.floor(tt / 1000)); cnt.textContent = String(n).padStart(2, '0');
      const ph = ((tt % 1000) + 1000) % 1000 / 1000, beat = Math.pow(1 - ph, 2);
      const vis = t >= D0 + 300 && t < D1 - 300 ? 1 : 0; ring.style.opacity = (vis * (0.2 + 0.8 * beat)).toFixed(3); ring.style.visibility = vis ? 'visible' : 'hidden'; ring.style.transform = `scale(${(1 + 0.02 * (1 - beat)).toFixed(4)})`;
      cnt.style.transform += ` scale(${(1 + 0.08 * beat * vis).toFixed(3)})`;
      mx('vig', vis * clamp(tt / 3500) * .9);
    });
    cap(sc, 'A live auction. The final thirty seconds.', D0 + 800, D1, { y: 700, w: 1000 });
    cap(sc, 'Every bid in the last minute adds time.', D0 + 2800, D1, { y: 770, w: 1000, cls: 'sm' });
    cap(sc, 'Nobody can snipe it.', D0 + 4800, D1, { y: 830, w: 1000, cls: 'big', color: '#bff0c9' });
    // phone tilts back and lands as a laptop (browser)
    sc.fx.push(t => { const p = easeInOut(clamp((t - D1 + 600) / 900)); if (p <= 0) return; fin.style.transformOrigin = '50% 100%'; fin.style.transform = `perspective(1600px) translate(${(-p * 400).toFixed(1)}px,${(p * 200).toFixed(1)}px) rotateX(${(p * 75).toFixed(1)}deg) scale(${lerp(1, 1.6, p).toFixed(3)})`; fin.style.opacity = (1 - easeIn(p)).toFixed(3); });
    // 4e the sellers get a home 32000–42000
    const E0 = 32000 + SH3, E1 = 42000 + SH3;
    const pd = sc.add(at(browser('2026-portal-dashboard.jpg', 'portal.mrkoonapp.com — seller portal', 1500, 820), 210, 100)); sc.item(pd, E0 - 300, E1, { dy: 120, sc0: .9, din: 900, dout: 400, ease: easeOut }); pan(sc, pd, E0, E1, { s: 1, y: 0 }, { s: 1.05, y: -90 });
    [['2026-portal-add-product.jpg', 'portal — add product'], ['2026-portal-warehouses.jpg', 'portal — warehouses'], ['2026-portal-users-permissions.jpg', 'portal — users & permissions'], ['2026-portal-products.jpg', 'portal — products & inspections']].forEach(([n, u], i) => {
      const b = sc.add(at(browser(n, u, 1240, 680), 420 + i * 60, 220 + i * 50)); sc.item(b, E0 + 3600 + i * 1100, E1, { dy: 90, dx: 60, din: 600, dout: 400 }); pan(sc, b, E0 + 3600 + i * 1100, E1, { s: 1, y: 0 }, { s: 1.03, y: -50 });
    });
    const se = sc.add(h('scrim')); sc.item(se, E0, E1, { dy: 0, din: 600, dout: 300 });
    cap(sc, 'February 2026. The Seller Portal.', E0 + 700, E0 + 3600, { y: 800 });
    cap(sc, 'The seller’s own desk.', E0 + 1900, E0 + 3600, { y: 865, cls: 'sm' });
    // big feature stamps over the cascade (user: "highlight the seller features more with big fonts over the screen")
    const sd = sc.add(h('scrim dark')); sc.item(sd, E0 + 3600, E1, { dy: 0, din: 400, dout: 300 });
    const FEATS = [['01', 'Products', 'List a lot in one minute.'], ['02', 'Warehouses', 'Every site, every lot, one map.'], ['03', 'Team & permissions', 'Managers, inspectors, finance — each their own role.'], ['04', 'Inspections', 'Checked before the auction opens.'], ['05', 'AI tags every photo', 'AI writes the description.']];
    FEATS.forEach(([n, title, line], i) => {
      const s0 = E0 + 3600 + i * 1100, s1 = i < FEATS.length - 1 ? E0 + 3600 + (i + 1) * 1100 : E1;
      const st = sc.add(at(h('stamp', `<div class="n">${n} / 05</div><div class="t">${title}</div><div class="l">${line}</div>`), 0, 300, 1920));
      sc.fx.push(t => { const vis = t >= s0 && t < s1; st.style.visibility = vis ? 'visible' : 'hidden'; if (!vis) return; const a = easeOut(clamp((t - s0) / 320)), o = i < FEATS.length - 1 ? 1 : 1 - easeIn(clamp((t - s1 + 400) / 400)); st.style.opacity = (a * o).toFixed(3); st.style.transform = `scale(${lerp(1.18, 1, a).toFixed(4)})`; st.style.filter = `blur(${((1 - a) * 6).toFixed(1)}px)`; });
    });
    // 4f "Will you invest?" (SOUND) 42000–54000
    const F0 = 42000 + SH3, F1 = 54000 + SH3, FS = 9000;
    const sp = sc.add(at(clip('summit-panel-b', { fit: 'cover', fw: 1920, fh: 1070 }), 0, 0)); sp.classList.add('el'); sc.item(sp, F0, F0 + FS, { dy: 0, din: 1, dout: 1 }); play(sc, sp, F0, F0 + FS, { push: 1.1, hold: 7450 });
    letterbox(sc, F0, F1, 110);
    sub(sc, 'النهارده… أكتر من ستة آلاف وخمسمية شركة', '“Today… more than 6,500 companies.”', F0 + 600, F0 + 7300);
    const gs = sc.add(at(photo('greenshift-signing.jpg', 1920, 1080, { pos: '50% 45%' }), 0, 0)); sc.item(gs, F0 + FS, F1, { dy: 0, din: 1, dout: 1 }); kb(sc, gs, F0 + FS, F1, { s: 1.0 }, { s: 1.14 }, '50% 50%');
    const sfs = sc.add(h('scrim')); sc.item(sfs, F0 + 7000, F1, { dy: 0, din: 600, dout: 1 });
    cap(sc, 'GreenShift Summit, Cairo · October 2026.', F0 + 7500, F1, { y: 840 });
    cap(sc, '12 green scale-ups graduate. MRKOON is one of them.', F0 + 9200, F1, { y: 905, cls: 'sm' });
    // 4g the sign on the wall (ambient) 54000–57320
    const G0 = 54000 + SH3, G1 = 57320 + SH3;
    portraitBeat(sc, 'office-sign', G0, G1, { fh: 1000, push: 1.0 });
    cap(sc, 'Home.', G0 + 900, G1, { x: 260, y: 900, w: 1400, align: 'center', cls: 'big', per: 80 });
    leakAt(sc, G1 - 500, 1600, 0, true);
    // 4h hero — the tons, doubled companies 57320–66000
    const H0 = 57320 + SH3, H1 = 66000 + SH3;
    bgBlur(sc, 'cat-stainless-blur.jpg', H0 - 200, H1 + 800, .2);
    const ghost = sc.add(at(h(''), 0, 0, 1920, 1080)); GRID.forEach((n, i) => { const c = i % 6, r = Math.floor(i / 6); const p = phone(n, 200, 430, true); at(p, 262 + c * 240, 80 + r * 470); ghost.appendChild(p); }); sc.item(ghost, H0, H1 + 800, { dy: 0, din: 900 }); ghost.style.opacity = 0; sc.fx.push(t => { ghost.style.opacity = (.08 * win(t, H0, H1 + 800, 900, 500)).toFixed(3); });
    hero(sc, { n: 20000, pre: '~', unit: 'tons' }, 96, 200, H0 + 200, H1 + 800);
    sentence(sc, '~20,000 tons in 2026 — <b>35 companies selling, up from 15</b>.', 96, 540, 1700, H0 + 1700, H1 + 800);
    board(sc, 'SINCE LAUNCH · END OF 2026', ['~9.3K buyers', '~2.1K sellers', '~1.5K products', '~820 auctions run', '~8.7K payouts handled', '~43K tons', '35 companies selling', '~290 auctions sold', '≈ 5,500 cars off the road', ['2 countries · Egypt & Saudi Arabia', true]], 96, 680, H0 + 2400, H1 + 800, { step: 120 });
  }, '2026', 'over', 1200);

  // ======================================================================
  // SCENE 5 — three years in (18 s)
  // ======================================================================
  Scene('totals', 18000, sc => {
    const ow = sc.add(at(clip('ops-walk', { fit: 'cover', fw: 1920, fh: 1080 }), 0, 0)); ow.classList.add('el'); ow._fg.style.filter = 'grayscale(1) brightness(.5)'; sc.item(ow, 0, 4000, { dy: 0, din: 600, dout: 400 }); play(sc, ow, 0, 4000, {});
    const ol = sc.add(at(clip('ops-load', { fit: 'cover', fw: 1920, fh: 1080 }), 0, 0)); ol.classList.add('el'); ol._fg.style.filter = 'grayscale(1) brightness(.5)'; sc.item(ol, 4000, 10000, { dy: 0, din: 400, dout: 600 }); play(sc, ol, 4000, 10000, {});
    sc.fx.push(t => { ow.style.opacity = (parseFloat(ow.style.opacity || 1) * .35).toFixed(3); ol.style.opacity = (parseFloat(ol.style.opacity || 1) * .35).toFixed(3); });
    const M = [['saudi-vest.jpg', 10000]];
    M.forEach(([n, s], i) => { const p = sc.add(at(photo(n, 1920, 1080, { filter: 'grayscale(1) brightness(.5)', pos: '50% 30%' }), 0, 0)); p.style.opacity = 0; sc.fx.push(t => { const a = .25 * win(t, s, 18000, 1200, 1000); p.style.opacity = a.toFixed(3); p.style.visibility = a > 0 ? 'visible' : 'hidden'; }); kb(sc, p, s, s + 7000, { s: 1.05 }, { s: 1.15 }); });
    const A0 = 0, A1 = 9000;
    cap(sc, 'Three years in', A0 + 200, A1, { y: 150, cls: 'ey', per: 40 });
    hero(sc, { n: 43000, pre: '+', unit: 'tons' }, 96, 220, A0 + 300, A1);
    sentence(sc, '+43,000 tons of scrap found a new life.', 96, 570, 1400, A0 + 1700, A1);
    chips(sc, ['+9.3K buyers', '+2.1K sellers', '+1.5K products listed', '+8.7K payouts handled'], 96, 700, 1700, A0 + 2500, A1, {});
    const B0 = 9000, B1 = 18000;
    hero(sc, { n: 5500, pre: '≈ ', unit: 'cars', raw: true }, 96, 160, B0 + 100, B1);
    sentence(sc, '≈ 5,500 cars off the road for a year.', 96, 500, 1000, B0 + 1500, B1);
    const ft = sc.add(at(h('foot', '+25K t CO₂ · 4.6 t CO₂ per car per year (US EPA)'), 96, 580)); sc.item(ft, B0 + 2600, B1, { dy: 10 });
    chips(sc, ['Website → app → seller portal', 'Egypt → Saudi Arabia', '35 companies selling'], 96, 660, 1000, B0 + 3200, B1, {});
    const cars = sc.add(at(h('cars'), 1000, 180, 820)); cars.style.color = 'var(--green)'; cars.style.width = '820px';
    const icons = []; for (let i = 0; i < 100; i++) { cars.insertAdjacentHTML('beforeend', CARSVG); } Array.from(cars.children).forEach(c => icons.push(c));
    sc.item(cars, B0 + 200, B1 + 600, { dy: 0, din: 300, dout: 1 });
    sc.fx.push(t => { const p = clamp((t - B0 - 500) / 2600), rise = clamp((t - 16000) / 2000); icons.forEach((ic, i) => { const q = clamp((p * 112 - i) / 12); const up = easeIn(clamp((rise * 1.6 - nz(i) * .6))); ic.style.opacity = (0.12 + 0.88 * q) * (1 - up); ic.style.transform = `translateY(${(-up * (200 + nz(i + 9) * 300)).toFixed(1)}px) scale(${(0.6 + 0.4 * easeOut(q)).toFixed(3)})`; }); });
    leakAt(sc, 16300, 2600, 200, true);
  }, 'all', 'fade', 800);

  // ======================================================================
  // SCENE 6 — 2027 (46 s)
  // ======================================================================
  Scene('y2027', 54100, sc => {
    sc.add(h('tint'));
    stamp(sc, '2027 →', 0, 3600, { green: true, line: '2027 → · <b>From an auction to a scrap-management ERP</b>', biz: 'Not just where scrap is sold — where every seller runs the whole scrap flow, with AI in every step.' });
    // 6a what everyone knows 3600–8000
    const A0 = 3600, A1 = 8000;
    const ph = sc.add(at(phone('app-2026-live-final30.jpg', 300), 810, 230)); sc.item(ph, A0 - 400, A1 + 300, { dy: 40, din: 900, dout: 300 });
    sc.fx.push(t => { const p = clamp((t - A0 + 400) / 1000); ph.style.transform += ` perspective(1400px) rotateY(${(sn(t, .12) * 22).toFixed(1)}deg) scale(${lerp(.8, 1, p).toFixed(3)})`; });
    cap(sc, 'Everyone knows MRKOON as an auction.', A0 + 300, A1, { x: 260, y: 900, w: 1400, align: 'center' });
    cap(sc, 'That was the first step.', A0 + 2500, A1, { x: 260, y: 965, w: 1400, align: 'center', cls: 'sm', color: '#bff0c9' });
    leakAt(sc, A1 - 300, 1400, 0, true); flashAt(sc, A1, 60);
    // 6a2 (rev 4f) the definition, spoken on stage in Saudi Arabia (SOUND) 8000–16100
    const SH4 = 8100, W0 = 8000, W1 = 16100;
    portraitBeat(sc, 'what-is-mrkoon', W0, W1, { fh: 1000, push: 1.06, din: 200, dout: 300 });
    cap(sc, 'Asharqia Chamber, Saudi Arabia · 2026', W0 + 400, W1, { x: 96, y: 130, cls: 'ey', per: 20 });
    sub(sc, 'ومن هنا عملنا مركون — end-to-end سكراب مانجمنت بلاتفورم', '“That’s why we built MRKOON: an end-to-end scrap-management platform.”', W0 + 100, W0 + 5100);
    sub(sc, 'عندنا فول داشبورد للسيلر، اللي هو صاحب المصنع', '“A full dashboard for the seller — the factory owner.”', W0 + 5100, W1 - 200);
    flashAt(sc, W1, 60);
    // 6b one button 8000–16000 (+SH4)
    const B0 = 8000 + SH4, B1 = 16000 + SH4;
    const ad = sc.add(at(browser('2026-admin-home-new.jpg', 'admin.mrkoonapp.com — home', 1600, 900), 160, 90)); sc.item(ad, B0, B1, { dy: 0, din: 300, dout: 400 }); ad._img.style.filter = 'blur(3px) brightness(.7)';
    sc.fx.push(t => { const p = easeInOut(clamp((t - B0) / (B1 - B0))); ad.style.transform += ` perspective(2000px) rotateX(${lerp(14, 6, p).toFixed(1)}deg) scale(${lerp(.82, .98, p).toFixed(3)})`; ad._img.style.transform = `translateY(${(-p * 100).toFixed(1)}px)`; });
    const btn = sc.add(at(h('btnbig', 'START'), 850, 430)); sc.item(btn, B0 + 900, B1, { dy: 0, sc0: .5, din: 700, dout: 300 });
    const rg = sc.add(at(h('ring'), 850, 430, 220, 220));
    sc.fx.push(t => { const tt = t - B0 - 900; const beat = tt < 0 ? 0 : (tt % 1400) / 1400; const vis = tt >= 0 && t < B1 ? 1 : 0; rg.style.visibility = vis ? 'visible' : 'hidden'; rg.style.opacity = (vis * (1 - beat)).toFixed(3); rg.style.transform = `scale(${(1 + beat * 1.4).toFixed(3)})`; btn.style.transform += ` scale(${(1 + .05 * Math.pow(1 - beat, 3)).toFixed(3)})`; const burst = easeIn(clamp((t - B1 + 500) / 500)); if (burst > 0) { btn.style.transform += ` scale(${(1 + burst * 9).toFixed(2)})`; btn.style.opacity = (1 - burst).toFixed(3); } });
    cap(sc, 'One button starts it.', B0 + 1600, B1, { x: 260, y: 900, w: 1400, align: 'center' });
    cap(sc, 'The system finishes every step.', B0 + 4200, B1, { x: 260, y: 965, w: 1400, align: 'center', cls: 'sm' });
    // 6c modules 16000–30000
    const C0 = 16000 + SH4, C1 = 30000 + SH4;
    // user (rev 4c): no screenshots here — words only, the full cycle
    const MODS = ['List product', 'AI detection', 'Pricing engine', 'Live inspections', 'In-app calls', 'Live bidding', 'Automated notifications', 'Dashboard control', 'Smart tracking', 'Trucks & weights', 'Secure payouts', 'CO₂ certificates', 'Helpful reporting', 'Team & roles'];
    const cx = 960, cy = 505, rx = 720, ry = 400; const cards = [], spokes = [];
    const hub = sc.add(at(logo('mark', 'green'), 960 - 70, 520 - 45, 140, 90)); sc.item(hub, C0 + 200, C1, { dy: 0, sc0: .6, din: 800 });
    MODS.forEach((lab, i) => {
      const spk = sc.add(h('spoke')); spokes.push(spk);
      const w = sc.add(h('wordwrap')); const c = h('wordcard', `<span class="k">${String(i + 1).padStart(2, '0')}</span>${lab}`); w.appendChild(c); cards.push(w); c.classList.add('el');
      sc.item(c, C0 + 600 + i * 850, C1, { dy: 0, sc0: .5, din: 600, dout: 400 });
    });
    sc.fx.push(t => { const rot = (t - C0) / 1000 * 0.05, flat = easeInOut(clamp((t - C1 + 900) / 900)); MODS.forEach((_, i) => { const a = -Math.PI / 2 + i * (Math.PI * 2 / MODS.length) + rot, rr = i % 2 ? .64 : 1; const x = cx + Math.cos(a) * rx * rr * (1 - flat * .6), y = cy + Math.sin(a) * ry * rr * (1 - flat); cards[i].style.left = x + 'px'; cards[i].style.top = y + 'px'; const sp = spokes[i], len = Math.hypot(x - cx, y - cy) - 40, p = prog(t, C0 + 500 + i * 850, 600); sp.style.width = Math.max(0, len * p) + 'px'; sp.style.transform = `rotate(${Math.atan2(y - cy, x - cx)}rad)`; sp.style.opacity = (p * clamp((C1 - 400 - t) / 400) * (1 - flat)).toFixed(3); }); });
    ['From the first photo to the last payout.', 'List. Price. Inspect. Call. Bid.', 'Notify everyone. Track. Weigh. Pay. Report.', 'The full cycle. One platform.'].forEach((s, i) => cap(sc, s, C0 + 1200 + i * 3000, i === 3 ? C1 : C0 + 1200 + (i + 1) * 3000, { x: 260, y: 960, w: 1400, align: 'center', cls: i === 3 ? '' : 'sm', per: 30 }));
    // 6d — new year, new shape, full business: it starts with our own website (dramatic, full colour; user rev 4c)
    const D0 = 30000 + SH4, D1 = 38000 + SH4;
    cap(sc, 'New year. New shape.', D0 + 200, D0 + 2200, { x: 260, y: 430, w: 1400, align: 'center', cls: 'big', per: 40 });
    cap(sc, 'A full business.', D0 + 1300, D0 + 2200, { x: 260, y: 520, w: 1400, align: 'center', cls: 'big', color: '#bff0c9', per: 40 });
    const pane = h('device browser'); pane.style.width = '1500px'; pane.style.height = '1008px'; pane.innerHTML = `<div class="bar"><i></i><i></i><i></i><span>mrkoonapp.com — follow the journey of every ton</span></div><div class="screen"><img src="assets/web-scroll/f0180.jpg" decoding="sync"></div>`;
    const pim = pane.querySelector('img'); DYN.push(pim);
    sc.add(at(pane, 210, 60)); pane.classList.add('el');
    sc.fx.push(t => {
      const i = clamp(150 + Math.floor((t - D0 - 2200) * 15 / 1000), 150, 260); const s = `assets/web-scroll/f${String(i).padStart(4, '0')}.jpg`; if (!pim.src.endsWith(s)) pim.src = s;
      const on = t >= D0 + 2200 && t < D1; pane.style.visibility = on ? 'visible' : 'hidden'; if (!on) return;
      const p = easeOut(clamp((t - D0 - 2200) / 700)), out = easeIn(clamp((t - D1 + 400) / 400));
      pane.style.transformOrigin = '50% 50%'; pane.style.transform = `perspective(2000px) translateY(${((1 - p) * 140).toFixed(1)}px) rotateX(${((1 - p) * 18).toFixed(1)}deg) scale(${lerp(1.35, 1, p).toFixed(3)})`; pane.style.opacity = (p * (1 - out)).toFixed(3);
      pane.style.boxShadow = `0 0 ${Math.round(120 * p)}px rgba(74,185,105,${(.45 * p).toFixed(2)})`;
      mx('flash', t >= D0 + 2200 && t < D0 + 2600 ? 1 - (t - D0 - 2200) / 400 : 0);
    });
    const sd = sc.add(h('scrim')); sd.style.height = '300px'; sc.item(sd, D0 + 3200, D1, { dy: 0, din: 600, dout: 300 });
    cap(sc, 'It starts with our own website.', D0 + 3400, D1, { y: 880, cls: 'big' });
    cap(sc, 'From the warehouse gate to the recycler’s scale. Every ton, digitised.', D0 + 5200, D1, { y: 965, cls: 'sm', color: '#bff0c9' });
    // 6e the mirror returns 38000–46000
    const E0 = 38000 + SH4, E1 = 46000 + SH4;
    const L = sc.add(at(photo('sharktank-02.jpg', 960, 1080, { filter: 'grayscale(1) contrast(1.1) brightness(.5)' }), 0, 0)); sc.item(L, E0, E1, { dy: 0, din: 500, dout: 1 }); kb(sc, L, E0, E1, { s: 1.1 }, { s: 1.2 }, '50% 40%');
    const Rr = sc.add(at(h('', '', { background: 'linear-gradient(180deg,#0e2418,#0b0f0e)' }), 960, 0, 960, 1080)); sc.item(Rr, E0, E1, { dy: 0, din: 500, dout: 1 });
    const dv = sc.add(h('divider')); sc.fx.push(t => { const p = easeInOut(clamp((t - E0 - 3500) / 2500)); const x = lerp(960, 96, p); dv.style.left = x + 'px'; dv.style.opacity = win(t, E0, E1, 400, 1); Rr.style.left = x + 'px'; Rr.style.width = (1920 - x) + 'px'; L.style.width = x + 'px'; });
    cap(sc, '2024 · An online auction intermediary for scrap and surplus.', E0 + 600, E0 + 3800, { x: 96, y: 140, w: 800, cls: 'sm' });
    cap(sc, '2027 → · A full scrap-management ERP for every seller and buyer.', E0 + 3800, E1, { x: 200, y: 400, w: 1500, cls: 'big', per: 30 });
    cap(sc, 'Ambitious. Still vague on purpose. Already being built.', E0 + 6000, E1, { x: 200, y: 560, w: 1500, cls: 'sm', color: '#bff0c9' });
    sc.fx.push(t => mx('flash', easeIn(clamp((t - E1 + 500) / 500))));
  }, '2027', 'fade', 600);

  // ======================================================================
  // SCENE 7 — today: the new website + outro (26 s)
  // ======================================================================
  Scene('today', 26000, sc => {
    sc.fx.push(t => mx('flash', 1 - clamp(t / 500)));
    const A0 = 0, A1 = 16000;
    const ws = h('device browser'); ws.style.width = '1400px'; ws.style.height = '944px'; ws.innerHTML = `<div class="bar"><i></i><i></i><i></i><span>mrkoonapp.com</span></div><div class="screen"><img src="assets/web-scroll/f0030.jpg" decoding="sync"></div>`;
    const wim = ws.querySelector('img'); DYN.push(wim); sc.add(at(ws, 260, 50)); ws.classList.add('el');
    sc.fx.push(t => { const i = clamp(30 + Math.floor((t - A0) * 37.5 / 1000), 30, 455); const s = `assets/web-scroll/f${String(i).padStart(4, '0')}.jpg`; if (!wim.src.endsWith(s)) wim.src = s; const tilt = easeInOut(clamp((t - 11500) / 1200)), out = easeIn(clamp((t - A1 + 900) / 900)); ws.style.transformOrigin = '50% 50%'; ws.style.transform = `perspective(2200px) translate(${(-tilt * 330).toFixed(1)}px,${(tilt * 20).toFixed(1)}px) rotateY(${(tilt * 16).toFixed(1)}deg) scale(${(lerp(1, .78, tilt) * lerp(1, .6, out)).toFixed(3)})`; ws.style.opacity = (1 - out).toFixed(3); ws.style.visibility = t < A1 ? 'visible' : 'hidden'; });
    [['app-2026-live-final30.jpg', 1290, 150, 300], ['app-2026-home.jpg', 1560, 110, 320], ['app-2026-product.jpg', 1430, 420, 280]].forEach(([n, x, y, w], i) => { const p = sc.add(at(phone(n, w), x, y)); sc.item(p, 12000 + i * 350, A1, { dy: 500, din: 900, dout: 800, ease: easeInOut, dyo: -200 }); });
    const sw = sc.add(h('scrim')); sc.item(sw, A0, A1, { dy: 0, din: 600, dout: 500 });
    cap(sc, 'Today. A new website for companies and traders.', A0 + 1500, A1, { y: 850 });
    cap(sc, 'Egypt · Saudi Arabia · Arabic and English.', A0 + 5000, A1, { y: 915, cls: 'sm' });
    cap(sc, 'mrkoonapp.com', A0 + 9000, A1, { y: 975, cls: 'ey', per: 40 });
    // outro
    const B0 = 16000, B1 = 26000;
    const glow = sc.add(at(h('', '', { borderRadius: '50%', background: 'radial-gradient(circle,rgba(74,185,105,.28),rgba(74,185,105,0) 65%)' }), 560, 60, 800, 800)); sc.item(glow, B0, B1, { dy: 0, sc0: .7, din: 1800, dout: 900 });
    const lg = sc.add(at(logo('word', 'green'), 560, 300, 800, 200)); sc.item(lg, B0 + 500, B1, { dy: 0, sc0: .94, din: 1200, dout: 900 });
    cap(sc, 'Digitising scrap, end to end.', B0 + 1800, B1, { x: 260, y: 560, w: 1400, align: 'center', cls: 'big', per: 34 });
    cap(sc, 'mrkoonapp.com · Egypt · Saudi Arabia', B0 + 3600, B1, { x: 260, y: 680, w: 1400, align: 'center', cls: 'ey', per: 24 });
    credit(sc, 'Photos: Shark Tank Egypt / CBC · Forbes Middle East · A Ventures', B0 + 5000, B0 + 9000, 260, 980).style.cssText += 'width:1400px;text-align:center';
    leakAt(sc, B0 + 900, 2600, 300, true);
  }, null, 'cut', 0);

  // ---------- global timeline ----------
  let acc = 0;
  for (const s of scenes) { s.start = acc - s.xin; if (s.start < 0) s.start = 0; s.end = s.start + s.dur; acc = s.end; }
  const TOTAL = scenes[scenes.length - 1].end;
  window.TIMELINE = { total: TOTAL, scenes: scenes.map(s => ({ id: s.id, start: s.start, end: s.end })) };
  const S = Object.fromEntries(scenes.map(s => [s.id, s.start]));
  // audio cues (absolute ms): where each clip plays with sound
  window.CUES = [
    { clip: 'office-talk-b', dst: S.y2024 + 2000 }, { clip: 'stage-chosen-b', dst: S.y2024 + 14500 },
    { clip: 'first-auction-a', dst: S.y2024 + 20500 }, { clip: 'first-auction-b', dst: S.y2024 + 26500 },
    { clip: 'first-inspection', dst: S.y2025 + 39600 }, { clip: 'cofounder-turning', dst: S.y2025 + 7000 }, { clip: 'cofounder-6000', dst: S.y2025 + 15200 }, { clip: 'launch-countdown', dst: S.y2025 + 30100 }, { clip: 'launch-cheer', dst: S.y2025 + 33100 }, { clip: 'shark-handshake', dst: S.open + 20500 }, { clip: 'mega-capacity', dst: S.y2026 + 24000 + 25000 }, { clip: 'what-is-mrkoon', dst: S.y2027 + 8000 }, { clip: 'summit-panel-b', dst: S.y2026 + 76000 }, { clip: 'office-sign', dst: S.y2026 + 88000 },
    { clip: 'tick', dst: S.y2026 + 58300 }, { clip: 'ping', dst: S.y2026 + 26000 }, { clip: 'noise', dst: 0 },
  ];

  const glowA = document.getElementById('glowA'), glowB = document.getElementById('glowB'), fade = document.getElementById('fade');
  const rail = document.getElementById('rail'), railYears = Array.from(rail.querySelectorAll('.ry')), railLines = Array.from(rail.querySelectorAll('.rl b'));
  const YEARS = ['2024', '2025', '2026', '2027'];
  const E = id => document.getElementById(id);
  const ovEl = { flash: E('flash'), leak: E('leak'), leakg: E('leakg'), boxT: E('boxT'), boxB: E('boxB'), stat: E('static'), scan: E('scan'), vig2: E('vig2'), grain: E('grain'), tears: [E('tear1'), E('tear2'), E('tear3')] };
  window.seek = function (t) {
    t = clamp(t, 0, TOTAL);
    ovReset();
    const ga = t / 1000;
    glowA.style.transform = `translate(${(300 + Math.sin(ga * 0.11) * 260).toFixed(1)}px,${(-500 + Math.cos(ga * 0.09) * 180).toFixed(1)}px)`;
    glowB.style.transform = `translate(${(900 + Math.cos(ga * 0.07) * 300).toFixed(1)}px,${(200 + Math.sin(ga * 0.08) * 160).toFixed(1)}px)`;
    let active = null, railA = 0;
    scenes.forEach((s, i) => {
      const nxt = scenes[i + 1];
      const visibleUntil = nxt && nxt.enter === 'over' ? nxt.start + nxt.xin : s.end;
      if (t < s.start || t > visibleUntil + 50) { s.root.style.display = 'none'; return; }
      s.root.style.display = 'block'; s.root.style.zIndex = 10 + i;
      let ai = 1;
      if (s.enter === 'fade' && s.xin) ai = easeInOut(clamp((t - s.start) / s.xin));
      let ao = 1;
      if (nxt && nxt.enter === 'fade' && nxt.xin) ao = 1 - easeInOut(clamp((t - nxt.start) / nxt.xin));
      s.root.style.opacity = (ai * ao).toFixed(3);
      if (s.enter === 'wipe' && s.xin) { const p = clamp((t - s.start) / s.xin); const deg = p * 360; s.root.style.webkitMaskImage = s.root.style.maskImage = p < 1 ? `conic-gradient(from 0deg at 50% 50%, #000 ${deg}deg, transparent ${deg + .5}deg)` : 'none'; } else { s.root.style.maskImage = s.root.style.webkitMaskImage = 'none'; }
      s.update(t - s.start);
      if (s.railYear) { const a = ai * ao; if (a > railA) { railA = a; active = s; } }
    });
    rail.style.opacity = (railA * .9).toFixed(3);
    if (active) {
      const ry = active.railYear, idx = ry === 'all' ? 2 : YEARS.indexOf(ry);
      railYears.forEach((el, i) => { el.className = 'ry' + (ry === 'all' ? (i <= 2 ? ' on' : '') : (i < idx ? ' done' : i === idx ? ' on' : '')); });
      const lp = clamp((t - active.start) / (active.end - active.start));
      railLines.forEach((b, i) => { b.style.transform = `scaleX(${(i < idx ? 1 : i === idx ? (ry === 'all' ? 1 : lp) : 0).toFixed(3)})`; });
    }
    // apply global overlays
    ovEl.flash.style.opacity = clamp(OV.flash).toFixed(3);
    ovEl.leak.style.opacity = (clamp(OV.leak) * .72).toFixed(3); ovEl.leak.style.transform = `translate(${OV.leakX}px,0) rotate(${(sn(t, .05) * 8).toFixed(1)}deg) scale(${(1.1 + .2 * sn(t, .08)).toFixed(3)})`;
    ovEl.leakg.style.opacity = (clamp(OV.leakG) * .75).toFixed(3); ovEl.leakg.style.transform = `translate(${OV.leakX}px,0) rotate(${(sn(t, .04) * 10).toFixed(1)}deg) scale(${(1.1 + .2 * sn(t, .07)).toFixed(3)})`;
    ovEl.boxT.style.height = ovEl.boxB.style.height = Math.round(OV.box) + 'px';
    ovEl.stat.style.opacity = clamp(OV.stat).toFixed(3); ovEl.stat.style.transform = `translate(${(nz(Math.floor(t / 33)) * 280 - 140).toFixed(0)}px,${(nz(Math.floor(t / 33) + 7) * 280 - 140).toFixed(0)}px)`;
    ovEl.scan.style.opacity = clamp(OV.scan).toFixed(3); ovEl.scan.style.transform = `translateY(${(Math.floor(t / 33) % 5)}px)`;
    ovEl.tears.forEach((el, i) => { const on = OV.tear > 0 && nz(Math.floor(t / 66) + i * 13) < OV.tear * .5; el.style.opacity = on ? (.4 + .5 * nz(t + i)).toFixed(2) : '0'; el.style.top = Math.round(nz(Math.floor(t / 66) + i * 31) * 1080) + 'px'; el.style.height = Math.round(2 + nz(i + Math.floor(t / 66)) * 10) + 'px'; el.style.transform = `translateX(${((nz(Math.floor(t / 33) + i) - .5) * 60).toFixed(0)}px)`; });
    ovEl.vig2.style.opacity = clamp(OV.vig).toFixed(3);
    ovEl.grain.style.opacity = OV.grain.toFixed(3); ovEl.grain.style.transform = `translate(${(nz(Math.floor(t / 33) + 1) * 240 - 120).toFixed(0)}px,${(nz(Math.floor(t / 33) + 2) * 240 - 120).toFixed(0)}px)`;
    fade.style.opacity = Math.max(OV.black, 1 - clamp(t / 600), clamp((t - (TOTAL - 1500)) / 1500)).toFixed(3);
  };

  const qs = new URLSearchParams(location.search);
  const scale = parseFloat(qs.get('scale') || '1');
  if (scale !== 1) { document.getElementById('stage').style.transform = `scale(${scale})`; document.body.style.width = (1920 * scale) + 'px'; document.body.style.height = (1080 * scale) + 'px'; }

  window.__ready = (async () => {
    await document.fonts.ready;
    await Promise.all(['400 20px Inter', '600 20px Inter', '700 20px Inter', '800 20px Inter', '900 20px Inter', '700 20px Tajawal'].map(f => document.fonts.load(f)));
    const imgs = Array.from(document.images);
    await Promise.all(imgs.map(im => im.complete ? null : new Promise(r => { im.onload = im.onerror = r; })));
    return true;
  })();
  window.seek(parseFloat(qs.get('t') || '0'));
})();
