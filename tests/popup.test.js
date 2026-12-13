/* Popups (pickers, selects, menus) stay attached to the field that opened them, whatever moves the field */
'use strict';

/** Where the open popup is, next to its field: { dx, dy } between the popup's top-left and the field's bottom-left */
const gapOf = (page, host, field) => page.$eval(host, (el, field) => {
  const pop = el.shadowRoot.querySelector('[popover]:popover-open, .float.open');
  const f = (field ? el.shadowRoot.querySelector(field) : el).getBoundingClientRect(), p = pop.getBoundingClientRect();
  return { dx: Math.round(p.left - f.left), dy: Math.round(p.top - f.bottom) };
}, field);

module.exports = [
  {
    name: 'popup: the date picker follows its field when the dialog around it grows',
    async run({ mount, page, keys, eq, assert }) {
      await page.setViewportSize({ width: 1024, height: 1100 }); // room for the calendar under the field
      await mount(`<sav-dialog id="dlg" label="Schedule">
          <div id="grow"></div>
          <sav-date-picker id="d" label="Until" value="2026-12-13"></sav-date-picker>
          <p>Some text under the field.</p>
        </sav-dialog>`);
      await page.evaluate(() => document.getElementById('dlg').show());
      await page.waitForTimeout(300);
      await page.focus('#d'); await keys('Enter'); await page.waitForTimeout(200);
      const before = await gapOf(page, '#d', '.box');
      assert.ok(Math.abs(before.dy) < 20, `opens next to the field: ${JSON.stringify(before)}`);
      // a message appears above the field: the dialog grows and centres itself again, the field moves without any scroll
      await page.evaluate(() => { document.getElementById('grow').style.height = '60px'; });
      await page.waitForTimeout(150);
      eq(await gapOf(page, '#d', '.box'), before, 'still next to the field');
    },
  },
  {
    name: 'popup: a select follows its field inside a box that scrolls, and a menu follows its button',
    async run({ mount, page, keys, eq }) {
      await mount(`<div id="box" style="height:220px; overflow:auto; border:1px solid">
          <div style="height:60px"></div>
          <sav-select id="s" label="Fruit"><option>Apple</option><option>Banana</option><option>Cherry</option></sav-select>
          <div style="height:600px"></div>
        </div>
        <div id="room" style="height:0"></div>
        <sav-dropdown id="dd"><sav-button slot="trigger" id="tr">Menu</sav-button><sav-menu-item>One</sav-menu-item><sav-menu-item>Two</sav-menu-item></sav-dropdown>`);
      await page.focus('#s'); await keys('Enter'); await page.waitForTimeout(200);
      const before = await gapOf(page, '#s', '.box');
      await page.$eval('#box', (b) => { b.scrollTop = 30; });
      await page.waitForTimeout(150);
      eq(await gapOf(page, '#s', '.box'), before, 'the select list moved with the field');
      await keys('Escape'); await page.waitForTimeout(150);
      await page.click('#tr'); await page.waitForTimeout(200);
      const menuGap = () => page.$eval('#dd', (el) => { const p = el.shadowRoot.querySelector('.menu').getBoundingClientRect(), t = document.getElementById('tr').getBoundingClientRect(); return { dx: Math.round(p.left - t.left), dy: Math.round(p.top - t.bottom) }; });
      const m0 = await menuGap();
      await page.evaluate(() => { document.getElementById('room').style.height = '40px'; });
      await page.waitForTimeout(150);
      eq(await menuGap(), m0, 'the menu moved with its button');
    },
  },
];
