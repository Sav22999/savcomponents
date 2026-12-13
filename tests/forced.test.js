/* Windows high contrast (forced colors): states drawn with backgrounds or box-shadows stay visible in system colours */
'use strict';

/** the computed colours of a few system colours on this page, to compare with */
const SYSTEM = () => {
  const probe = document.createElement('i');
  document.body.append(probe);
  const out = {};
  for (const c of ['Highlight', 'HighlightText', 'CanvasText', 'Canvas']) { probe.style.color = c; out[c] = getComputedStyle(probe).color; }
  probe.remove();
  return out;
};

module.exports = [
  {
    name: 'forced colors: switch, range, progress and selected states use system colours',
    async run({ mount, page, eq, assert }) {
      await mount(`<sav-switch id="sw" checked>On</sav-switch><sav-switch id="off">Off</sav-switch>
        <sav-progress-bar id="pb" value="40"></sav-progress-bar>
        <sav-range-dual id="rd" label="Dual"></sav-range-dual>
        <sav-tabs id="tb" appearance="segmented"><sav-tab label="One" selected>a</sav-tab><sav-tab label="Two">b</sav-tab></sav-tabs>
        <sav-tabs id="tl"><sav-tab label="One" selected>a</sav-tab><sav-tab label="Two">b</sav-tab></sav-tabs>
        <sav-chip id="ch" selected>Chosen</sav-chip>
        <sav-tree><sav-tree-item id="ti" label="A" selected></sav-tree-item></sav-tree>
        <sav-pagination id="pg" pages="5" page="2"></sav-pagination>
        <sav-button id="bt" appearance="outline" aria-pressed="true" label="Bold">B</sav-button>
        <sav-steps id="st" current="2"><sav-step label="A"></sav-step><sav-step label="B"></sav-step></sav-steps>`, { forcedColors: 'active', settle: 300 });
      const sys = await page.evaluate(SYSTEM);
      const css = (sel, part, prop, pseudo) => page.$eval(sel, (el, [part, prop, pseudo]) => getComputedStyle(part ? el.shadowRoot.querySelector(part) : el, pseudo)[prop], [part, prop, pseudo]);
      eq(await css('#sw', 'input', 'backgroundColor'), sys.Highlight, 'switch on: highlight track');
      eq(await css('#off', 'input', 'borderTopColor'), sys.CanvasText, 'switch off: the track has a line');
      eq(await css('#off', '.thumb', 'backgroundColor'), sys.CanvasText, 'switch off: the thumb shows');
      eq(await css('#pb', '.i', 'backgroundColor'), sys.Highlight, 'progress: filled part');
      eq(await css('#pb', '.t', 'borderTopColor'), sys.CanvasText, 'progress: track line');
      eq(await css('#rd', '.fill', 'backgroundColor'), sys.Highlight, 'dual range: the part between the thumbs');
      eq(await css('#tb', '.tab[aria-selected="true"]', 'backgroundColor', '::before'), sys.Highlight, 'segmented tab');
      eq(await css('#tl', '.ink', 'backgroundColor'), sys.Highlight, 'underline of the chosen tab');
      eq(await css('#ch', 'button', 'backgroundColor', '::before'), sys.Highlight, 'selected chip');
      eq(await page.$eval('#ti', (el) => getComputedStyle(el.shadowRoot.querySelector('.row'), '::before').backgroundColor), sys.Highlight, 'selected tree item');
      eq(await css('#pg', '.p[aria-current]', 'backgroundColor', '::before'), sys.Highlight, 'current page');
      eq(await css('#bt', '.btn', 'backgroundColor', '::before'), sys.Highlight, 'pressed toggle button');
      const cur = await page.$eval('#st sav-step:nth-of-type(2)', (el) => getComputedStyle(el.shadowRoot.querySelector('.m'), '::before').backgroundColor);
      eq(cur, sys.Highlight, 'current step');
      assert.notEqual(sys.Highlight, sys.Canvas);
    },
  },
  {
    name: 'forced colors: the chosen day and the active option are highlighted',
    async run({ mount, page, eq }) {
      await mount(`<sav-date-picker id="dp" label="Day" value="2026-11-16"></sav-date-picker>
        <sav-select id="se" label="Fruit"><option value="a">Apple</option><option value="p">Pear</option></sav-select>`, { forcedColors: 'active', settle: 300 });
      const sys = await page.evaluate(SYSTEM);
      await page.$eval('#dp', (el) => el.show());
      await page.waitForTimeout(250);
      eq(await page.$eval('#dp', (el) => getComputedStyle(el.shadowRoot.querySelector('.cell.sel'), '::before').backgroundColor), sys.Highlight, 'chosen day');
      await page.keyboard.press('Escape');
      await page.focus('#se');
      await page.keyboard.press('ArrowDown');
      await page.waitForTimeout(250);
      eq(await page.$eval('#se', (el) => getComputedStyle(el.shadowRoot.querySelector('.opt.active'), '::before').backgroundColor), sys.Highlight, 'active option');
    },
  },
  {
    name: 'forced colors: focus rings drawn with box-shadow become outlines',
    async run({ mount, page, eq, assert }) {
      await mount(`<button id="start">start</button><sav-menu label="Menu"><sav-menu-item id="mi">Profile</sav-menu-item><sav-menu-item>Billing</sav-menu-item></sav-menu>
        <sav-range id="rg" label="Volume"></sav-range>`, { forcedColors: 'active', settle: 300 });
      const sys = await page.evaluate(SYSTEM);
      await page.focus('#start');
      await page.keyboard.press('Tab');
      const ring = await page.evaluate(() => {
        let el = document.activeElement;
        while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement;
        const s = getComputedStyle(el);
        return { tag: el.localName, style: s.outlineStyle, color: s.outlineColor, width: parseFloat(s.outlineWidth) };
      });
      assert.ok(ring.style === 'solid' && ring.width >= 2, `focused ${ring.tag}: ${JSON.stringify(ring)}`);
      eq(ring.color, sys.Highlight, 'the focus outline uses the highlight colour');
    },
  },
];
