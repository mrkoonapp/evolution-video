#!/usr/bin/env node
/* MRKOON evolution video renderer.
   Usage (node 22):
     node render.js --preview            # 960x540 @ 15 fps -> preview.mp4
     node render.js                      # 1920x1080 @ 30 fps -> MRKOON_Evolution_2024-2027.mp4
     node render.js --stills 5,20,45     # only capture frames at these seconds into stills/
     node render.js --cues               # fill dstStart in audio-cues.json from window.CUES, then: bash mux-audio.sh
   Options: --workers 4  --from 0 --to 999 (seconds)  --no-encode  --keep-frames
*/
const path = require('path');
const fs = require('fs');
const { spawnSync } = require('child_process');
// playwright: `npm install` in video/ (package.json) — falls back to the original machine's copy
const { chromium } = (() => { try { return require('playwright'); } catch (e) { return require('/Users/husseinsalah/Desktop/work/MRKOON/mrkoon-seller-automation/node_modules/playwright'); } })();

const FFMPEG = '/opt/homebrew/bin/ffmpeg';
const DIR = __dirname;
const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf('--' + name); return i >= 0 ? (args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true) : def; };
const PREVIEW = args.includes('--preview');
const SCALE = PREVIEW ? 0.5 : 1;
const FPS = PREVIEW ? 15 : 30;
const WORKERS = parseInt(opt('workers', '4'), 10);
const FROM = parseFloat(opt('from', '0'));
const TO = parseFloat(opt('to', '1e9'));
const STILLS = opt('stills', null);
const ENCODE = !args.includes('--no-encode');
const FRAMES = path.join(DIR, PREVIEW ? 'frames-preview' : 'frames');
const OUT = path.join(DIR, PREVIEW ? 'preview.mp4' : 'MRKOON_Evolution_2024-2027.mp4');

// regenerate numbers.js from the source of truth
fs.writeFileSync(path.join(DIR, 'numbers.js'), 'window.NUMBERS=' + fs.readFileSync(path.join(DIR, '..', 'data', 'numbers.json'), 'utf8').trim() + ';\n');
// regenerate clips.js (frame counts + pixel size of every JPEG frame sequence under assets/clips)
function jpegSize(file) {
  const b = fs.readFileSync(file); let i = 2;
  while (i < b.length) { if (b[i] !== 0xFF) { i++; continue; } const m = b[i + 1]; if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) }; i += 2 + b.readUInt16BE(i + 2); }
  return { w: 0, h: 0 };
}
const CLIPS = {};
const clipRoot = path.join(DIR, 'assets', 'clips');
for (const slug of fs.readdirSync(clipRoot).sort()) {
  const d = path.join(clipRoot, slug); if (!fs.statSync(d).isDirectory()) continue;
  const frames = fs.readdirSync(d).filter(f => /^f\d{4}\.jpg$/.test(f)).length; if (!frames) continue;
  CLIPS[slug] = Object.assign({ frames, fps: 30 }, jpegSize(path.join(d, 'f0001.jpg')));
}
fs.writeFileSync(path.join(DIR, 'clips.js'), 'window.CLIPS=' + JSON.stringify(CLIPS) + ';\n');
console.log('clips:', Object.entries(CLIPS).map(([k, v]) => `${k} ${v.frames}f ${v.w}x${v.h}`).join(' | '));

