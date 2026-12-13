/* sav-alert and Sav.toast: buttons next to the message (slot="actions", actions option) */
'use strict';

module.exports = [
  {
    name: 'alert: buttons in the actions slot, data-close closes it',
    async run({ mount, page, eq, assert }) {
      await mount(`<sav-alert id="a" heading="Trial">Ends soon.
        <sav-button slot="actions" id="go">Choose</sav-button><sav-button slot="actions" id="later" data-close>Later</sav-button></sav-alert>
        <sav-alert id="b">No buttons.</sav-alert>`);
      const shown = (id) => page.$eval(id, (el) => getComputedStyle(el.shadowRoot.querySelector('.act')).display);
      eq(await shown('#a'), 'flex', 'the actions row shows with buttons');
      eq(await shown('#b'), 'none', 'and stays hidden without them');
      const box = await page.$eval('#a', (el) => { const m = el.shadowRoot.querySelector('.msg').getBoundingClientRect(), a = el.shadowRoot.querySelector('.act').getBoundingClientRect(); return a.top >= m.bottom - 1; });
      assert.ok(box, 'the buttons are under the message');
      await page.click('#go'); eq(await page.$eval('#a', (el) => el.hidden), false, 'a plain action does not close it');
      await page.click('#later'); eq(await page.$eval('#a', (el) => el.hidden), true, 'data-close closes it');
    },
  },
  {
    name: 'alert: actions-placement="end" puts the buttons beside the message',
    async run({ mount, page, assert }) {
      await mount('<div style="width:700px"><sav-alert id="a" actions-placement="end">A new version is ready.<sav-button slot="actions">Reload</sav-button></sav-alert></div>');
      const r = await page.$eval('#a', (el) => { const m = el.shadowRoot.querySelector('.msg').getBoundingClientRect(), a = el.shadowRoot.querySelector('.act').getBoundingClientRect(); return { beside: a.left >= m.right - 1, sameRow: Math.abs((a.top + a.bottom) / 2 - (m.top + m.bottom) / 2) < 12 }; });
      assert.ok(r.beside && r.sameRow, JSON.stringify(r));
    },
  },
  {
    name: 'toast: actions option, waits for an answer, Undo runs and closes',
    async run({ mount, page, eq, keys }) {
      await mount('<p>page</p>');
      await page.evaluate(() => { window.undone = 0; window.t = Sav.toast('Message deleted', { actions: [{ label: 'Undo', onClick: () => window.undone++ }] }); });
      eq(await page.evaluate(() => [window.t.duration, window.t.querySelectorAll('[slot="actions"]').length]), [0, 1], 'no timer, one button');
      await page.evaluate(() => window.t.querySelector('sav-button').focus());
      await keys('Enter'); await page.waitForTimeout(400);
      eq(await page.evaluate(() => [window.undone, window.t.isConnected]), [1, false], 'Undo ran and the toast went away');
      // with a duration the timer waits while the keyboard is on a button
      await page.evaluate(() => { window.t2 = Sav.toast('Saved', { duration: 600, actions: [{ label: 'Open', close: false }] }); window.t2.querySelector('sav-button').focus(); });
      await page.waitForTimeout(1000);
      eq(await page.evaluate(() => window.t2.isConnected), true, 'still there while focused');
      await page.evaluate(() => document.querySelector('p').setAttribute('tabindex', '-1') || document.querySelector('p').focus());
      await page.waitForTimeout(1000);
      eq(await page.evaluate(() => window.t2.isConnected), false, 'goes away once the focus leaves');
    },
  },
];
