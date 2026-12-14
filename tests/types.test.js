/* Editor and tool support, generated from the library itself and from the docs, never written by hand:
     dist/custom-elements.json      the Custom Elements Manifest (schema 1.0.0): tags, attributes, properties, events, slots, parts
     dist/vscode.html-data.json     VS Code custom data ("html.customData"): completion and hover docs for every tag and attribute
     dist/sav.d.ts                  TypeScript: an interface per element, HTMLElementTagNameMap and the Sav global
   The test fails when one of them is out of date; UPDATE_TYPES=1 sh tools/test.sh types writes them again.
   What a component observes comes from the browser (observedAttributes, accessors); words come from docs/components.js. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://www.savcomponents.com';
const OUT = { cem: 'dist/custom-elements.json', vscode: 'dist/vscode.html-data.json', dts: 'dist/sav.d.ts' };
// accessors that are public API even when no attribute of the same name is observed
const PUBLIC_PROPS = new Set(['value', 'checked', 'open', 'form', 'validity', 'validationMessage', 'willValidate', 'labels', 'indeterminate', 'selected', 'pressed', 'current', 'page']);
// accessors the elements share from SavElement and the form base: internal
const SKIP_PROPS = new Set(['internals', 'native', 'shadowRoot']);
// attributes that are on or off, as on the native form controls
const BOOLEAN_ATTRS = new Set(['disabled', 'required', 'readonly', 'multiple', 'checked', 'open', 'indeterminate', 'autofocus']);

const docs = (() => {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'docs', 'components.js'), 'utf8'), ctx);
  return ctx.window.SAVC_DOCS;
})();
const split = (s) => String(s).split(' · ').map((x) => x.trim()).filter(Boolean);
const plain = (html) => String(html ?? '').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const camel = (a) => a.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const kebab = (p) => p.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());

/** the types props() gives each property, read from the source: { SavButton: { variant: 'String', … } } */
function propTypes() {
  const src = fs.readFileSync(path.join(ROOT, 'dist', 'sav.js'), 'utf8');
  const out = {};
  for (const m of src.matchAll(/props\((\w+), \{([^}]*)\}\)/g)) {
    out[m[1]] = Object.fromEntries([...m[2].matchAll(/(\w+):\s*(Boolean|String|Number)/g)].map((x) => [x[1], x[2]]));
  }
  return out;
}

/** a docs type such as "sm · md · lg" as a list of values, when it is a closed list of plain words */
function values(type) {
  const v = split(type);
  if (v.length < 2 || v.some((x) => !/^[a-z0-9][a-z0-9-]*$/i.test(x)) || /…/.test(type)) return null;
  return v;
}

async function collect(page, mount) {
  await mount('');
  const live = await page.evaluate(() => {
    const names = window.__savTags;
    const els = names.map((tag) => {
      const C = customElements.get(tag);
      const acc = {};
      for (let p = C.prototype; p && p !== HTMLElement.prototype; p = Object.getPrototypeOf(p)) {
        for (const [k, d] of Object.entries(Object.getOwnPropertyDescriptors(p))) if (!(k in acc) && d.get) acc[k] = !!d.set;
      }
      return { tag, cls: C.name, observed: [...(C.observedAttributes || [])], acc, form: !!C.formAssociated };
    });
    const sav = Object.entries(window.Sav).map(([k, v]) => [k, Array.isArray(v) ? 'array' : typeof v]);
    return { els, sav, version: window.Sav.version };
  });
  return live;
}