async function openPage(browser) {
  const page = await browser.newPage({ viewport: { width: Math.round(1920 * SCALE), height: Math.round(1080 * SCALE) }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(DIR, 'index.html') + '?scale=' + SCALE, { waitUntil: 'load' });
  await page.evaluate(() => window.__ready);
  await page.waitForTimeout(300);
  return page;
}

(async () => {
  const browser = await chromium.launch({ args: ['--disable-gpu-vsync', '--font-render-hinting=none', '--hide-scrollbars'] });
  const probe = await openPage(browser);
  const tl = await probe.evaluate(() => window.TIMELINE);
  console.log('timeline (s):', tl.scenes.map(s => `${s.id} ${(s.start / 1000).toFixed(1)}–${(s.end / 1000).toFixed(1)}`).join(' | '), 'total', (tl.total / 1000).toFixed(1));

  if (args.includes('--cues')) {
    // fill dstStart in audio-cues.json from the timeline (window.CUES = [{clip, dst(ms)}])
    const cues = await probe.evaluate(() => window.CUES || []);
    const file = path.join(DIR, 'audio-cues.json');
    const list = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const c of list) { const hit = cues.find(x => x.clip === c.clip); c.dstStart = hit ? Math.round(hit.dst) / 1000 : null; }
    for (const c of cues) if (!list.find(x => x.clip === c.clip)) console.log('cue without audio entry:', c.clip);
    fs.writeFileSync(file, JSON.stringify(list, null, 1) + '\n');
    console.log('audio cues:', list.map(c => `${c.clip}@${c.dstStart}`).join(' '));
    await browser.close(); return;
  }
  if (STILLS) {
    const dir = path.join(DIR, 'stills'); fs.mkdirSync(dir, { recursive: true });
    for (const s of String(STILLS).split(',')) {
      const t = parseFloat(s) * 1000;
      await probe.evaluate(t => window.seek(t), t);
      await probe.evaluate(() => window.__frameReady ? window.__frameReady() : true);
      await probe.screenshot({ path: path.join(dir, `t${s}.jpg`), type: 'jpeg', quality: 90, animations: 'disabled', caret: 'hide' });
      console.log('still', s);
    }
    await browser.close(); return;
  }

  const totalMs = Math.min(tl.total, TO * 1000);
  const first = Math.floor(FROM * FPS);
  const last = Math.ceil(totalMs / 1000 * FPS); // exclusive
  fs.rmSync(FRAMES, { recursive: true, force: true }); fs.mkdirSync(FRAMES, { recursive: true });
  console.log(`rendering frames ${first}..${last - 1} @ ${FPS} fps, scale ${SCALE}, workers ${WORKERS}`);
  const t0 = Date.now();
  let done = 0;
  const pages = [probe];
  for (let i = 1; i < WORKERS; i++) pages.push(await openPage(browser));
  const chunk = Math.ceil((last - first) / WORKERS);
  await Promise.all(pages.map(async (page, w) => {
    const a = first + w * chunk, b = Math.min(last, a + chunk);
    for (let f = a; f < b; f++) {
      await page.evaluate(t => window.seek(t), f * 1000 / FPS);
      await page.evaluate(() => window.__frameReady ? window.__frameReady() : true);
      await page.screenshot({ path: path.join(FRAMES, `f${String(f).padStart(5, '0')}.jpg`), type: 'jpeg', quality: PREVIEW ? 85 : 95, animations: 'disabled', caret: 'hide' });
      done++;
      if (done % 150 === 0) console.log(`  ${done}/${last - first} frames, ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
  }));
  await browser.close();
  console.log(`captured ${done} frames in ${((Date.now() - t0) / 1000).toFixed(0)}s`);

  if (ENCODE) {
    const ff = [
      '-y', '-framerate', String(FPS), '-start_number', String(first), '-i', path.join(FRAMES, 'f%05d.jpg'),
      '-vf', 'scale=in_range=full:out_range=limited', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-crf', PREVIEW ? '23' : '18', '-preset', PREVIEW ? 'fast' : 'slow',
      '-movflags', '+faststart', '-an', OUT,
    ];
    console.log('encoding ->', OUT);
    const r = spawnSync(FFMPEG, ff, { stdio: ['ignore', 'inherit', 'pipe'] });
    if (r.status !== 0) { console.error(r.stderr.toString().slice(-2000)); process.exit(1); }
    const probeOut = spawnSync('/opt/homebrew/bin/ffprobe', ['-v', 'error', '-show_entries', 'format=duration,size', '-of', 'default=nw=1', OUT]).stdout.toString();
    console.log(probeOut.trim());
    if (!args.includes('--keep-frames') && PREVIEW) fs.rmSync(FRAMES, { recursive: true, force: true });
  }
})().catch(e => { console.error(e); process.exit(1); });
