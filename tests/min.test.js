/* The minified copies that tools/release.sh makes with esbuild (MIT): built here from dist/ with the same settings
   (minify, the /*! header kept), then every component and every demo of the docs must work with them as with dist/ */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const demos = require('./demos.js');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(__dirname, 'output', 'min');
const NAMES = [...fs.readFileSync(path.join(ROOT, 'dist', 'sav.js'), 'utf8').matchAll(/define\('(sav-[a-z0-9-]+)'/g)].map((m) => m[1]);

function build() {
  const esbuild = require('esbuild');
  fs.mkdirSync(OUT, { recursive: true });
  for (const [file, loader] of [['sav.js', 'js'], ['sav.css', 'css']]) {
    const src = fs.readFileSync(path.join(ROOT, 'dist', file), 'utf8');
    const { code } = esbuild.transformSync(src, { loader, minify: true, legalComments: 'inline' });
    fs.writeFileSync(path.join(OUT, file.replace('.', '.min.')), code);
  }
  return { js: fs.statSync(path.join(OUT, 'sav.min.js')).size, full: fs.statSync(path.join(ROOT, 'dist', 'sav.js')).size };
}

module.exports = [
  {
    name: 'min: the minified files keep the header, every component and every demo',
    async run({ mount, page, eq, assert }) {
      const size = build();
      assert.ok(size.js < size.full * 0.8, `sav.min.js is smaller: ${size.js} of ${size.full} bytes`);
      const head = fs.readFileSync(path.join(OUT, 'sav.min.js'), 'utf8').slice(0, 300);
      assert.match(head, /SavComponents v\d+\.\d+\.\d+/, 'the /*! header with the version stays');
      await mount('<main id="box"></main>', { lib: 'v/0.0.0', min: true });
      eq(await page.evaluate(() => [...document.scripts].map((s) => s.src.split('/').pop()).filter(Boolean)), ['sav.min.js'], 'the page runs sav.min.js');
      eq(await page.evaluate((names) => names.filter((n) => !customElements.get(n)), NAMES), [], 'every element is defined');
      // every demo, as on the docs pages (an error in the page fails the test)
      for (const d of demos) await mount(d.html, { lib: 'v/0.0.0', min: true, reducedMotion: 'reduce', settle: 120 });
    },
  },
];
