/* Accessibility beyond the keyboard: reduced motion (2.3.3), target size (2.5.8), hover content (1.4.13), use of colour (1.4.1) */
'use strict';

const MOTION = `<sav-spinner id="sp"></sav-spinner><sav-progress-bar id="pi" indeterminate></sav-progress-bar><sav-progress-bar id="ps" striped value="40"></sav-progress-bar>
  <sav-badge id="bd" pulse>3</sav-badge><div animation="on"><sav-badge id="bd2" pulse>4</sav-badge></div>`;
const durations = (page) => page.evaluate(() => {
  const dur = (id, sel) => getComputedStyle(document.getElementById(id).shadowRoot.querySelector(sel)).animationDuration;
  return { motion: getComputedStyle(document.documentElement).getPropertyValue('--sav-motion').trim(), spinner: dur('sp', '.ring'), indet: dur('pi', '.i'), stripes: dur('ps', '.i'), pulse: dur('bd', '.b'), pulseOptIn: dur('bd2', '.b') };
});

module.exports = [
  {
    name: 'reduced motion: decorative motion stops, loading indicators slow down',
    async run({ mount, page, eq }) {
      await mount(MOTION, { reducedMotion: 'reduce' });
      eq(await durations(page), { motion: '0', spinner: '2.4s', indet: '2.8s', stripes: '0s', pulse: '0s', pulseOptIn: '1.6s' });
    },
  },
  {
    name: 'no reduced motion: animations unchanged',
    async run({ mount, page, assert }) {
      await mount(MOTION);
      const d = await durations(page);
      assert.notEqual(d.motion, '0');
      assert.notEqual(d.pulse, '0s');
      assert.notEqual(d.stripes, '0s');
    },
  },
  {
    name: 'target size: small buttons are at least 24 × 24 px',
    async run({ mount, page, assert }) {
      await mount(`<div style="padding:40px">
        <p><sav-tag id="tag" removable>Tag</sav-tag></p><p><sav-chip id="chip" removable>Chip</sav-chip></p>
        <p><sav-alert id="al" closable>Alert text</sav-alert></p><p>Text <sav-info-tip id="it" content="Help"></sav-info-tip></p>
        <p><sav-number-input id="ni" size="sm" value="3"></sav-number-input></p>
        <p><sav-select id="se" multiple value="a,b"><option value="a">Apple</option><option value="b">Banana</option></sav-select></p>
        <p><sav-chip-input id="ci" value="one,two"></sav-chip-input></p></div>`, { settle: 400 });
      const sizes = await page.evaluate(() => {
        // the clickable width and height of a target: points through its centre that still hit it
        const measure = (id, sel) => {
          const root = document.getElementById(id).shadowRoot, el = root.querySelector(sel);
          if (!el) return [0, 0];
          const box = el.getBoundingClientRect(), cx = box.left + box.width / 2, cy = box.top + box.height / 2;
          const hits = (x, y) => { const h = root.elementFromPoint(x, y); return !!h && (h === el || el.contains(h)); };
          const span = (dx, dy) => { let n = 0; for (let k = 1; k < 30; k++) { if (hits(cx + dx * k, cy + dy * k)) n = k; else break; } return n; };
          return [span(-1, 0) + span(1, 0) + 1, span(0, -1) + span(0, 1) + 1];
        };
        return { tag: measure('tag', '.x'), chip: measure('chip', '.x'), alert: measure('al', '.x'), infoTip: measure('it', '.tr'),
          numberMinus: measure('ni', '.step'), numberPlus: measure('ni', '.step:last-of-type'), selectChip: measure('se', '.chip .x'), chipInput: measure('ci', '.rm') };
      });
      for (const [k, [w, h]] of Object.entries(sizes)) assert.ok(w >= 24 && h >= 24, `${k}: ${w} × ${h}`);
    },
  },
  {
    name: 'tooltip: can be hovered, stays open, Escape closes it',
    async run({ mount, page, eq }) {
      await mount(`<div style="padding:120px"><sav-tooltip id="t" content="A rather long tooltip text that one may want to read"><sav-button>Hover me</sav-button></sav-tooltip>
        <p style="margin-top:80px"><button id="other">other</button></p></div>`);
      const open = () => page.$eval('#t', (el) => el.open);
      const btn = await page.locator('#t sav-button').boundingBox();
      await page.mouse.move(btn.x + btn.width / 2, btn.y + btn.height / 2); await page.waitForTimeout(300);
      eq(await open(), true, 'opens on hover');
      const tip = await page.$eval('#t', (el) => { const r = el.shadowRoot.querySelector('.tip').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; });
      // slowly from the button onto the tooltip, through the gap
      const sx = btn.x + btn.width / 2, sy = btn.y + btn.height / 2, ty = tip.y + tip.h / 2;
      for (let k = 0; k <= 10; k++) { await page.mouse.move(sx, sy + ((ty - sy) * k) / 10); await page.waitForTimeout(50); }
      await page.waitForTimeout(400);
      eq(await open(), true, 'stays open with the pointer on it');
      await page.mouse.move(tip.x + tip.w + 80, ty - 60); await page.waitForTimeout(400);
      eq(await open(), false, 'closes after leaving');
      await page.mouse.move(sx, sy); await page.waitForTimeout(300);
      await page.focus('#other');
      await page.keyboard.press('Escape'); await page.waitForTimeout(50);
      eq(await open(), false, 'Escape closes it, also with the focus elsewhere');
    },
  },
  {
    name: 'tooltip: taken out of the page while it waits to open, it does not open (no error)',
    async run({ mount, page, eq }) {
      await mount(`<div style="padding:120px"><sav-tooltip id="t" content="Soon gone"><sav-button>Hover me</sav-button></sav-tooltip></div>`);
      const btn = await page.locator('#t sav-button').boundingBox();
      // the pointer arrives (the tooltip waits its delay to open), and the page removes the element meanwhile, as an app
      // that draws its toolbar again does: the run fails on any error in the page
      await page.mouse.move(btn.x + btn.width / 2, btn.y + btn.height / 2);
      await page.$eval('#t', (el) => el.remove());
      await page.waitForTimeout(400);
      eq(await page.evaluate(() => document.querySelector('#t')?.open ?? false), false, 'not open');
      // put back, it opens again as usual
      await mount(`<div style="padding:120px"><sav-tooltip id="t2" content="Here"><sav-button>Hover me</sav-button></sav-tooltip></div>`);
      const b2 = await page.locator('#t2 sav-button').boundingBox();
      await page.mouse.move(0, 0); await page.mouse.move(b2.x + b2.width / 2, b2.y + b2.height / 2); await page.waitForTimeout(400);
      eq(await page.$eval('#t2', (el) => el.open), true, 'another one still opens');
    },
  },
  {
    name: 'alert icon and level stars: 3:1 on what is behind them, in the light theme; the dark theme keeps the colour',
    async run({ mount, page, assert }) {
      // the colours as sRGB (painted on a canvas and read back) and their contrast (WCAG 1.4.11)
      const measure = () => page.evaluate(() => {
        const g = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
        const rgb = (css) => { g.clearRect(0, 0, 1, 1); g.fillStyle = '#000'; g.fillStyle = css; g.fillRect(0, 0, 1, 1); return [...g.getImageData(0, 0, 1, 1).data].slice(0, 3); };
        const lum = (c) => c.map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
        const ratio = (a, b) => { const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x); return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100; };
        const al = document.querySelector('#al').shadowRoot, lv = document.querySelector('#lv').shadowRoot;
        const probe = document.createElement('span'); probe.style.backgroundColor = 'var(--_ab)'; al.append(probe);
        const icon = rgb(getComputedStyle(al.querySelector('.ic')).color), box = rgb(getComputedStyle(probe).backgroundColor);
        probe.remove();
        const star = rgb(getComputedStyle(lv.querySelector('.st .on')).color), label = rgb(getComputedStyle(lv.querySelector('.st')).backgroundColor);
        return { icon: ratio(icon, box), star: ratio(star, label), warning: rgb(getComputedStyle(document.documentElement).getPropertyValue('--sav-color-warning')), iconRgb: icon, starRgb: star };
      });
      const html = '<sav-alert id="al" variant="warning">Careful</sav-alert><sav-level id="lv" label="Tags" icon="code" stars="3"></sav-level>';
      await mount(html, { theme: 'light' });
      const light = await measure();
      assert.ok(light.icon >= 3, `light: the warning icon has ${light.icon}:1 on its box`);
      assert.ok(light.star >= 3, `light: the stars have ${light.star}:1 on their label`);
      await mount(html, { theme: 'dark' });
      const dark = await measure();
      assert.deepEqual(dark.iconRgb, dark.warning, 'dark: the icon keeps the warning colour');
      assert.deepEqual(dark.starRgb, dark.warning, 'dark: the stars keep the warning colour');
    },
  },
  {
    name: 'charts: "patterns" tells the series apart without colour',
    async run({ mount, page, eq, assert }) {
      const series = '"series":[{"name":"One","values":[3,5,2]},{"name":"Two","values":[4,2,6]},{"name":"Three","values":[2,4,3]}]';
      await mount(`<sav-chart-bar id="b" patterns data='{"labels":["A","B","C"],${series}}'></sav-chart-bar>
        <sav-chart-pie id="p" patterns data='{"labels":["A","B","C"],"values":[5,3,2]}'></sav-chart-pie>
        <sav-chart-line id="l" patterns type="line" data='{"labels":["A","B","C"],${series}}'></sav-chart-line>
        <sav-chart-radar id="r" patterns data='{"labels":["A","B","C"],${series}}'></sav-chart-radar>
        <sav-chart-bar id="plain" data='{"labels":["A","B","C"],${series}}'></sav-chart-bar>`, { settle: 300 });
      const info = (id) => page.$eval(id, (el) => { const r = el.shadowRoot; return {
        patterns: r.querySelectorAll('pattern').length, textured: r.querySelectorAll('svg:not(.sw) [style*="url("]').length,
        dashed: r.querySelectorAll('svg:not(.sw) [style*="dasharray:"]').length, shapes: new Set([...r.querySelectorAll('svg:not(.sw) :is(circle, rect, polygon):is([style*="fill:var(--sav-chart"], [style*="fill: var(--sav-chart"])')].map((e) => e.localName + (e.getAttribute('points')?.split(' ').length || ''))).size,
        legend: r.querySelectorAll('.legend svg.sw').length }; });
      const bar = await info('#b'); eq([bar.patterns, bar.textured, bar.legend], [2, 6, 3], 'bars: 2 textures (the first series stays plain) on 6 bars');
      const pie = await info('#p'); eq([pie.patterns, pie.textured, pie.legend], [2, 2, 3], 'pie');
      const line = await info('#l'); eq([line.dashed, line.legend], [2, 3], 'lines: 2 dashed'); assert.ok(line.shapes >= 3, `line: ${line.shapes} point shapes`);
      const radar = await info('#r'); eq(radar.dashed, 2, 'radar: 2 dashed'); assert.ok(radar.shapes >= 3, `radar: ${radar.shapes} point shapes`);
      const plain = await info('#plain'); eq([plain.patterns, plain.textured, plain.dashed, plain.legend], [0, 0, 0, 0], 'without "patterns" nothing changes');
    },
  },
];