function model(live) {
  const types = propTypes();
  const byTag = {};
  for (const d of docs) split(d.tag).forEach((t, i) => { (byTag[t] ||= []).push({ d, main: i === 0 }); });
  return live.els.map((e) => {
    const entries = byTag[e.tag] || [];
    const main = entries.find((x) => x.main)?.d;
    const any = entries[0]?.d;
    const docAttr = (name) => {
      // a row that names several attributes ("type · name · value") shares its words, not its list of values
      for (const { d } of entries) for (const a of d.attrs || []) if (a[1] !== 'CSS' && a[1] !== 'child' && split(a[0]).includes(name)) return { type: a[1], desc: plain(a[2]), one: split(a[0]).length === 1 };
      return null;
    };
    const attributes = e.observed.filter((a) => !a.startsWith('data-') && !a.startsWith('aria-')).map((name) => {
      const doc = docAttr(name);
      const t = types[e.cls]?.[camel(name)];
      const vals = doc?.one ? values(doc.type) : null;
      const type = t === 'Boolean' || doc?.type === 'boolean' || (!t && BOOLEAN_ATTRS.has(name)) ? 'boolean' : t === 'Number' || doc?.type === 'number' ? 'number' : vals ? vals.map((v) => `'${v}'`).join(' | ') : 'string';
      return { name, type, desc: doc?.desc || (doc?.type && !vals && !['boolean', 'number', 'string', ''].includes(doc.type) ? doc.type : ''), values: vals };
    });
    const attrNames = new Set(attributes.map((a) => a.name));
    const propDocs = Object.fromEntries((main?.methods || []).filter(([sig]) => !sig.includes('(')).flatMap(([sig, desc]) => split(sig).map((n) => [n, plain(desc)])));
    const properties = Object.entries(e.acc).filter(([k]) => !k.startsWith('_') && !SKIP_PROPS.has(k) && (attrNames.has(kebab(k)) || PUBLIC_PROPS.has(k))).map(([k, settable]) => {
      const a = attributes.find((x) => x.name === kebab(k));
      const t = types[e.cls]?.[k];
      let type = 'any';
      if (t === 'Boolean' || a?.type === 'boolean') type = 'boolean';
      else if (t === 'Number') type = 'number | null';
      else if (t === 'String') type = a && a.values ? `${a.type} | null` : 'string | null';
      else if (k === 'validity') type = 'ValidityState';
      else if (k === 'validationMessage') type = 'string';
      else if (k === 'willValidate' || k === 'checked' || k === 'open' || k === 'indeterminate') type = 'boolean';
      else if (k === 'form') type = 'HTMLFormElement | null';
      else if (k === 'labels') type = 'NodeList';
      else if (a?.values) type = a.type;
      else if (a?.type === 'number') type = 'number';
      else if (a) type = 'string';
      return { name: k, type, readonly: !settable, desc: a?.desc || propDocs[k] || '' };
    }).sort((x, y) => x.name.localeCompare(y.name));
    const d = main;
    // the docs list methods as "toggle(force?)" (several in one row: "show() · hide()"); a row without brackets is a property
    const rows = d ? (d.methods || []).filter(([sig]) => !/^Sav\./.test(sig)) : [];
    const methods = rows.flatMap(([sig, desc]) => split(sig).filter((x) => x.includes('(')).map((one) => ({ name: one.replace(/\(.*$/, ''), sig: one, desc: plain(desc) })));
    return {
      tag: e.tag, cls: e.cls, id: any?.id,
      desc: main ? plain(main.desc) : any ? `Used with ${split(any.tag)[0]}: ${plain(any.name)}.` : '',
      attributes, properties,
      events: d ? (d.events || []).map(([name, desc]) => ({ name, desc: plain(desc) })) : [],
      methods,
      slots: d ? (d.slots || []).map(([name, desc]) => ({ name: name === '(default)' ? '' : name, desc: plain(desc) })) : [],
      parts: d ? (d.parts || []).map((p) => ({ name: p })) : [],
      css: d ? (d.attrs || []).filter((a) => a[1] === 'CSS').flatMap((a) => split(a[0]).filter((n) => n.startsWith('--')).map((name) => ({ name, desc: plain(a[2]) }))) : [],
    };
  });
}

function cem(m, version) {
  const decl = m.map((e) => ({
    kind: 'class', name: e.cls, tagName: e.tag, customElement: true, description: e.desc,
    attributes: e.attributes.map((a) => ({ name: a.name, ...(a.desc ? { description: a.desc } : {}), type: { text: a.type }, fieldName: camel(a.name) })),
    members: [
      ...e.properties.map((p) => ({ kind: 'field', name: p.name, type: { text: p.type }, ...(p.readonly ? { readonly: true } : {}), ...(p.desc ? { description: p.desc } : {}), ...(e.attributes.some((a) => a.name === kebab(p.name)) ? { attribute: kebab(p.name) } : {}) })),
      ...e.methods.map((x) => ({ kind: 'method', name: x.name, description: `${x.sig}: ${x.desc}` })),
    ],
    events: e.events.map((x) => ({ name: x.name, description: x.desc })),
    slots: e.slots.map((x) => ({ name: x.name, description: x.desc })),
    cssParts: e.parts,
    cssProperties: e.css.map((x) => ({ name: x.name, ...(x.desc ? { description: x.desc } : {}) })),
  }));
  return { schemaVersion: '1.0.0', readme: `SavComponents ${version}: generated from dist/sav.js and docs/components.js by tests/types.test.js.`, modules: [{
    kind: 'javascript-module', path: 'dist/sav.js', declarations: decl,
    exports: m.map((e) => ({ kind: 'custom-element-definition', name: e.tag, declaration: { name: e.cls, module: 'dist/sav.js' } })),
  }] };
}

function vscode(m) {
  return { version: 1.1, tags: m.map((e) => ({
    name: e.tag,
    description: { kind: 'markdown', value: [e.desc, e.slots.length ? `Slots: ${e.slots.map((s) => s.name || '(default)').join(', ')}.` : '', e.events.length ? `Events: ${e.events.map((x) => x.name).join(', ')}.` : ''].filter(Boolean).join('\n\n') },
    attributes: e.attributes.map((a) => ({ name: a.name, ...(a.desc ? { description: a.desc } : {}), ...(a.values ? { values: a.values.map((name) => ({ name })) } : a.type === 'boolean' ? { valueSet: 'v' } : {}) })),
    ...(e.id ? { references: [{ name: 'SavComponents docs', url: `${SITE}/#${e.id}` }] } : {}),
  })) };
}

function dts(m, sav, version) {
  const doc = (s, pad) => (s ? `${pad}/** ${s.replace(/\*\//g, '*\\/')} */\n` : '');
  const fn = Object.fromEntries(docs.flatMap((d) => (d.methods || []).filter(([sig]) => /^Sav\./.test(sig)).map(([sig, desc]) => [sig.replace(/^Sav\.|\(.*$/g, ''), `${sig}: ${plain(desc)}`])));
  const savType = { function: '(...args: any[]) => any', string: 'string', number: 'number', boolean: 'boolean', array: 'string[]', object: 'Record<string, any>' };
  let out = `/* SavComponents v${version}: TypeScript declarations. Generated from dist/sav.js and docs/components.js by tests/types.test.js
   (UPDATE_TYPES=1 sh tools/test.sh types): do not edit by hand. */\nexport {};\n\ndeclare global {\n`;
  for (const e of m) {
    out += doc(e.desc, '  ') + `  interface ${e.cls} extends HTMLElement {\n`;
    for (const p of e.properties) out += doc(p.desc, '    ') + `    ${p.readonly ? 'readonly ' : ''}${p.name}: ${p.type};\n`;
    for (const x of e.methods) {
      const params = (x.sig.match(/\((.*)\)/)?.[1] || '').split(',').map((p) => p.trim()).filter(Boolean);
      const list = params.every((p) => /^[A-Za-z_$][\w$]*\??$/.test(p)) ? params.map((p) => `${p}: any`).join(', ') : '...args: any[]';
      out += doc(`${x.sig}${x.desc ? `: ${x.desc}` : ''}`, '    ') + `    ${x.name}(${list}): any;\n`;
    }
    out += '  }\n';
  }
  out += '\n  interface HTMLElementTagNameMap {\n' + m.map((e) => `    '${e.tag}': ${e.cls};\n`).join('') + '  }\n';
  out += '\n  /** The library: window.Sav */\n  interface SavGlobal {\n' + sav.map(([k, t]) => doc(fn[k] || '', '    ') + `    ${k}: ${savType[t] || 'any'};\n`).join('') + '  }\n';
  out += '  var Sav: SavGlobal;\n}\n';
  return out;
}

module.exports = [
  {
    name: 'types: custom-elements.json, VS Code data and sav.d.ts are up to date',
    async run({ mount, page, assert }) {
      const names = [...fs.readFileSync(path.join(ROOT, 'dist', 'sav.js'), 'utf8').matchAll(/define\('(sav-[a-z0-9-]+)'/g)].map((x) => x[1]);
      await page.addInitScript((n) => { window.__savTags = n; }, names);
      const live = await collect(page, mount);
      const m = model(live);
      const files = {
        [OUT.cem]: JSON.stringify(cem(m, live.version), null, 2) + '\n',
        [OUT.vscode]: JSON.stringify(vscode(m), null, 2) + '\n',
        [OUT.dts]: dts(m, live.sav, live.version),
      };
      const stale = [];
      for (const [file, text] of Object.entries(files)) {
        const p = path.join(ROOT, file);
        const now = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
        if (now === text) continue;
        if (process.env.UPDATE_TYPES) fs.writeFileSync(p, text); else stale.push(file);
      }
      assert.deepEqual(stale, [], 'out of date: run UPDATE_TYPES=1 sh tools/test.sh types');
      assert.ok(m.length === names.length && m.every((e) => e.cls), 'every element has its class');
    },
  },
];
