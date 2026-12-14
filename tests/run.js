#!/usr/bin/env node
/* Browser tests of SavComponents, run before every release (.github/workflows/release.yml).
 *
 *   node tests/run.js            every test
 *   node tests/run.js picker     only the tests whose name contains "picker"
 *
 * Needs Playwright (Apache-2.0) and its Chromium: npm install --no-save playwright && npx playwright install chromium.
 * A small static server serves this repository on a free local port (127.0.0.1 only); every test gets a new page,
 * mounts its markup in tests/page.html (dist/sav.css and dist/sav.js) and fails on any error in the page. */
'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png' };

/** A strict policy, as a careful site would send it: no inline scripts or styles, no eval, Trusted Types for every HTML sink
    (the library brings its own "sav" policy; "test" is the one tests/csp.test.js uses to put the markup in) */
const CSP = "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'self'; "
  + "require-trusted-types-for 'script'; trusted-types sav test";

/** Serves files of the repository, read-only; paths that leave it are refused */
function serve() {
  const server = http.createServer((req, res) => {
    let rel;
    try { rel = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400).end(); return; }
    // v/0.0.0/ is the minified build of tests/min.test.js (tests/output/min/): served like a release, so it finds the icons
    if (rel.startsWith('/v/0.0.0/')) rel = '/tests/output/min/' + rel.slice('/v/0.0.0/'.length);
    const file = path.resolve(ROOT, '.' + rel);
    if (req.method !== 'GET' || (file !== ROOT && !file.startsWith(ROOT + path.sep))) { res.writeHead(403).end(); return; }
    fs.readFile(file, (err, body) => {
      if (err) { res.writeHead(404).end(); return; }
      const head = { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' };
      if (rel === '/tests/csp.html') head['Content-Security-Policy'] = CSP;
      res.writeHead(200, head).end(body);
    });
  });
  return new Promise((ok) => server.listen(0, '127.0.0.1', () => ok(server)));
}

/** What every test receives */
function tools(page, base) {
  const t = {
    page,
    /** the address of the local server (http://127.0.0.1:port) */
    base,
    assert,
    eq: (actual, expected, msg) => assert.deepEqual(actual, expected, msg),
    wait: (ms = 50) => page.waitForTimeout(ms),
    /** Puts the markup in a fresh copy of tests/page.html; options: lang, dir, reducedMotion, forcedColors ('active'), theme ('light' | 'dark'),
        style ('tilt'…), lib ('v/x.y.z'), min (true: the .min files of lib) */
    async mount(html, o = {}) {
      if (o.reducedMotion) await page.emulateMedia({ reducedMotion: o.reducedMotion });
      if (o.forcedColors) await page.emulateMedia({ forcedColors: o.forcedColors });
      await page.goto(`${base}/tests/page.html${o.lib ? `?lib=${encodeURIComponent(o.lib)}${o.min ? '&min=1' : ''}` : ''}`);
      await page.evaluate(({ html, lang, dir, theme, style }) => {
        if (lang) document.documentElement.lang = lang;
        if (theme) document.documentElement.classList.add(`sav-theme-${theme}`);
        if (style) document.documentElement.classList.add(`sav-style-${style}`);
        if (dir) document.documentElement.dir = dir;
        document.body.innerHTML = html;
        // scripts put in with innerHTML do not run: run them as the docs do (each in a block of its own)
        document.querySelectorAll('body script').forEach((old) => { const s = document.createElement('script'); s.textContent = `{\n${old.textContent}\n}`; old.replaceWith(s); });
      }, { html, lang: o.lang, dir: o.dir, theme: o.theme, style: o.style });
      await page.waitForTimeout(o.settle ?? 150);
    },
    /** Runs axe-core (MPL-2.0) on the page: the violations as short lines, [] when there are none */
    async axe(options = {}) {
      await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
      return page.evaluate(async (opt) => {
        const r = await window.axe.run(document, { resultTypes: ['violations'], ...opt });
        return r.violations.flatMap((v) => v.nodes.map((n) => `${v.id} (${v.impact}): ${n.target.flat().join(' >> ')}: ${n.failureSummary.split('\n').slice(1, 2).join('').trim()}`));
      }, options);
    },
    /** Presses keys one after another */
    async keys(...ks) { for (const k of ks) await page.keyboard.press(k); await page.waitForTimeout(30); },
    /** Types text quickly (as one word for type-ahead) */
    async type(text) { await page.keyboard.type(text); await page.waitForTimeout(30); },
    /** Lets the type-ahead buffer expire */
    pause: () => page.waitForTimeout(800),
    /** The focused element, followed into open shadow roots: { host, el } with id/text/dataset of each */
    focused: () => page.evaluate(() => {
      let a = document.activeElement, host = null;
      while (a?.shadowRoot?.activeElement) { host = a; a = a.shadowRoot.activeElement; }
      const d = (e) => e && { id: e.id, tag: e.localName, text: e.textContent.trim(), label: e.getAttribute('label'), data: { ...e.dataset } };
      return { host: d(host), el: d(a) };
    }),
    prop: (sel, name) => page.evaluate(([s, n]) => document.querySelector(s)[n], [sel, name]),
    /** Runs fn(element) in the page */
    on: (sel, fn, arg) => page.$eval(sel, fn, arg),
  };
  return t;
}

(async () => {
  const filter = (process.argv[2] || '').toLowerCase();
  const files = fs.readdirSync(__dirname).filter((f) => f.endsWith('.test.js')).sort();
  const tests = files.flatMap((f) => require(path.join(__dirname, f)).map((t) => ({ ...t, file: f })))
    .filter((t) => !filter || t.name.toLowerCase().includes(filter));
  const server = await serve();
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch();
  let failed = 0;
  for (const test of tests) {
    const ctx = await browser.newContext({ viewport: { width: 1024, height: 800 }, locale: 'en-GB' });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    const started = Date.now();
    try {
      await test.run(tools(page, base));
      assert.deepEqual(errors, [], 'errors in the page');
      console.log(`  ok    ${test.name} (${Date.now() - started} ms)`);
    } catch (e) {
      failed++;
      console.log(`  FAIL  ${test.name}  [${test.file}]\n        ${String(e.message).split('\n').join('\n        ')}`);
    }
    await ctx.close();
  }
  await browser.close();
  server.close();
  console.log(`\n${tests.length - failed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
