/* The demos of the documentation (docs/components.js), for the tests that check every component as the site shows it */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'docs', 'components.js'), 'utf8'), ctx);
/** [{ id, name, html }]: every demo of a component together, as on its page */
module.exports = ctx.window.SAVC_DOCS
  .filter((d) => d.demos?.length)
  .map((d) => ({ id: d.id, name: d.name, html: d.demos.map((x) => `<section class="demo-view" data-demo="${x.title.replace(/"/g, '&quot;')}">${x.html}</section>`).join('\n') }));
