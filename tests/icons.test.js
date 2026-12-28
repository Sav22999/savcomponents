/* The icons that the components draw by themselves are in the library: they show also where the icon set cannot be reached */
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const SRC = fs.readFileSync(path.join(__dirname, '..', 'dist', 'sav.js'), 'utf8');

/** Pretends that the media has reached its end (the Chromium of the tests plays no mp4). */
const end = (el) => {
  const m = el.video || el.audio || el.shadowRoot.querySelector('video, audio');
  Object.defineProperty(m, 'ended', { value: true, configurable: true });
  m.dispatchEvent(new Event('ended'));
};

module.exports = [
  {
    name: 'icons: every icon written in a component is built in',
    async run({ mount, page, eq, assert }) {
      const used = new Set();
      for (const m of SRC.matchAll(/<sav-icon [^>]*?name="([a-z0-9-]+)"/g)) used.add(m[1]);
      for (const m of SRC.matchAll(/\b(?:svgIcon|ic)\(([^()]*)\)/g)) {
        // the first argument only (the second one is a class), with both sides of a condition
        for (const q of m[1].split(',')[0].matchAll(/(?<![=!]= )'([a-z0-9-]+)'/g)) used.add(q[1]);
      }
      assert.ok(used.size > 30, `icons found in dist/sav.js: ${used.size}`);
      await mount('');
      const missing = await page.evaluate((names) => names.filter((n) => !window.Sav.icons[n]), [...used]);
      eq(missing.filter((n) => n !== 'layout-dashboard'), [], 'not in the library'); // that one is the example of a comment
    },
  },
  {
    name: 'icons: the players show all their icons, Replay included, when the icon set cannot be reached',
    async run({ mount, page, eq }) {
      const asked = [];
      await page.route('**/icons/**', (r) => { asked.push(r.request().url()); return r.fulfill({ status: 200, contentType: 'image/svg+xml', body: '' }); });
      await mount('<sav-video label="Demo" replay-label="Watch again" controls="play skip seek time mute volume speed loop captions pip fullscreen"></sav-video><sav-audio title="Demo" controls="play skip seek time mute volume speed loop"></sav-audio>');
      for (const tag of ['sav-video', 'sav-audio']) await page.$eval(tag, end);
      await page.waitForTimeout(100);
      const empty = await page.evaluate(() => ['sav-video', 'sav-audio'].flatMap((tag) => [...document.querySelector(tag).shadowRoot.querySelectorAll('sav-icon')]
        .filter((i) => !i.shadowRoot.querySelector('svg')?.childElementCount).map((i) => `${tag} ${i.getAttribute('name')}`)));
      eq(empty, [], 'icons without a drawing');
      eq(await page.$eval('sav-video', (v) => v.shadowRoot.querySelector('.play sav-icon').getAttribute('name')), 'rotate-ccw', 'the big button is Replay');
      eq(asked, [], 'nothing asked to the icon set');
    },
  },
];
