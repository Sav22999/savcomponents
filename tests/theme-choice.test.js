/* The menu of sav-theme-choice is a select: it looks and works like sav-language-choice (1.3.23) */
'use strict';

/** What makes the two look the same: the field, its arrow, the chosen option and its tick */
const look = (page, sel) => page.$eval(sel, (el) => {
  const root = (el.shadowRoot.querySelector('sav-select') || el).shadowRoot, css = (q, pseudo) => getComputedStyle(root.querySelector(q), pseudo);
  const box = css('.box', '::before'), opt = root.querySelector('.opt[aria-selected="true"]');
  const out = { height: root.querySelector('.box').offsetHeight, field: box.backgroundColor, border: box.borderTopColor, shadow: box.boxShadow, arrow: css('.end > .chev').transform };
  if (opt) Object.assign(out, { color: getComputedStyle(opt).color, weight: getComputedStyle(opt).fontWeight, row: getComputedStyle(opt, '::before').backgroundColor, tick: css('.opt[aria-selected="true"] .ck').color, active: opt.classList.contains('active') });
  return out;
});

module.exports = [
  {
    name: 'theme choice: the menu looks like the language choice, closed and open, in every style',
    async run({ mount, page, keys, eq, assert }) {
      for (const style of ['tilt', 'soft', 'sharp', 'brutal', 'glass']) for (const theme of ['light', 'dark']) {
        await mount(`<sav-theme-choice id="t" value="dark"></sav-theme-choice>
          <sav-language-choice id="l" label="Language" include="it-IT,en-GB,fr-FR" value="it-IT"></sav-language-choice>`, { style, theme, reducedMotion: 'reduce' });
        const closed = await look(page, '#t');
        eq(closed, await look(page, '#l'), `${style} ${theme}: closed`);
        const open = {};
        for (const id of ['#t', '#l']) { await page.click(id === '#l' ? '#l .trigger' : id); await page.waitForTimeout(350); open[id] = await look(page, id); await keys('Escape'); await page.waitForTimeout(200); }
        eq(open['#t'], open['#l'], `${style} ${theme}: open`);
        assert.notEqual(open['#t'].arrow, closed.arrow, 'the arrow turns when it opens');
        eq(open['#t'].active, true, 'the chosen theme is the active one');
      }
    },
  },
  {
    name: 'theme choice: one change per choice, with the theme; the events of the select stay inside',
    async run({ mount, page, keys, prop, eq }) {
      await mount('<sav-theme-choice id="t" value="light"></sav-theme-choice>');
      await page.evaluate(() => { window.log = []; for (const n of ['change', 'input']) document.addEventListener(n, (e) => window.log.push([n, e.target.id, e.detail.value])); });
      const log = () => page.evaluate(() => window.log.splice(0));
      await page.click('#t'); await page.waitForTimeout(200);
      await page.click('#t .opt:nth-of-type(3)'); await page.waitForTimeout(200);
      eq(await log(), [['change', 't', 'auto']], 'by pointer');
      eq(await prop('#t', 'value'), 'auto');
      eq(await page.$eval('#t', (el) => el.shadowRoot.activeElement?.shadowRoot.activeElement?.className), 'trigger', 'the focus is back on the field');
      await keys('Enter'); await page.waitForTimeout(200); await keys('ArrowUp', 'Enter'); await page.waitForTimeout(200);
      eq(await log(), [['change', 't', 'dark']], 'by keyboard');
      await keys('ArrowLeft'); eq(await log(), [['change', 't', 'light']], '← on the closed field');
      await page.$eval('#t', (el) => { el.value = 'dark'; });
      eq(await log(), [], 'no event when the page sets it');
      eq(await page.$eval('#t', (el) => el.shadowRoot.querySelector('sav-select').value), 'dark', 'and the field shows it');
    },
  },
  {
    name: 'theme choice: with no value, choosing the mode the system uses already counts as a choice',
    async run({ mount, page, eq }) {
      await page.emulateMedia({ colorScheme: 'dark' });
      await mount('<sav-theme-choice id="t" no-auto></sav-theme-choice>');
      await page.evaluate(() => { window.log = []; document.addEventListener('change', (e) => window.log.push(e.detail.value)); });
      await page.click('#t'); await page.waitForTimeout(200);
      eq(await page.$$eval('#t .opt', (o) => o.length), 2, 'only light and dark');
      await page.click('#t .opt[aria-selected="true"]'); await page.waitForTimeout(200);
      eq(await page.evaluate(() => window.log), ['dark']);
      eq(await page.getAttribute('#t', 'value'), 'dark');
    },
  },
  {
    name: 'names: a field with only aria-label is read with that name, then its value; also the theme choice with icons only',
    async run({ mount, page, assert }) {
      await mount(`<sav-select id="s" aria-label="Style"><option value="a" selected>Soft</option><option value="b">Tilt</option></sav-select>
        <sav-select label="Fruit"><option selected>Apple</option></sav-select>
        <sav-date-picker aria-label="Day" value="2026-11-16"></sav-date-picker>
        <sav-theme-choice id="t" value="dark"></sav-theme-choice><sav-theme-choice id="i" icons-only label="Mode" value="dark"></sav-theme-choice>`);
      const has = async (name) => assert.equal(await page.getByRole('button', { name, exact: true }).count(), 1, `a field read "${name}": ${await page.locator('body').ariaSnapshot()}`);
      await has('Style Soft'); await has('Fruit Apple'); await has('Theme Dark'); await has('Mode Dark');
      assert.equal(await page.getByRole('button', { name: /^Day .*2026/ }).count(), 1, 'date picker');
      await page.evaluate(() => { document.getElementById('s').value = 'b'; document.getElementById('i').value = 'auto'; });
      await has('Style Tilt'); await has('Mode Auto');
      const { icon, text } = await page.$eval('#i', (el) => { const r = el.shadowRoot.querySelector('sav-select').shadowRoot; return { icon: r.querySelector('.val svg').getBoundingClientRect().width, text: r.querySelector('.val-row > span').getBoundingClientRect().width }; });
      assert.ok(icon > 10 && text === 0, `icons-only shows only the icon: ${icon}, ${text}`);
    },
  },
];
