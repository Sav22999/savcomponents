/* auto-text: on by default. The text keeps the colour of the style (or --text-color) when it reaches 4.5:1 on the colour
   behind it (WCAG 1.4.3); when it does not, it is black or white, whichever is readable. auto-text="off" keeps the colours
   of the style whatever the contrast, and reaches the items of a group */
'use strict';

/** In the page: the text colour of the part `inner` of a component and the colour behind it (--_eb), as sRGB, and their contrast */
const measure = (page, sel, inner) => page.$eval(sel, (el, inner) => {
  const g = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  // any CSS colour (color(srgb …), oklab(…), rgb(…)) as [r, g, b] from 0 to 255: painted on a canvas and read back
  const rgb = (css) => { g.clearRect(0, 0, 1, 1); g.fillStyle = '#000'; g.fillStyle = css; g.fillRect(0, 0, 1, 1); return [...g.getImageData(0, 0, 1, 1).data].slice(0, 3); };
  const lum = (c) => c.map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  const part = el.shadowRoot.querySelector(inner);
  const probe = document.createElement('span');
  probe.style.backgroundColor = 'var(--_eb)';
  el.shadowRoot.append(probe);
  const text = rgb(getComputedStyle(part).color), behind = rgb(getComputedStyle(probe).backgroundColor);
  probe.remove();
  const [hi, lo] = [lum(text), lum(behind)].sort((a, b) => b - a);
  return { text, behind, dark: lum(text) < 0.5, contrast: Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100 };
}, inner);

const FILLS = ['#1e3a8a', '#fde047', '#16a34a', '#dc2626', '#777777', '#ffffff', '#000000', '#ff7ab6'];

