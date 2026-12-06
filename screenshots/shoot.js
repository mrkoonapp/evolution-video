// Generic Playwright shooter. Usage: node shoot.js plan.json
// plan: { viewport:{width,height}, scale, storageState?, mobile?, shots:[{url,out,wait?,waitSelector?,click?[],fill?[],scroll?,full?,eval?,hideSelectors?[]}] }
const { chromium } = require('/Users/husseinsalah/Desktop/work/MRKOON/mrkoon-seller-automation/node_modules/playwright');
const fs = require('fs');
(async () => {
  const plan = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: plan.viewport || { width: 1440, height: 900 },
    deviceScaleFactor: plan.scale || 2,
    isMobile: !!plan.mobile, hasTouch: !!plan.mobile,
    storageState: plan.storageState || undefined,
    locale: plan.locale || 'en-US',
    userAgent: plan.mobile ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' : undefined,
  });
  if (plan.cookies) await ctx.addCookies(plan.cookies);
  if (plan.initScript) await ctx.addInitScript(plan.initScript);
  const page = await ctx.newPage();
  if (plan.log) page.on('pageerror', e => console.log('[pageerror]', String(e.stack||e).slice(0, plan.conLen||300)));
  page.on('console', m => { if (plan.log && (m.type() === 'error' || plan.logAll)) console.log('[console]', m.text().slice(0, plan.conLen||200)); });
  if (plan.netlog) page.on('response', async r => { const u = r.url(); if (/markoontest|mrkoonapp|\/api/.test(u) && !/\.(png|jpg|jpeg|webp|svg|js|css|woff)/.test(u)) { let body=''; try { if (plan.netbody && (r.status()>=400 || new RegExp(plan.netbody).test(u))) body = (await r.text()).slice(0, plan.bodyLen||400); } catch(e){} console.log('[net]', r.status(), u.slice(0,160), body); } });
  if (plan.localizeApi) {
    const LK = new Set(['en','ar','ar-EG','ar-SA','fr']);
    const pick = plan.lang || 'ar';
    const flat = (v) => {
      if (Array.isArray(v)) return v.map(flat);
      if (v && typeof v === 'object') {
        const keys = Object.keys(v);
        if (keys.length && keys.every(k => LK.has(k))) return v[pick] ?? v['ar'] ?? v['en'] ?? v[keys[0]];
        const o = {}; for (const k of keys) { let val = v[k]; if (val === null && plan.nullStubs && k in plan.nullStubs) val = plan.nullStubs[k]; o[k] = flat(val); } return o;
      }
      return v;
    };
    await ctx.route(plan.localizeApi, async route => {
      try {
        let url = route.request().url(); for (const [a,b] of (plan.rewrite||[])) url = url.replace(a,b);
        const headers = Object.assign({}, route.request().headers()); if (plan.authHeader) headers['authorization'] = plan.authHeader;
        const resp = await route.fetch({ url, headers });
        const ct = resp.headers()['content-type'] || '';
        if (!ct.includes('json')) return route.fulfill({ response: resp });
        const json = await resp.json();
        return route.fulfill({ response: resp, json: flat(json) });
      } catch (e) { return route.continue(); }
    });
  }
  for (const f of plan.fulfill || []) {
    const body = require('fs').readFileSync(f.file, 'utf8');
    await ctx.route(f.url, route => route.fulfill({ status: 200, contentType: 'application/json', body }));
  }
  for (const s of plan.shots) {
    try {
      if (s.url) await page.goto(s.url, { waitUntil: 'domcontentloaded', timeout: 60000 });
      if (s.waitSelector) await page.waitForSelector(s.waitSelector, { timeout: s.selTimeout || 30000 }).catch(e => console.log('waitSelector miss', s.out));
      for (const f of s.fill || []) await page.fill(f[0], f[1]);
      for (const c of s.click || []) { try { await page.click(c, { timeout: 8000 }); } catch (e) { console.log('click miss', c); } await page.waitForTimeout(800); }
      if (s.focus) { try { await page.click(s.focus, { timeout: 10000 }); } catch (e) { console.log('focus miss', s.focus); } }
      if (s.type) { await page.keyboard.type(s.type, { delay: 120 }); await page.waitForTimeout(1500); }
      if (s.eval) await page.evaluate(s.eval);
      if (s.dump) console.log('[dump]', JSON.stringify(await page.evaluate(s.dump)));
      if (s.scroll) { await page.evaluate(y => window.scrollTo(0, y), s.scroll); }
      await page.waitForTimeout(s.wait ?? 2500);
      for (const h of s.hideSelectors || []) await page.evaluate(sel => document.querySelectorAll(sel).forEach(e => e.style.display = 'none'), h);
      await page.screenshot({ path: s.out, fullPage: !!s.full });
      console.log('shot', s.out, page.url());
    } catch (e) { console.log('FAIL', s.out, e.message.slice(0, 200)); }
  }
  if (plan.saveState) await ctx.storageState({ path: plan.saveState });
  await browser.close();
})();
