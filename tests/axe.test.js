/* axe-core (MPL-2.0) on every demo of the documentation: roles, names, ARIA references, labels and contrast.
   Soft (the default style) in light and dark mode always; the other styles (contrast and label in name) on CI, or with
   SAV_ALL_STYLES=1, because they take a few minutes. */
'use strict';
const demos = require('./demos.js');

// rules about the whole page, not the components: the test page is only a stack of demos
const PAGE_RULES = { region: { enabled: false }, 'landmark-one-main': { enabled: false }, 'page-has-heading-one': { enabled: false }, 'landmark-unique': { enabled: false } };

async function scan(t, o, axeOptions) {
  const found = [];
  for (const d of demos) {
    await t.mount(d.html, { reducedMotion: 'reduce', settle: 250, ...o });
    for (const line of await t.axe(axeOptions)) found.push(`${d.id}: ${line}`);
  }
  t.eq(found, [], `axe found ${found.length} problem(s)`);
}

const tests = ['light', 'dark'].map((theme) => ({
  name: `axe: every demo, Soft ${theme}`,
  run: (t) => scan(t, { theme }, { rules: PAGE_RULES }),
}));

if (process.env.CI || process.env.SAV_ALL_STYLES) {
  for (const style of ['tilt', 'sharp', 'brutal', 'glass']) {
    tests.push({
      name: `axe: every demo, ${style[0].toUpperCase() + style.slice(1)} light and dark (contrast, label in name)`,
      async run(t) {
        for (const theme of ['light', 'dark']) await scan(t, { theme, style }, { runOnly: ['color-contrast', 'label-content-name-mismatch'] });
      },
    });
  }
}

module.exports = tests;
