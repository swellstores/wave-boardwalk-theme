// Puts the demo marketplace into a store's TEST environment (swell-apps, or see store.mjs), and takes it out again.
//   node demo/import.mjs            makes what is missing (safe to run again)
//   node demo/import.mjs --remove   deletes exactly what the store's ledger in demo/ says it made
//   (--ledger ledger.json --remove takes out the first demo, Roadstead)
// Sellers are written straight to Seller Desk's model, already approved: an application would email the store's administrators.
import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomBytes } from 'node:crypto';
import * as catalog from './catalog.mjs';
import { FRONT, LEDGER as OWN } from './store.mjs';

const HERE = new URL('.', import.meta.url).pathname;
const named = process.argv.indexOf('--ledger');
if (named > 0 && !process.argv.includes('--remove')) throw new Error('--ledger is only for --remove');
const LEDGER = join(HERE, named > 0 ? process.argv[named + 1] : OWN);
const PHOTOS = join(HERE, '../../wave/dev/results/demo'); // the other themes' demo photos, in Wave's checkout next to this one
const TAG = 'boardwalk-esplanade';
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

if (process.argv.includes('--remove')) {
  for (const [kind, path] of [['products', '/products'], ['pages', '/content/pages'], ['sellers', '/apps/seller_desk/sellers'], ['categories', '/categories'], ['attributes', '/attributes'], ['files', '/:files']]) {
    await each(Object.entries(ledger[kind]).filter((x) => x[1]).reverse(), 4, async ([key, rec]) => { await api('delete', `${path}/${rec.id ?? rec}`).catch((e) => console.error(key, e.message.slice(0, 200))); delete ledger[kind][key]; keep(); });
  }
  process.exit(0);
}

// a WebP photo's size, from its header: lossy, lossless or extended
const sizeOf = (b) => {
  const kind = b.toString('latin1', 12, 16);
  if (kind === 'VP8 ') return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
  if (kind === 'VP8L') { const n = b.readUInt32LE(21); return { width: (n & 0x3fff) + 1, height: ((n >> 14) & 0x3fff) + 1 }; }
  return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
};
const upload = (id) => once('files', id, async () => {
  const [set, name] = id.split('/');
  const bytes = readFileSync(set === 'local' ? join(HERE, 'photos', `${name}.webp`) : join(PHOTOS, `${set}-demo`, 'images', `${name}.webp`));
  // now and then an upload is refused for no reason of its own
  const post = (body, tries = 4) => api('post', '/:files', body).catch(async (e) => { if (!tries) throw e; console.log('again', id); await wait(1500); return post(body, tries - 1); });
  const f = await post({ data: { $base64: bytes.toString('base64') }, content_type: 'image/webp', filename: `${name.replace('product__', '').replace('__', '-')}.webp` });
  return { id: f.id, url: f.url, content_type: f.content_type, length: f.length, md5: f.md5, filename: f.filename, ...sizeOf(bytes) };
});

// Seller Desk makes sold_by when it approves a seller; the demo's sellers skip that
const ATTRIBUTES = { material: ['Material', true], metal: ['Metal', true], stone: ['Stone', true], sold_by: ['Sold by', true] };
const existing = new Set((await api('get', '/attributes?limit=200&fields=id')).results.map((a) => a.id));
await each(Object.entries(ATTRIBUTES), 4, ([id, [name, filterable]]) => once('attributes', id, async () => existing.has(id) ? null : (await api('post', '/attributes', { id, name, type: 'short_text', visible: true, filterable: Boolean(filterable), searchable: id === 'sold_by' })).id));

const photos = new Set([...catalog.sellers.flatMap((s) => [s.banner, ...s.products.flatMap((p) => p[4])]), ...catalog.own.flatMap((p) => p[4]), ...Object.values(catalog.departmentPhotos)].filter(Boolean));
await each([...photos], 5, upload);

