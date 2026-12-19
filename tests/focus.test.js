/* Focus that a component moves by itself (1.3.19): a ring only after a key; no-close; buttons with a hidden label; 24-hour times */
'use strict';

module.exports = [
  {
    name: 'focus: a dialog opened with a click focuses the window, from the keyboard its close button',
    async run({ mount, page, keys, eq }) {
      await mount(`<sav-button id="open">Open</sav-button><sav-dialog id="dlg" label="Settings"><p>Text</p></sav-dialog>`);
      await page.$eval('#open', (b) => b.addEventListener('click', () => document.getElementById('dlg').show()));
      await page.click('#open'); await page.waitForTimeout(250);
      eq(await page.$eval('#dlg', (el) => el.shadowRoot.activeElement?.localName), 'dialog', 'by pointer: the window has the focus');
      await page.$eval('#dlg', (el) => el.hide()); await page.waitForTimeout(250);
      await page.focus('#open'); await keys('Enter'); await page.waitForTimeout(250);
      eq(await page.$eval('#dlg', (el) => el.shadowRoot.activeElement?.classList.contains('x')), true, 'by keyboard: the close button has the focus');
    },
  },
  {
    name: 'focus: no-close hides the X of a dialog',
    async run({ mount, page, eq }) {
      await mount(`<sav-dialog id="dlg" label="Pick" no-close><p>Text</p></sav-dialog>`);
      await page.evaluate(() => document.getElementById('dlg').show()); await page.waitForTimeout(250);
      eq(await page.$eval('#dlg', (el) => { const x = el.shadowRoot.querySelector('.x'); return !x || getComputedStyle(x).display === 'none'; }), true, 'no X drawn');
    },
  },
  {
    name: 'focus: the first item of a menu opened with the mouse has no ring, arrow keys bring it back',
    async run({ mount, page, keys, eq }) {
      await mount(`<sav-dropdown id="dd"><sav-button slot="trigger" id="tr">Menu</sav-button><sav-menu-item id="a">One</sav-menu-item><sav-menu-item id="b">Two</sav-menu-item></sav-dropdown>`);
      await page.click('#tr'); await page.waitForTimeout(250);
      const ring = (id) => page.$eval(id, (el) => getComputedStyle(el.shadowRoot.querySelector('.i')).boxShadow);
      const focused = await page.evaluate(() => document.activeElement?.id);
      if (focused === 'a') eq((await ring('#a')).includes('inset'), false, 'no ring after a click');
      await keys('ArrowDown'); await page.waitForTimeout(100);
      const id = await page.evaluate(() => document.activeElement?.id);
      eq((await ring('#' + id)).includes('inset'), true, 'ring after a key');
    },
  },
  {
    name: 'button: a label hidden by the page makes the button square, and it grows back when the label shows',
    async run({ mount, page, eq, assert }) {
      await mount(`<style id="st">.lbl { display: none; }</style><sav-button id="b" icon="star"><span class="lbl">Starred</span></sav-button>`);
      await page.waitForTimeout(200);
      const size = () => page.$eval('#b', (el) => { const r = el.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; });
      const [w, h] = await size();
      eq(w, h, 'square while the label is hidden');
      await page.$eval('#st', (s) => { s.textContent = ''; }); await page.waitForTimeout(250);
      const [w2] = await size();
      assert.ok(w2 > w + 20, `wider with the label: ${w} → ${w2}`);
    },
  },
  {
    name: 'time picker: 24-hour time has two-digit hours',
    async run({ mount, page, assert }) {
      await mount(`<div lang="en-GB"><sav-time-picker id="t" label="Start" value="08:00"></sav-time-picker></div>`);
      await page.waitForTimeout(200);
      const text = await page.$eval('#t', (el) => el.shadowRoot.textContent);
      assert.ok(/08:00/.test(text), `shows 08:00: ${text.trim().slice(0, 60)}`);
    },
  },
];
