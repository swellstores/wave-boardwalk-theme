// Puts the demo marketplace into the swell-apps store's TEST environment, and takes it out again.
//   node demo/import.mjs            makes what is missing (safe to run again)
//   node demo/import.mjs --remove   deletes exactly what demo/ledger.json says it made
// Sellers are written straight to Seller Desk's model, already approved: an application would email the store's administrators.
import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomBytes } from 'node:crypto';
import * as catalog from './catalog.mjs';

const HERE = new URL('.', import.meta.url).pathname;
const LEDGER = join(HERE, 'ledger.json');
const PHOTOS = '/Users/eric/swell-apps/wave/dev/results/demo';
const TAG = 'boardwalk-demo';
const tmp = mkdtempSync(join(tmpdir(), 'boardwalk-'));
const ledger = existsSync(LEDGER) ? JSON.parse(readFileSync(LEDGER, 'utf8')) : { attributes: {}, categories: {}, files: {}, sellers: {}, pages: {}, products: {} };
ledger.versions ??= {};
const keep = () => writeFileSync(LEDGER, `${JSON.stringify(ledger, null, 2)}\n`);

let n = 0;
const run = (args) => new Promise((ok, no) => execFile('swell', args, { maxBuffer: 5e7, cwd: tmp }, (err, out, e) => (err ? no(new Error(`${args.slice(0, 3).join(' ')}: ${e || out}`)) : ok(out))));
async function api(method, path, body) {
  const args = ['api', method, path];
  if (body) { const f = join(tmp, `${n++}.json`); writeFileSync(f, JSON.stringify(body)); args.push('--body', f); }
  const out = await run(args);
  const at = out.search(/[{[]/);
  const r = at < 0 ? null : JSON.parse(out.slice(at));
  if (r?.errors) throw new Error(`${method} ${path}: ${JSON.stringify(r.errors)}`);
  return r;
}
async function each(list, limit, fn) {
  const queue = [...list.entries()];
  await Promise.all(Array.from({ length: limit }, async () => { for (let x; (x = queue.shift());) await fn(x[1], x[0]); }));
}
const once = async (kind, key, make) => {
  if (!ledger[kind][key]) { ledger[kind][key] = await make(); keep(); process.stdout.write('.'); }
  return ledger[kind][key];
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const store = (await run(['whoami'])).match(/^- .*?, (\S+) \(current\)/m)?.[1];
if (store !== 'swell-apps') throw new Error(`The current store is ${store}, not swell-apps`);

if (process.argv.includes('--remove')) {
  for (const [kind, path] of [['products', '/products'], ['pages', '/content/pages'], ['sellers', '/apps/seller_desk/sellers'], ['categories', '/categories'], ['attributes', '/attributes'], ['files', '/:files']]) {
    await each(Object.entries(ledger[kind]).reverse(), 4, async ([key, rec]) => { await api('delete', `${path}/${rec.id ?? rec}`).catch((e) => console.error(key, e.message.slice(0, 200))); delete ledger[kind][key]; keep(); });
  }
  process.exit(0);
}

const upload = (id) => once('files', id, async () => {
  const [set, name] = id.split('/');
  const bytes = readFileSync(join(PHOTOS, `${set}-demo`, 'images', `${name}.webp`));
  const f = await api('post', '/:files', { data: { $base64: bytes.toString('base64') }, content_type: 'image/webp', filename: `${name.replace('product__', '').replace('__', '-')}.webp` });
  return { id: f.id, url: f.url, content_type: f.content_type, length: f.length, md5: f.md5, filename: f.filename, width: 1024, height: 1024 };
});

const ATTRIBUTES = { material: ['Material', true], bulb: ['Bulb'], holds: ['Holds'], care: ['Care'], sheets: ['Pages'], nib: ['Nib metal'], roast: ['Roast', true], run: ['Printed'], ages: ['Ages', true], light: ['Light'] };
await each(Object.entries(ATTRIBUTES), 4, ([id, [name, filterable]]) => once('attributes', id, async () => (await api('post', '/attributes', { id, name, type: 'short_text', visible: true, filterable: Boolean(filterable) })).id));

const photos = new Set([...catalog.sellers.flatMap((s) => [s.banner, ...s.products.flatMap((p) => p[4])]), ...catalog.own.flatMap((p) => p[4]), ...Object.values(catalog.departmentPhotos)].filter(Boolean));
await each([...photos], 5, upload);

// One root, so the other themes on this store gain one top-level category and not twelve
const root = await once('categories', 'departments', async () => (await api('post', '/categories', { name: 'Departments', slug: 'departments', active: true, navigation: false, sort: 90 })).id);
for (const [sort, [slug, name, parent, description]] of catalog.departments.entries()) {
  await once('categories', slug, async () => (await api('post', '/categories', {
    name, slug, parent_id: parent ? ledger.categories[parent] : root, active: true, sort, description: description ? `<p>${description}</p>` : null, images: [{ file: ledger.files[catalog.departmentPhotos[slug]] }],
  })).id);
}

const sellersRoot = (await api('get', '/categories?where[slug]=sellers&fields=id&limit=1')).results[0]?.id;
if (!sellersRoot) throw new Error('Seller Desk has not made its Sellers category yet');
for (const s of [...catalog.sellers].reverse()) {
  const slug = s.name.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  await once('sellers', s.name, async () => {
    const seller = await api('post', '/apps/seller_desk/sellers', {
      name: s.name, slug, sku_prefix: slug.toUpperCase().slice(0, 24).replace(/-+$/, ''), status: 'setup', account_id: randomBytes(12).toString('hex'), email: `${slug.slice(0, 30)}@example.com`, country: 'US',
      about: s.about, ships_from: s.ships_from, handling_days: s.handling_days, shipping_policy: s.shipping_policy, returns_policy: s.returns_policy, banner: s.banner ? ledger.files[s.banner] : null,
      internal_notes: TAG, date_first_live: new Date().toISOString(),
    });
    ledger.sellers[s.name] = { id: seller.id }; keep();
    const page = await once('categories', `seller:${slug}`, async () => (await api('post', '/categories', { name: s.name, slug, parent_id: sellersRoot, active: false, navigation: false, theme_template: 'seller', $app: { seller_desk: { seller_id: seller.id } } })).id);
    await api('put', `/apps/seller_desk/sellers/${seller.id}`, { category_id: page });
    await api('put', `/apps/seller_desk/sellers/${seller.id}`, { stripe: { account_id: `acct_demo${seller.id.slice(-8)}`, ready: true } });
    return { id: seller.id, slug, page };
  });
}
console.log('\nsellers', Object.keys(ledger.sellers).length);
await wait(8000);

const all = [...catalog.own.map((p) => [p, null]), ...catalog.sellers.flatMap((s) => s.products.map((p) => [p, s]))];
// departments mixed, so "newest" isn't one shop after another
const mixed = all.map((x, i) => [((i * 37) % all.length), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
await each(mixed, 5, ([[slug, name, price, department, pics, facts, description, extra], seller]) => once('products', slug, async () => {
  const [option, values] = extra.options ?? [];
  const p = await api('post', '/products', {
    name, slug, price, type: 'standard', active: true, tags: [TAG], description: `<p>${description}</p>`, category_id: ledger.categories[department], attributes: facts, stock_tracking: true,
    ...(extra.sale ? { sale: true, sale_price: extra.sale } : {}),
    images: pics.map((x) => ({ file: ledger.files[x], caption: name })),
    ...(option ? { options: [{ name: option, variant: true, required: true, active: true, input_type: 'select', values: values.map(([v, more]) => ({ name: v, price: more })) }] } : {}),
    ...(seller ? { $app: { seller_desk: { seller_id: ledger.sellers[seller.name].id } } } : {}),
  });
  ledger.products[slug] = p.id; keep();
  if (!option && extra.stock) await api('post', '/products:stock', { parent_id: p.id, quantity: extra.stock, reason: 'received' });
  // Outdoors lists its sub-departments' products too; Kitchen & Table doesn't, to show a department that only has parts
  if (['packs-bags', 'layers'].includes(department)) await api('post', '/categories:products', { parent_id: ledger.categories.outdoors, product_id: p.id });
  return p.id;
}));
console.log('\nproducts', Object.keys(ledger.products).length);
// A product opens on its newest version, so they are made again last first: it then opens on the first one listed
await each(mixed.filter(([p]) => p[7]?.options), 3, ([[slug, , , , , , , extra]]) => once('versions', slug, async () => {
  const id = ledger.products[slug];
  const values = (await api('get', `/products/${id}?fields=options`)).options[0].values;
  for (const v of (await api('get', `/products/${id}/variants?limit=50&fields=id`)).results) await api('delete', `/products:variants/${v.id}`);
  for (const [i, v] of [...values.entries()].reverse()) {
    const made = await api('post', '/products:variants', { parent_id: id, name: v.name, active: true, option_value_ids: [v.id] });
    const quantity = i === values.length - 1 && slug === 'grid-fleece' ? 0 : Math.max(1, Math.floor(extra.stock / values.length));
    if (quantity) await api('post', '/products:stock', { parent_id: id, variant_id: made.id, quantity, reason: 'received' });
  }
  return id;
}));

for (const [slug, title, template, content] of catalog.pages) await once('pages', slug, async () => (await api('post', '/content/pages', { title, slug, content, published: true, ...(template ? { theme_template: template } : {}) })).id);
for (const s of catalog.sellers.filter((x) => x.away)) {
  await wait(15000);
  await api('put', `/apps/seller_desk/sellers/${ledger.sellers[s.name].id}`, { status: 'away', away_until: s.away.until, away_message: s.away.message });
}
console.log('done');
