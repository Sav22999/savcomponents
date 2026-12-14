/* WCAG 1.4.10 Reflow and 1.4.12 Text spacing, on every demo of docs/components.js:
   - at 320 CSS pixels wide (a 1280 px screen at 400% zoom) nothing makes the page scroll sideways;
   - with the text spacing of 1.4.12 (line height 1.5, letters .12em, words .16em, paragraphs 2em), applied inside the
     shadow roots too, no text gets cut that was whole before. */
'use strict';
const demos = require('./demos.js');

/** the parts that cut their text (overflow hidden or clip, content larger than the box, no ellipsis on purpose);
    spacing: true first applies the spacing of WCAG 1.4.12 to the page and to every shadow root */
const CLIPPED = (spacing) => {
  const roots = [document];
  const all = (root) => { for (const el of root.querySelectorAll('*')) if (el.shadowRoot) { roots.push(el.shadowRoot); all(el.shadowRoot); } };
  all(document);
  if (spacing) {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync('* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; } p { margin-bottom: 2em !important; }');
    for (const r of roots) r.adoptedStyleSheets = [...r.adoptedStyleSheets, sheet];
  }
  return new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => {
    const out = [];
    roots.forEach((r, ri) => {
      let i = 0;
      for (const el of r.querySelectorAll('*')) {
        i++;
        const cs = getComputedStyle(el);
        if (!/hidden|clip/.test(cs.overflowX + cs.overflowY) || cs.textOverflow === 'ellipsis' || cs.display === 'none' || el.matches('.sr')) continue;
        if (!el.textContent.trim() && !el.querySelector('slot')) continue;
        const b = el.getBoundingClientRect();
        if (b.width < 2 || b.height < 2) continue;
        const cut = (/hidden|clip/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 2) || (/hidden|clip/.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 2);
        if (cut) out.push(`${ri}:${i}:${(r.host ? `${r.host.localName} >> ` : '') + el.localName + (typeof el.className === 'string' && el.className ? `.${el.className.split(' ')[0]}` : '')}`);
      }
    });
    done(out);
  })));
};

module.exports = [
  {
    name: 'reflow: no demo scrolls sideways at 320 px',
    async run({ mount, page, eq }) {
      await page.setViewportSize({ width: 320, height: 640 });
      const wide = [];
      for (const d of demos) {
        await mount(d.html, { reducedMotion: 'reduce', settle: 200 });
        const w = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (w > 1) wide.push(`${d.id}: ${w}px too wide`);
      }
      eq(wide, [], 'demos wider than the screen');
    },
  },
  {
    name: 'text spacing: no text gets cut with the spacing of WCAG 1.4.12',
    async run({ mount, page, eq }) {
      // the check itself: a box that holds its words only with the normal spacing (sized on the text, whatever the font)
      await mount('<div id="box" style="display:inline-block;white-space:nowrap;line-height:1.2;overflow:hidden">Some words fit here</div>');
      await page.$eval('#box', (b) => { const r = b.getBoundingClientRect(); Object.assign(b.style, { display: 'block', whiteSpace: 'normal', width: `${Math.ceil(r.width) + 4}px`, height: `${Math.ceil(r.height) + 2}px` }); });
      eq([(await page.evaluate(CLIPPED, false)).length, (await page.evaluate(CLIPPED, true)).length], [0, 1], 'the check finds cut text');
      const cut = {};
      for (const d of demos) {
        await mount(d.html, { reducedMotion: 'reduce', settle: 200 });
        const before = new Set(await page.evaluate(CLIPPED, false));
        const after = (await page.evaluate(CLIPPED, true)).filter((x) => !before.has(x));
        if (after.length) cut[d.id] = [...new Set(after.map((x) => x.split(':')[2]))];
      }
      eq(cut, {}, 'text cut by the spacing, by demo');
    },
  },
];
