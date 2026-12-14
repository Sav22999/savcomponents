/* A strict Content-Security-Policy with Trusted Types (tests/csp.html, header sent by tests/run.js):
   every demo works without inline styles or scripts, and every HTML the library writes goes through its "sav" policy */
'use strict';
const demos = require('./demos.js');

module.exports = [
  {
    name: 'csp: every demo under a strict policy with Trusted Types, no violation',
    async run({ page, base, eq }) {
      await page.addInitScript(() => {
        window.__csp = [];
        document.addEventListener('securitypolicyviolation', (e) => window.__csp.push(`${e.violatedDirective} ${e.blockedURI} ${e.sample || ''}`.trim()));
      });
      const seen = {};
      for (const d of demos) {
        await page.goto(`${base}/tests/csp.html`);
        await page.evaluate((html) => {
          const policy = trustedTypes.createPolicy('test', { createHTML: (s) => s });
          // the demos' own scripts, style elements and inline handlers are left out (not allowed here: they belong to the page,
          // not to the library), their style attributes are set through the CSSOM
          const clean = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/\son[a-z]+="[^"]*"/g, '').replace(/\sstyle="/g, ' data-test-style="');
          document.body.innerHTML = policy.createHTML(clean);
          document.querySelectorAll('[data-test-style]').forEach((el) => { el.style.cssText = el.dataset.testStyle; });
        }, d.html);
        await page.waitForTimeout(200);
        const v = await page.evaluate(() => window.__csp);
        if (v.length) seen[d.id] = [...new Set(v)].slice(0, 4);
      }
      eq(seen, {}, 'violations by demo');
    },
  },
  {
    name: 'csp: popups, toasts and charts open and draw under the strict policy',
    async run({ page, base, eq, assert }) {
      await page.addInitScript(() => {
        window.__csp = [];
        document.addEventListener('securitypolicyviolation', (e) => window.__csp.push(`${e.violatedDirective} ${e.sample || ''}`.trim()));
      });
      await page.goto(`${base}/tests/csp.html`);
      await page.evaluate(() => {
        const policy = trustedTypes.createPolicy('test', { createHTML: (s) => s });
        document.body.innerHTML = policy.createHTML(`<sav-select id="se" label="Fruit"><option value="a">Apple</option><option value="p">Pear</option></sav-select>
          <sav-date-picker id="dp" label="Day" value="2026-11-16"></sav-date-picker>
          <sav-color-picker id="cp" label="Colour" value="#3b82f6" swatches="#ef4444,#3b82f6"></sav-color-picker>
          <sav-chart-bar id="cb" label="Sales" data='{"labels":["Q1","Q2"],"series":[{"name":"A","values":[3,5]}]}'></sav-chart-bar>
          <sav-table sortable><table><thead><tr><th>Name</th></tr></thead><tbody><tr><td>B</td></tr><tr><td>A</td></tr></tbody></table></sav-table>`);
      });
      await page.waitForTimeout(250);
      await page.$eval('#se', (el) => el.show());
      await page.waitForTimeout(200);
      eq(await page.$eval('#se', (el) => el.open), true, 'the select opens');
      await page.keyboard.press('Escape');
      await page.$eval('#dp', (el) => el.show());
      await page.waitForTimeout(200);
      assert.ok(await page.$eval('#dp', (el) => !!el.shadowRoot.querySelector('.cell.sel')), 'the calendar draws');
      await page.keyboard.press('Escape');
      // a swatch keeps its colour, set through the CSSOM
      eq(await page.$eval('#cp', (el) => el.shadowRoot.querySelector('.sws button').style.getPropertyValue('--_v').trim()), '#ef4444', 'swatch colour');
      await page.evaluate(() => Sav.toast('Saved', { actions: [{ label: 'Undo' }] }));
      await page.waitForTimeout(200);
      assert.ok(await page.evaluate(() => !!document.querySelector('sav-alert, sav-toast')), 'the toast shows');
      eq(await page.$eval('sav-table th', (th) => getComputedStyle(th.querySelector('.sav-th-sort') || th).cursor), 'pointer', 'the table rules apply');
      eq(await page.evaluate(() => window.__csp), [], 'no violation');
    },
  },
];
