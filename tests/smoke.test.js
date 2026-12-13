/* Every component of dist/sav.js is defined, starts without errors and can be removed again */
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const NAMES = [...fs.readFileSync(path.join(__dirname, '..', 'dist', 'sav.js'), 'utf8').matchAll(/define\('(sav-[a-z0-9-]+)'/g)].map((m) => m[1]);

module.exports = [
  {
    name: `smoke: all ${NAMES.length} components start and stop without errors`,
    async run({ mount, page, eq, assert }) {
      assert.ok(NAMES.length > 50, `components found in dist/sav.js: ${NAMES.length}`);
      await mount('<main id="box"></main>');
      const missing = await page.evaluate((names) => names.filter((n) => !customElements.get(n)), NAMES);
      eq(missing, [], 'every define() registered its element');
      // each one alone, with a label and some text, then removed
      await page.evaluate((names) => {
        const box = document.getElementById('box');
        for (const n of names) {
          const el = document.createElement(n);
          el.setAttribute('label', 'Test');
          el.textContent = 'Test';
          box.append(el);
        }
      }, NAMES);
      await page.waitForTimeout(500);
      await page.evaluate(() => { document.getElementById('box').innerHTML = ''; });
      await page.waitForTimeout(200);
    },
  },
  {
    name: 'smoke: Sav.version matches the headers of dist/sav.js and dist/sav.css',
    async run({ page, mount, eq, assert }) {
      await mount('');
      const v = await page.evaluate(() => window.Sav.version);
      const js = fs.readFileSync(path.join(__dirname, '..', 'dist', 'sav.js'), 'utf8').slice(0, 600);
      const css = fs.readFileSync(path.join(__dirname, '..', 'dist', 'sav.css'), 'utf8').slice(0, 600);
      assert.match(v, /^\d+\.\d+\.\d+$/);
      assert.ok(js.includes(v), `the header of sav.js names ${v}`);
      assert.ok(css.includes(v), `the header of sav.css names ${v}`);
      const log = fs.readFileSync(path.join(__dirname, '..', 'CHANGELOG.md'), 'utf8');
      eq(new RegExp(`^## ${v.replace(/\./g, '\\.')} — \\d{4}-\\d{2}-\\d{2}$`, 'm').test(log), true, `CHANGELOG.md has a section for ${v}`);
    },
  },
];