// One root, so the other themes on this store gain one top-level category; every product is in it too, newest first
const root = await once('categories', 'new-arrivals', async () => (await api('post', '/categories', { name: 'Everything', slug: 'new-arrivals', active: true, navigation: false, sort: 91, sorting: 'date_created desc' })).id);
for (const [sort, [slug, name, parent, description]] of catalog.departments.entries()) {
  await once('categories', slug, async () => (await api('post', '/categories', {
    name, slug, parent_id: parent ? ledger.categories[parent] : root, active: true, sort, description: description ? `<p>${description}</p>` : null, images: [{ file: ledger.files[catalog.departmentPhotos[slug]] }],
  })).id);
}

// Seller Desk makes this category when the first shop opens; on a new store it is made here the same way
const sellersRoot = (await api('get', '/categories?where[slug]=sellers&fields=id&limit=1')).results[0]?.id
  ?? (await api('post', '/categories', { name: 'Sellers', slug: 'sellers', active: true, navigation: false, theme_template: 'sellers', $app: { seller_desk: { sellers_root: true } } })).id;
await api('put', `/categories/${sellersRoot}`, { name: 'Shops' }); // the menu's word for it
for (const s of [...catalog.sellers].reverse()) {
  const slug = s.name.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  await once('sellers', s.name, async () => {
    const seller = await api('post', '/apps/seller_desk/sellers', {
      name: s.name, slug, sku_prefix: slug.toUpperCase().slice(0, 24).replace(/-+$/, ''), status: 'setup', account_id: randomBytes(12).toString('hex'), email: `${slug.slice(0, 30)}@example.com`, country: 'US',
      about: s.about, specialty: s.specialty, ships_from: s.ships_from, handling_days: s.handling_days, shipping_policy: s.shipping_policy, returns_policy: s.returns_policy, banner: s.banner ? ledger.files[s.banner] : null,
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
  const { care, ...attributes } = facts;
  const p = await api('post', '/products', {
    name, slug, price, type: 'standard', active: true, tags: [TAG], description: `<p>${description}</p>${care ? `<p>${care}.</p>` : ''}`, category_id: ledger.categories[department], attributes, stock_tracking: true,
    ...(extra.sale ? { sale: true, sale_price: extra.sale } : {}),
    images: pics.map((x) => ({ file: ledger.files[x], caption: name })),
    ...(option ? { options: [{ name: option, variant: true, required: true, active: true, input_type: 'select', values: values.map(([v, more]) => ({ name: v, price: more })) }] } : {}),
    ...(seller ? { $app: { seller_desk: { seller_id: ledger.sellers[seller.name].id } } } : {}),
  });
  ledger.products[slug] = p.id; keep();
  if (!option && extra.stock) await api('post', '/products:stock', { parent_id: p.id, quantity: extra.stock, reason: 'received' });
  // a department lists its parts' products too
  const parent = catalog.departments.find((d) => d[0] === department)[2];
  for (const c of [root, parent && ledger.categories[parent]].filter(Boolean)) await api('post', '/categories:products', { parent_id: c, product_id: p.id });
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
    const quantity = i === values.length - 1 && slug === 'soft-shoulder-blazer' ? 0 : Math.max(1, Math.floor(extra.stock / values.length));
    if (quantity) await api('post', '/products:stock', { parent_id: id, variant_id: made.id, quantity, reason: 'received' });
  }
  return id;
}));

for (const [slug, title, template, content] of catalog.pages) await once('pages', slug, async () => (await api('post', '/content/pages', { title, slug, content, published: true, ...(template ? { theme_template: template } : {}) })).id);
for (const s of catalog.sellers.filter((x) => x.away)) {
  await wait(15000);
  await api('put', `/apps/seller_desk/sellers/${ledger.sellers[s.name].id}`, { status: 'away', away_until: s.away.until, away_message: s.away.message });
}
await api('put', `/:storefronts/${FRONT}/configs/menus`, { $set: { values: { menus: catalog.menus } } });
console.log('done');