module.exports = [
  {
    name: 'auto-text: on by default, the text reaches 4.5:1 on any fill',
    async run({ mount, page, eq }) {
      await mount(FILLS.map((c, i) => `<sav-button id="b${i}" style="--sav-color-primary: ${c}">Save</sav-button>`).join('')
        + FILLS.map((c, i) => `<sav-badge id="g${i}" appearance="solid" style="--sav-color-primary: ${c}">New</sav-badge><sav-tag id="t${i}" appearance="solid" variant="primary" style="--sav-color-primary: ${c}">Tag</sav-tag>`
          + `<sav-label id="l${i}" variant="primary" style="--sav-color-primary: ${c}">Label</sav-label><sav-alert id="a${i}" appearance="solid" style="--sav-color-primary: ${c}">Alert</sav-alert>`).join(''));
      const low = [];
      for (const [id, inner] of [['b', '.btn'], ['g', '.b'], ['t', '.t'], ['l', '.l'], ['a', '.a']]) {
        for (let i = 0; i < FILLS.length; i++) {
          const m = await measure(page, `#${id}${i}`, inner);
          if (m.contrast < 4.5) low.push(`#${id}${i} on ${FILLS[i]}: ${m.contrast} (text ${m.text}, behind ${m.behind})`);
        }
      }
      eq(low, [], 'text under 4.5:1 with nothing written');
    },
  },
  {
    name: 'auto-text: the colour of the style stays when it is readable, black or white only when it is not',
    async run({ mount, page, eq, assert }) {
      const pair = (id, more = '') => `<sav-button id="${id}" ${more}>Save</sav-button><sav-button id="${id}-off" auto-text="off" ${more}>Save</sav-button>`;
      await mount(pair('plain') + pair('soft', 'appearance="soft"') + pair('outline', 'appearance="outline"') + pair('link', 'appearance="link"') + pair('danger', 'variant="danger"')
        + pair('yellow', 'style="--sav-color-primary: #fde047"') + pair('navy', 'style="--sav-color-primary: #0b1f4d"') + pair('white', 'style="--sav-color-primary: #ffffff"')
        + '<sav-tag id="tag" variant="success">Tag</sav-tag><sav-tag id="tag-off" variant="success" auto-text="off">Tag</sav-tag>'
        + '<sav-badge id="badge" variant="warning" appearance="soft">3</sav-badge><sav-badge id="badge-off" variant="warning" appearance="soft" auto-text="off">3</sav-badge>');
      const kept = [], changed = [];
      for (const [id, inner] of [['plain', '.btn'], ['soft', '.btn'], ['outline', '.btn'], ['link', '.btn'], ['danger', '.btn'], ['yellow', '.btn'], ['navy', '.btn'], ['white', '.btn'], ['tag', '.t'], ['badge', '.b']]) {
        const auto = await measure(page, `#${id}`, inner), off = await measure(page, `#${id}-off`, inner);
        assert.ok(auto.contrast >= 4.5, `${id}: ${auto.contrast}`);
        const same = auto.text.every((v, i) => Math.abs(v - off.text[i]) <= 1);
        // readable as the style writes it: the same colour, to the last step; not readable: black or white
        if (off.contrast >= 4.5) assert.ok(same, `${id}: the style has ${off.contrast} with ${off.text}, yet the text became ${auto.text}`);
        else assert.ok(auto.text.every((v) => v === 0) || auto.text.every((v) => v === 255), `${id}: the style has ${off.contrast}, the text should be black or white, it is ${auto.text}`);
        (same ? kept : changed).push(id);
      }
      // the colours of the theme are readable as they are: nothing changes in the buttons of the style
      for (const id of ['plain', 'soft', 'outline', 'link']) assert.ok(kept.includes(id), `${id} keeps the colour of the style (kept: ${kept})`);
      assert.ok(changed.length > 0, `some colour of the style is not readable on a fill of your own (changed: ${changed})`);
    },
  },
  {
    name: 'auto-text: --text-color is kept when readable, replaced when not; auto-text="off" keeps it anyway',
    async run({ mount, page, eq, assert }) {
      const Y = '--sav-color-primary: #fde047';
      await mount(`<sav-button id="good" style="${Y}; --text-color: rgb(127, 29, 29)">Save</sav-button>
        <sav-button id="bad" style="${Y}; --text-color: rgb(255, 0, 0)">Save</sav-button>
        <sav-button id="bad-off" auto-text="off" style="${Y}; --text-color: rgb(255, 0, 0)">Save</sav-button>
        <sav-button id="bare" auto-text style="${Y}; --text-color: rgb(255, 0, 0)">Save</sav-button>
        <sav-button id="on" auto-text="on" style="${Y}; --text-color: rgb(255, 0, 0)">Save</sav-button>`);
      eq((await measure(page, '#good', '.btn')).text, [127, 29, 29], 'dark red on yellow is readable: kept');
      eq((await measure(page, '#bad', '.btn')).text, [0, 0, 0], 'red on yellow is not: black');
      eq((await measure(page, '#bad-off', '.btn')).text, [255, 0, 0], 'off: the colour you set, whatever the contrast');
      eq((await measure(page, '#bare', '.btn')).text, [0, 0, 0], 'auto-text (no value) is on');
      eq((await measure(page, '#on', '.btn')).text, [0, 0, 0], 'auto-text="on" is on');
    },
  },
  {
    name: 'auto-text="off" on a group reaches its items; an item with its own auto-text decides for itself',
    async run({ mount, page, eq }) {
      const Y = 'style="--sav-color-primary: #fde047; --text-color: rgb(255, 0, 0)"';
      await mount(`<sav-button-group id="grp" auto-text="off" label="Actions"><sav-button id="g1" ${Y}>One</sav-button><sav-button id="g2" auto-text ${Y}>Two</sav-button></sav-button-group>
        <sav-chip-group id="chips" label="Filters"><sav-chip id="c1" value="a" selected>A</sav-chip><sav-chip id="c2" value="b">B</sav-chip></sav-chip-group>`);
      const attr = (sel) => page.$eval(sel, (el) => el.getAttribute('data-auto-text'));
      eq([await attr('#g1'), await attr('#g2')], ['off', null], 'off goes to the button without its own auto-text');
      eq((await measure(page, '#g1', '.btn')).text, [255, 0, 0], 'the button of the group keeps its colour');
      eq((await measure(page, '#g2', '.btn')).text, [0, 0, 0], 'its own auto-text makes it readable');
      await page.$eval('#grp', (el) => el.removeAttribute('auto-text'));
      await page.waitForTimeout(500); // the colour of a button eases in
      eq(await attr('#g1'), null, 'back on with the group');
      eq((await measure(page, '#g1', '.btn')).text, [0, 0, 0], 'and readable again');
      // the property of the chip group: true unless the attribute says off
      eq(await page.$eval('#chips', (el) => [el.autoText, el.getAttribute('auto-text')]), [true, null], 'autoText is true with nothing written');
      await page.$eval('#chips', (el) => { el.autoText = false; });
      await page.waitForTimeout(50);
      eq(await page.$eval('#chips', (el) => [el.autoText, el.getAttribute('auto-text')]), [false, 'off'], 'false writes auto-text="off"');
      eq([await attr('#c1'), await attr('#c2')], ['off', 'off'], 'and reaches the chips');
      await page.$eval('#chips', (el) => { el.autoText = true; });
      await page.waitForTimeout(50);
      eq([await page.$eval('#chips', (el) => el.getAttribute('auto-text')), await attr('#c1')], [null, null], 'true takes it away');
    },
  },
  {
    name: 'auto-text: the bubbles on the tooltip colour (level path, folded tabs, charts) stay readable',
    async run({ mount, page, eq, assert }) {
      const LIGHT = 'style="--sav-color-tooltip-bg: #fde047"';
      await mount(`<sav-level-path id="path" current="1" label="Course" ${LIGHT}><sav-level id="lv" label="One"></sav-level><sav-level label="Two"></sav-level></sav-level-path>
        <sav-level-path current="1" label="Course" ${LIGHT}><sav-level id="lv-off" auto-text="off" label="One"></sav-level><sav-level label="Two"></sav-level></sav-level-path>
        <sav-level-path current="1" label="Course"><sav-level id="lv-theme" label="One"></sav-level><sav-level label="Two"></sav-level></sav-level-path>
        <sav-level-path current="1" label="Course"><sav-level id="lv-theme-off" auto-text="off" label="One"></sav-level><sav-level label="Two"></sav-level></sav-level-path>
        <sav-chart-bar id="chart" label="Sales" ${LIGHT} data='{"labels":["A","B"],"series":[{"name":"S","values":[1,2]}]}'></sav-chart-bar>
        <sav-tabs id="tabs" orientation="vertical" collapsible collapsed ${LIGHT}><sav-tab label="Overview" icon="home">One</sav-tab><sav-tab label="Activity" icon="bell">Two</sav-tab></sav-tabs>`,
        { settle: 400 });
      // the text of a part and its own background, as [r, g, b], and their contrast
      const own = (sel, inner) => page.$eval(sel, (el, inner) => {
        const g = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
        const rgb = (css) => { g.clearRect(0, 0, 1, 1); g.fillStyle = '#000'; g.fillStyle = css; g.fillRect(0, 0, 1, 1); return [...g.getImageData(0, 0, 1, 1).data].slice(0, 3); };
        const lum = (c) => c.map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
        const part = el.shadowRoot.querySelector(inner);
        if (!part) return null;
        const cs = getComputedStyle(part), text = rgb(cs.color), behind = rgb(cs.backgroundColor);
        const [hi, lo] = [lum(text), lum(behind)].sort((a, b) => b - a);
        return { text, behind, contrast: Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100 };
      }, inner);
      const go = await own('#lv', '.go'), goOff = await own('#lv-off', '.go');
      assert.ok(go, 'the current level has its bubble');
      eq(go.behind, [253, 224, 71], 'the bubble is on the tooltip colour');
      assert.ok(go.contrast >= 4.5, `the bubble of the level: ${go.contrast} (${go.text})`);
      assert.ok(goOff.contrast < 4.5, `auto-text="off" keeps the colour of the style: ${goOff.contrast}`);
      // with the colours of the theme nothing changes
      eq((await own('#lv-theme', '.go')).text, (await own('#lv-theme-off', '.go')).text, 'the theme is readable as it is');
      const tip = await own('#chart', '.tip');
      assert.ok(tip, 'the chart has its tooltip');
      assert.ok(tip.contrast >= 4.5, `the tooltip of the chart: ${tip.contrast} (${tip.text})`);
      // the tip of a folded vertical tab shows under the pointer
      await page.locator('#tabs .tab').nth(1).hover();
      await page.waitForTimeout(300);
      const tabTip = await page.evaluate(() => {
        const g = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
        const rgb = (css) => { g.clearRect(0, 0, 1, 1); g.fillStyle = '#000'; g.fillStyle = css; g.fillRect(0, 0, 1, 1); return [...g.getImageData(0, 0, 1, 1).data].slice(0, 3); };
        const lum = (c) => c.map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
        const find = (root) => { for (const el of root.querySelectorAll('*')) { if (el.matches('.tip') && getComputedStyle(el).display !== 'none') return el; if (el.shadowRoot) { const f = find(el.shadowRoot); if (f) return f; } } return null; };
        const part = find(document.querySelector('#tabs').shadowRoot) || find(document.querySelector('#tabs'));
        if (!part) return null;
        const cs = getComputedStyle(part), text = rgb(cs.color), behind = rgb(cs.backgroundColor);
        const [hi, lo] = [lum(text), lum(behind)].sort((a, b) => b - a);
        return { text, behind, contrast: Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100 };
      });
      assert.ok(tabTip, 'the folded tab shows its tip under the pointer');
      assert.ok(tabTip.contrast >= 4.5, `the tip of the folded tab: ${tabTip.contrast} (${tabTip.text} on ${tabTip.behind})`);
    },
  },
];
