/* Keyboard: type-ahead, arrows, Home/End, Tab and Escape (WCAG 2.1.1, WAI-ARIA patterns) */
'use strict';

const FRUIT = ['Apple', 'Apricot', 'Banana', 'Blackberry', 'Blueberry', 'Cherry', 'Èclair'];
const options = FRUIT.map((f) => `<option value="${f.toLowerCase()}">${f}</option>`).join('');

module.exports = [
  {
    name: 'select: type-ahead on the closed field picks the first match',
    async run({ mount, page, type, pause, prop, eq }) {
      await mount(`<sav-select id="s" label="Fruit">${options}</sav-select>`);
      await page.focus('#s');
      await type('bl'); eq(await prop('#s', 'value'), 'blackberry', '"bl" → Blackberry');
      await type('u'); eq(await prop('#s', 'value'), 'blueberry', '"blu" → Blueberry');
      await pause(); await type('a'); eq(await prop('#s', 'value'), 'apple', '"a" → Apple');
      await pause(); await type('a'); eq(await prop('#s', 'value'), 'apricot', 'the same first letter goes to the next match');
      await type('a'); eq(await prop('#s', 'value'), 'apple', 'and cycles');
      await pause(); await type('e'); eq(await prop('#s', 'value'), 'èclair', 'accents are ignored');
      eq(await prop('#s', 'open'), false, 'the list stays closed');
    },
  },
  {
    name: 'select: type-ahead in the open list moves the active option',
    async run({ mount, page, type, keys, prop, eq }) {
      await mount(`<sav-select id="s" label="Fruit">${options}</sav-select>`);
      await page.focus('#s'); await keys('Enter'); await page.waitForTimeout(150);
      eq(await prop('#s', 'open'), true);
      await type('ch');
      eq(await page.$eval('#s', (el) => el.shadowRoot.querySelector('.opt.active')?.textContent.trim()), 'Cherry');
      await keys('Enter'); eq(await prop('#s', 'value'), 'cherry');
    },
  },
  {
    name: 'select: after a choice the focus is on the field; with multiple the list keeps it and the keys go on',
    async run({ mount, page, keys, prop, eq }) {
      await mount(`<sav-select id="s" label="Fruit">${options}</sav-select><sav-select id="m" label="Many" multiple>${options}</sav-select>
        <sav-select id="q" label="Search" multiple searchable>${options}</sav-select>`);
      const on = (sel) => page.$eval(sel, (el) => { const a = el.shadowRoot.activeElement; return a && (a.className || a.localName); });
      await page.click('#s .trigger'); await page.waitForTimeout(200);
      await page.click('#s .opt[data-i="2"]'); await page.waitForTimeout(200);
      eq([await prop('#s', 'value'), await on('#s')], ['banana', 'trigger'], 'by pointer');
      await keys('Enter'); await page.waitForTimeout(200); await keys('ArrowUp', 'Enter'); await page.waitForTimeout(200);
      eq([await prop('#s', 'value'), await on('#s')], ['apricot', 'trigger'], 'by keyboard');
      for (const [id, el] of [['#m', 'list'], ['#q', 'input']]) {
        await page.focus(id); await keys('Enter'); await page.waitForTimeout(200);
        await keys('Enter', 'ArrowDown', 'Enter');
        eq([await prop(id, 'value'), await on(id)], [['apple', 'apricot'], el], `${id}: two choices in a row`);
        await keys('Escape'); await page.waitForTimeout(200);
        eq(await on(id), 'trigger', `${id}: closed, back on the field`);
      }
    },
  },
  {
    name: 'menu and tree: type-ahead moves the focus',
    async run({ mount, page, type, pause, focused, eq }) {
      await mount(`<sav-menu id="m"><sav-menu-item>New</sav-menu-item><sav-menu-item>Open</sav-menu-item><sav-menu-item>Save</sav-menu-item><sav-menu-item>Save as</sav-menu-item><sav-menu-item>Share</sav-menu-item></sav-menu>
        <sav-tree id="t" label="Files"><sav-tree-item label="docs"></sav-tree-item><sav-tree-item label="music"></sav-tree-item><sav-tree-item label="downloads"></sav-tree-item></sav-tree>`);
      await page.focus('#m sav-menu-item');
      await type('sh'); eq((await focused()).el.text, 'Share');
      await pause(); await type('ss'); eq((await focused()).el.text, 'Save as', 'same letter cycles among the S items');
      await page.$eval('#t sav-tree-item', (el) => el.focus());
      await type('m'); eq((await focused()).el.label ?? (await focused()).host?.label, 'music');
      await pause(); await type('dow'); const f = await focused(); eq(f.el.label || f.host?.label, 'downloads');
    },
  },
  {
    name: 'time picker: arrows, typing numbers, min and max',
    async run({ mount, page, keys, type, prop, eq, assert }) {
      await mount('<sav-time-picker id="a" label="Start" value="09:30"></sav-time-picker><sav-time-picker id="c" label="Office" value="10:00" min="08:00" max="18:00"></sav-time-picker>', { lang: 'en-GB' }); // 24 hours
      const st = (id) => page.$eval(id, (el) => { const a = el.shadowRoot.activeElement; return { v: el.value, open: el.open, col: a?.dataset.h !== undefined ? 'h' : a?.dataset.m !== undefined ? 'm' : '', text: a?.textContent.trim() }; });
      await page.focus('#a'); await keys('Enter'); await page.waitForTimeout(150);
      let s = await st('#a'); eq([s.open, s.col, Number(s.text)], [true, 'h', 9]);
      await keys('ArrowDown'); s = await st('#a'); eq(Number(s.text), 10);
      await type('14'); s = await st('#a'); eq(Number(s.text), 14, 'typing "14" goes to 14');
      await keys('ArrowRight'); s = await st('#a'); eq(s.col, 'm', 'ArrowRight goes to the minutes');
      await keys('Enter'); await page.waitForTimeout(200);
      assert.match(await prop('#a', 'value'), /^14:/);
      await page.focus('#c'); await keys('Enter'); await page.waitForTimeout(150);
      const off = await page.$eval('#c', (el) => [...el.shadowRoot.querySelectorAll('.t[data-h]:disabled')].map((x) => Number(x.textContent)));
      assert.ok(off.includes(7) && off.includes(19) && !off.includes(8) && !off.includes(18), `hours out of range are disabled: ${off}`);
      await keys('Home'); s = await st('#c'); eq(Number(s.text), 8, 'Home stops at the first hour allowed');
    },
  },
  {
    name: 'time picker: typing on the closed field opens it',
    async run({ mount, page, type, prop, eq }) {
      await mount('<sav-time-picker id="a" label="Start"></sav-time-picker>');
      await page.focus('#a'); await type('7');
      eq(await prop('#a', 'open'), true);
    },
  },
  {
    name: 'date picker: arrows, PageDown, Home/End, T and Escape',
    async run({ mount, page, keys, eq }) {
      await mount('<sav-date-picker id="d" label="Date" value="2026-01-31"></sav-date-picker>');
      const st = () => page.$eval('#d', (el) => { const a = el.shadowRoot.activeElement; return { open: el.open, view: el.view, k: a?.dataset.k || a?.dataset.month || a?.dataset.year }; });
      await page.focus('#d'); await keys('Enter'); await page.waitForTimeout(150);
      eq((await st()).k, '2026-01-31');
      await keys('PageDown'); eq((await st()).k, '2026-02-28', 'PageDown keeps the last day of a shorter month');
      await keys('Shift+PageUp'); eq((await st()).k, '2025-02-28', 'Shift+PageUp: a year back');
      await keys('ArrowRight'); eq((await st()).k, '2025-03-01');
      await keys('t');
      const t = new Date(), today = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
      eq((await st()).k, today, 'T goes to today');
      await page.locator('#d').locator('.cal-title').click(); await page.waitForTimeout(100);
      eq((await st()).view, 'months');
      await keys('Escape'); await page.waitForTimeout(100);
      let s = await st(); eq([s.view, s.open], ['days', true], 'Escape in the months goes back to the days');
      await keys('Escape'); await page.waitForTimeout(150);
      eq((await st()).open, false, 'Escape in the days closes');
    },
  },
  {
    name: 'date picker: min and max clamp the arrows',
    async run({ mount, page, keys, eq }) {
      await mount('<sav-date-picker id="d" label="Date" value="2026-03-06" min="2026-03-05" max="2026-04-20"></sav-date-picker>');
      const k = () => page.$eval('#d', (el) => el.shadowRoot.activeElement?.dataset.k);
      await page.focus('#d'); await keys('Enter'); await page.waitForTimeout(150);
      await keys('ArrowUp'); eq(await k(), '2026-03-05');
      await keys('PageDown', 'PageDown'); eq(await k(), '2026-04-20');
    },
  },
  {
    name: 'tabs: arrows move between the tabs, also right to left',
    async run({ mount, page, keys, focused: f, eq }) {
      // a tab repeats its label inside (to keep its width when bold): read the label only
      const focused = async () => { const x = await f(); x.el.text = ['One', 'Two', 'Three'].find((l) => x.el.text.includes(l)); return x; };
      const html = '<sav-tabs id="t"><sav-tab label="One">1</sav-tab><sav-tab label="Two">2</sav-tab><sav-tab label="Three">3</sav-tab></sav-tabs>';
      await mount(html);
      await page.$eval('#t', (el) => el.shadowRoot.querySelector('[role="tab"]').focus());
      await keys('ArrowRight'); eq((await focused()).el.text, 'Two');
      await keys('End'); eq((await focused()).el.text, 'Three');
      await keys('ArrowRight'); eq((await focused()).el.text, 'One', 'wraps around');
      await mount(html, { dir: 'rtl' });
      await page.$eval('#t', (el) => el.shadowRoot.querySelector('[role="tab"]').focus());
      await keys('ArrowLeft'); eq((await focused()).el.text, 'Two', 'in RTL ArrowLeft is the next tab');
    },
  },
  {
    name: 'chip group: one Tab stop, arrows skip disabled chips',
    async run({ mount, page, keys, focused, eq }) {
      await mount('<button id="b">before</button><sav-chip-group id="g" label="Fruit"><sav-chip value="a">Apple</sav-chip><sav-chip value="b">Banana</sav-chip><sav-chip value="c" disabled>Cherry</sav-chip><sav-chip value="d">Date</sav-chip></sav-chip-group>');
      await page.focus('#b'); await keys('Tab');
      eq((await focused()).host?.textContent ?? (await focused()).host.text, 'Apple');
      await keys('ArrowRight', 'ArrowRight'); eq((await focused()).host.text, 'Date', 'Cherry is skipped');
      await keys('Home'); eq((await focused()).host.text, 'Apple');
    },
  },
  {
    name: 'button group toolbar: one Tab stop, arrows, Home/End',
    async run({ mount, page, keys, focused, eq }) {
      await mount(`<button id="b">before</button>
        <sav-button-group id="g" toolbar label="Format"><sav-button id="b1">Bold</sav-button><sav-button id="b2" disabled>Italic</sav-button><sav-button id="b3">Underline</sav-button></sav-button-group>
        <button id="after">after</button>`);
      eq(await page.$eval('#g', (el) => el.shadowRoot.querySelector('.g').getAttribute('role')), 'toolbar');
      await page.focus('#b'); await keys('Tab'); eq((await focused()).host.id, 'b1');
      await keys('ArrowRight'); eq((await focused()).host.id, 'b3', 'the disabled button is skipped');
      await keys('ArrowRight'); eq((await focused()).host.id, 'b1', 'wraps around');
      await keys('End'); eq((await focused()).host.id, 'b3');
      await keys('Tab'); eq((await focused()).el.id, 'after', 'one Tab leaves the toolbar');
      await keys('Shift+Tab'); eq((await focused()).host.id, 'b3', 'coming back lands on the last button used');
      await page.$eval('#g', (el) => el.removeAttribute('toolbar'));
      eq(await page.$eval('#g', (el) => el.shadowRoot.querySelector('.g').getAttribute('role')), 'group', 'without toolbar: a plain group');
    },
  },
  {
    name: 'charts: bar, line, pie and radar are one Tab stop, arrows move between the values',
    async run({ mount, page, keys, eq, assert }) {
      const series = '"series":[{"name":"A","values":[1,2,3]},{"name":"B","values":[4,5,6]}]';
      await mount(`<button id="b">before</button>
        <sav-chart-bar id="bar" label="Bars" data='{"labels":["Q1","Q2","Q3"],${series}}'></sav-chart-bar>
        <sav-chart-line id="line" label="Lines" data='{"labels":["Q1","Q2","Q3"],${series}}'></sav-chart-line>
        <sav-chart-pie id="pie" label="Pie" data='{"labels":["X","Y","Z"],"values":[5,3,2]}'></sav-chart-pie>
        <sav-chart-bar id="hbar" orientation="horizontal" label="H" data='{"labels":["Q1","Q2","Q3"],${series}}'></sav-chart-bar>`, { settle: 300 });
      const at = (id) => page.$eval(id, (el) => el.shadowRoot.querySelector('.kf')?.dataset.t ?? null);
      const live = (id) => page.$eval(id, (el) => el.shadowRoot.querySelector('.live').textContent);
      await page.focus('#b'); await keys('Tab');
      eq(await at('#bar'), 'Q1 · A: 1', 'Tab into the chart shows the first value');
      eq(await live('#bar'), 'Q1 · A: 1', 'and says it');
      await keys('ArrowRight'); eq(await at('#bar'), 'Q2 · A: 2');
      await keys('ArrowUp'); eq(await at('#bar'), 'Q2 · B: 5', 'ArrowUp: the next series at the same label');
      await keys('End'); eq(await at('#bar'), 'Q3 · B: 6');
      await keys('ArrowRight'); eq(await at('#bar'), 'Q3 · B: 6', 'a bar chart stops at the end');
      assert.match(await page.$eval('#bar', (el) => el.shadowRoot.querySelector('.svg').getAttribute('aria-label')), /^Bars\. Arrow keys/);
      await keys('Tab'); eq(await at('#bar'), null, 'leaving clears it');
      eq(await at('#line'), 'Q1 · A: 1', 'one Tab: the next chart');
      await keys('ArrowRight', 'ArrowRight'); eq(await at('#line'), 'Q3 · A: 3');
      await keys('Tab'); await keys('ArrowLeft'); eq(await at('#pie'), 'Z: 2 (20%)', 'a pie goes round');
      await keys('Tab'); await keys('ArrowDown'); eq(await at('#hbar'), 'Q2 · A: 2', 'horizontal bars: ↓ is the next label');
    },
  },
  {
    name: 'chart map: arrows between countries, type-ahead, Enter',
    async run({ mount, page, keys, type, eq, assert }) {
      await mount(`<button id="b">before</button><sav-chart-map id="m" region="europe" label="Visitors" data='{"IT":420,"FR":310,"DE":280,"ES":190}' style="width:700px"></sav-chart-map>`, { settle: 200 });
      await page.waitForFunction(() => document.querySelector('#m').shadowRoot.querySelector('[data-k="1"]'));
      const area = () => page.$eval('#m', (el) => el.shadowRoot.querySelector('.kf')?.getAttribute('data-c'));
      await page.focus('#b'); await keys('Tab');
      assert.ok(await area(), 'Tab into the map shows an area');
      await type('ital'); eq(await area(), 'IT', 'typing a name goes to it');
      await keys('ArrowUp'); assert.notEqual(await area(), 'IT', 'ArrowUp moves to another country');
      await page.evaluate(() => { window.__c = null; document.querySelector('#m').addEventListener('sav-country', (e) => { window.__c = e.detail; }); });
      await keys('Enter'); assert.ok(await page.evaluate(() => window.__c), 'Enter emits sav-country');
    },
  },
];
