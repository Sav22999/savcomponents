/* Visual changes: every demo of the documentation, drawn by the newest released version (v/x.y.z) and by dist/, in the
   same browser, compared pixel by pixel. A demo that looks different fails, unless its component is listed for this
   version in tests/visual-changes.json (the changes that are meant). Pictures of what differs: tests/output/visual/.
   Comparing two versions in the same run, instead of keeping reference pictures, keeps fonts and anti-aliasing equal. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const demos = require('./demos.js');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(__dirname, 'output', 'visual');
const num = (v) => v.split('.').map(Number);
const older = (a, b) => { const x = num(a), y = num(b); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] < y[i]; return false; };
const version = fs.readFileSync(path.join(ROOT, 'dist', 'sav.js'), 'utf8').match(/version:\s*'([\d.]+)'/)[1];
// the newest release before the version in dist/ (after a release, dist/ equals the newest folder: the one before it)
const base = fs.readdirSync(path.join(ROOT, 'v')).filter((v) => /^\d+\.\d+\.\d+$/.test(v) && older(v, version)).sort((a, b) => (older(a, b) ? -1 : 1)).pop();
const meant = JSON.parse(fs.readFileSync(path.join(__dirname, 'visual-changes.json'), 'utf8'))[version] || [];

/** One picture per demo section: { title: base64 png } */
async function pictures(t, lib, html) {
  await t.mount(html, { lib, reducedMotion: 'reduce', settle: 400 });
  await t.page.evaluate(() => { document.documentElement.setAttribute('animation', 'off'); return document.fonts.ready; });
  await t.page.waitForLoadState('networkidle');
  await t.page.waitForTimeout(250);
  const out = {};
  for (const sec of await t.page.locator('section.demo-view').all()) {
    out[await sec.getAttribute('data-demo')] = (await sec.screenshot({ animations: 'disabled', caret: 'hide' })).toString('base64');
  }
  return out;
}

/** Share of pixels that differ (0…1), compared in the page with a canvas; 1 when the sizes differ */
const differ = (page, a, b) => page.evaluate(async ([a, b]) => {
  const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'data:image/png;base64,' + src; });
  const [x, y] = await Promise.all([load(a), load(b)]);
  if (x.width !== y.width || x.height !== y.height) return 1;
  const px = (img) => { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const g = c.getContext('2d'); g.drawImage(img, 0, 0); return g.getImageData(0, 0, c.width, c.height).data; };
  const p = px(x), q = px(y);
  let n = 0;
  for (let i = 0; i < p.length; i += 4) if (Math.abs(p[i] - q[i]) + Math.abs(p[i + 1] - q[i + 1]) + Math.abs(p[i + 2] - q[i + 2]) > 30) n++;
  return n / (p.length / 4);
}, [a, b]);

module.exports = !base ? [] : [{
  name: `visual: every demo, ${base} against dist/ (${version})`,
  async run(t) {
    await t.page.clock.setFixedTime(new Date('2026-06-15T10:30:00'));
    // demos that make up data with Math.random get the same numbers every time
    await t.page.addInitScript(() => { let s = 42; Math.random = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; });
    fs.rmSync(OUT, { recursive: true, force: true });
    const changed = [];
    for (const d of demos) {
      const before = await pictures(t, `v/${base}`, d.html);
      const after = await pictures(t, null, d.html);
      for (const [title, png] of Object.entries(after)) {
        const share = before[title] ? await differ(t.page, before[title], png) : 1;
        if (share <= 0.0005) continue; // a few pixels: rounding
        const ok = meant.includes(d.id);
        if (!ok) changed.push(`${d.id} › ${title} (${(share * 100).toFixed(2)}% of the pixels)`);
        fs.mkdirSync(OUT, { recursive: true });
        const f = `${ok ? 'meant' : 'CHANGED'}-${d.id}-${title.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`;
        if (before[title]) fs.writeFileSync(path.join(OUT, `${f}-before.png`), Buffer.from(before[title], 'base64'));
        fs.writeFileSync(path.join(OUT, `${f}-after.png`), Buffer.from(png, 'base64'));
      }
    }
    t.eq(changed, [], `demos that look different from ${base}, and ${version} in tests/visual-changes.json does not say so (pictures in tests/output/visual/)`);
  },
}];
