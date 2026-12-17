/* Colour picker: input and change of a typed code, the suggested colours and the rainbow button after them */
'use strict';

const SWATCHES = '#ef4444,#22c55e,#3b82f6';

/** Writes down every input and change of #c, as "input #rrggbb" */
const listen = (page) => page.$eval('#c', (el) => {
  window.__log = [];
  for (const n of ['input', 'change']) el.addEventListener(n, (e) => window.__log.push(`${n} ${e.detail.value}`));
});
/** what was written since the last time */
const log = (page) => page.evaluate(() => window.__log.splice(0));
/** the buttons under the field (or in the panel, '.psw'): their name, with a star on the pressed ones */
const buttons = (page, group = '.sws:not(.psw)') => page.$eval('#c', (el, g) => [...el.shadowRoot.querySelectorAll(`${g} button`)]
  .map((b) => `${b.getAttribute('aria-label')}${b.getAttribute('aria-pressed') === 'true' ? ' *' : ''}`), group);
const isOpen = (page) => page.$eval('#c', (el) => el.isOpen);

module.exports = [
  {
    name: 'color picker: a typed code gives input, then one change when the field is left or Enter is pressed',
    async run({ mount, page, keys, type, wait, eq }) {
      await mount('<sav-color-picker id="c" label="Colour" picker="custom" value="#3b82f6"></sav-color-picker><button id="after">After</button>');
      await listen(page);
      const field = page.locator('#c').locator('.ctl');
      await field.fill('#ef4444'); eq(await log(page), ['input #ef4444'], 'typing: input only');
      await page.focus('#after'); await wait();
      eq(await log(page), ['change #ef4444'], 'leaving the field: change');
      await field.focus(); await page.focus('#after'); await wait();
      eq(await log(page), [], 'nothing typed: no change');
      await field.fill('#22c55e'); await log(page);
      await keys('Enter'); eq(await log(page), ['change #22c55e'], 'Enter: change');
      await page.focus('#after'); await wait();
      eq(await log(page), [], 'and not again when the field is left');
      await field.focus(); await keys('ControlOrMeta+a'); await type('#8b5cf6'); await log(page);
      await page.focus('#after'); await wait();
      eq(await log(page), ['change #8b5cf6'], 'key by key: one change too');
      await field.fill('#3b82f6'); await field.evaluate((el) => { el.value = '#3b82f'; el.dispatchEvent(new Event('input', { bubbles: true })); });
      await log(page); await page.focus('#after'); await wait();
      eq([await page.$eval('#c', (el) => el.value), await log(page)], ['#3b82f6', ['change #3b82f6']], 'a code left half way: the last good one, with its change');
    },
  },
  {
    name: 'color picker: a code typed in the panel gives one change, with Enter and with Escape',
    async run({ mount, page, keys, wait, eq }) {
      await mount('<sav-color-picker id="c" label="Colour" picker="custom" value="#3b82f6"></sav-color-picker>');
      await listen(page);
      for (const [key, code] of [['Enter', '#ef4444'], ['Escape', '#22c55e']]) {
        await page.$eval('#c', (el) => el.open(true)); await wait(100);
        await page.locator('#c').locator('.hx').fill(code); eq(await log(page), [`input ${code}`]);
        await keys(key); await wait(100);
        eq([await isOpen(page), await log(page)], [false, [`change ${code}`]], key);
      }
    },
  },
  {
    name: 'color picker: the rainbow button after the suggested colours opens the panel',
    async run({ mount, page, keys, wait, eq }) {
      await mount(`<sav-color-picker id="c" label="Colour" picker="custom" value="#22c55e" swatches="${SWATCHES}"></sav-color-picker>`);
      await listen(page);
      eq(await buttons(page), ['#ef4444', '#22c55e *', '#3b82f6', 'Another colour'], 'a suggested colour is the chosen one');
      eq(await buttons(page, '.psw'), ['#ef4444', '#22c55e *', '#3b82f6'], 'no rainbow in the panel');
      const any = page.locator('#c').locator('.any');
      await any.focus(); await keys('Enter'); await wait(150); eq(await isOpen(page), true, 'Enter opens it');
      eq(await page.$eval('#c', (el) => el.shadowRoot.activeElement.className), 'sv', 'with the focus in the panel');
      eq(await log(page), [], 'opening and closing change nothing');
      await keys('ArrowLeft', 'Escape'); await wait(150);
      eq((await buttons(page)).at(-1), 'Another colour *', 'a colour of your own: the rainbow is pressed');
      await page.locator('#c').locator('.sws:not(.psw) button').first().click();
      eq(await buttons(page), ['#ef4444 *', '#22c55e', '#3b82f6', 'Another colour'], 'back to a suggested one');
      await page.$eval('#c', (el) => { el.value = ''; });
      eq(await buttons(page), ['#ef4444', '#22c55e', '#3b82f6', 'Another colour'], 'no colour: none is pressed');
    },
  },
  {
    name: 'color picker: a click on the rainbow button opens the panel, another one closes it',
    async run({ mount, page, wait, eq }) {
      // enough colours to keep the button out from under the panel
      const many = Array.from({ length: 14 }, (_, i) => `#0000${(i + 16).toString(16)}`).join();
      await mount(`<sav-color-picker id="c" label="Colour" picker="custom" swatches="${many}"></sav-color-picker>`);
      const any = page.locator('#c').locator('.any');
      // a press as long as a real one: the focus moves before the click
      for (const open of [true, false, true]) { await any.click({ delay: 100 }); await wait(150); eq(await isOpen(page), open); }
    },
  },
  {
    name: 'color picker: the system picker gives input, then change when it closes',
    async run({ mount, page, eq }) {
      await mount('<sav-color-picker id="c" label="Colour" picker="native" value="#3b82f6"></sav-color-picker>');
      await listen(page);
      // the system picker cannot be driven from here: the events it sends
      await page.locator('#c').locator('.pick').evaluate((el) => { el.value = '#ef4444'; for (const n of ['input', 'change']) el.dispatchEvent(new Event(n, { bubbles: true })); });
      eq(await log(page), ['input #ef4444', 'change #ef4444']);
    },
  },
  {
    name: 'color picker: the rainbow button follows swatches, disabled, readonly and the language',
    async run({ mount, page, eq }) {
      await mount(`<sav-color-picker id="c" label="Colore" picker="custom" swatches="${SWATCHES}"></sav-color-picker>`, { lang: 'it' });
      eq((await buttons(page)).at(-1), 'Un altro colore', 'in Italian');
      for (const a of ['disabled', 'readonly']) {
        await page.$eval('#c', (el, n) => el.setAttribute(n, ''), a);
        eq(await page.$eval('#c', (el) => el.shadowRoot.querySelector('.any').disabled), true, a);
        await page.$eval('#c', (el, n) => el.removeAttribute(n), a);
      }
      await page.$eval('#c', (el) => el.removeAttribute('swatches'));
      eq(await buttons(page), [], 'no suggested colours, no rainbow');
    },
  },
];
