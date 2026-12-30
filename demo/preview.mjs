// Fits the built theme to the demo store and pushes it to the preview storefront (store swell-apps, TEST only):
//   swell theme build && node demo/preview.mjs
// The changes go into a copy of app/, never into the theme: the store has other demos' products and departments, so the
// lists that would mix them name Esplanade's own.
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const ROOT = new URL('..', import.meta.url).pathname;
const copy = join(tmpdir(), 'boardwalk-preview');
const store = execFileSync('swell', ['whoami'], { encoding: 'utf8' }).match(/^- .*?, (\S+) \(current\)/m)?.[1];
if (store !== 'swell-apps') throw new Error(`The current store is ${store}, not swell-apps`);

rmSync(copy, { recursive: true, force: true });
cpSync(join(ROOT, 'app'), copy, { recursive: true });
cpSync(join(ROOT, '.swellrc'), join(copy, '.swellrc'));
const edit = (file, fn) => { const p = join(copy, 'theme', file); const d = JSON.parse(readFileSync(p, 'utf8')); fn(d, (id) => d.sections.find((s) => s.id === id).props); writeFileSync(p, `${JSON.stringify(d, null, 2)}\n`); };
edit('config/settings.json', (d) => { Object.assign(d.brand, { store_name: 'Esplanade', announcement: { text: 'New boutiques open every month', link_label: 'Open yours', link_url: '/pages/sell' } }); });
// the demo calls its cart a bag, as a merchant would in Store text
edit('config/language.json', (d) => { for (const area of Object.values(d)) if (area && typeof area === 'object') for (const [k, v] of Object.entries(area)) if (!k.startsWith('$') && /\bcart\b/i.test(JSON.stringify(v))) area[k] = JSON.parse(JSON.stringify(v).replace(/\bcart\b/g, 'bag').replace(/\bCart\b/g, 'Bag')); });
const files = JSON.parse(readFileSync(join(ROOT, 'demo/ledger-esplanade.json'), 'utf8')).files;
const picks = (...products) => ({ from: 'products', products });
const departments = { from: 'collections', collections: ['clothing', 'shoes', 'bags', 'jewelry', 'scarves'] };
const fresh = { heading: 'New this week', link_href: '/categories/new-arrivals', products: picks('velvet-wrap-dress', 'weekend-holdall', 'cable-fisherman-sweater', 'long-pearl-strand', 'essex-tall-boot', 'melton-peacoat', 'silk-wool-shawl', 'metal-mesh-purse') };
edit('templates/categories.json', (d, s) => { s('departments').collections = departments; });
edit('templates/home.json', (d, s) => {
  s('shops').first = { from: 'collections', collections: ['merrow', 'halloran-son', 'perle-noyer', 'ottiline'] };
  s('shops').products = picks('double-faced-wool-coat', 'beam-ankle-boot', 'baroque-pearl-drops', 'leather-day-tote');
  Object.assign(s('opening'), { heading: 'Twelve independent boutiques, one bag.', link_label: 'See all boutiques' });
  Object.assign(s('new'), fresh);
  Object.assign(s('directory'), { heading: 'The boutiques', all_label: 'All boutiques' });
  Object.assign(s('look'), { heading: 'One look, four boutiques', first: 'bias-silk-slip-dress', second: 'cashmere-wrap', third: 'pleated-evening-clutch', fourth: 'sutton-heeled-boot', image: { url: files['liseron/home__look-2'].url, alt: 'A navy silk slip dress with a wrap, a clutch and heeled boots', width: 1536, height: 1024 } });
  s('departments').collections = departments;
  Object.assign(s('sell'), { heading: 'Open your own boutique on Esplanade', sale: '400' });
});
edit('templates/search.json', (d, s) => { Object.assign(s('new'), { products: picks('satin-midi-skirt', 'selvedge-denim-jacket', 'drawstring-bucket-bag', 'salt-diamond-ring'), link_href: fresh.link_href }); });
edit('templates/not-found.json', (d, s) => { Object.assign(s('new'), fresh); });
const r = spawnSync('npx', ['-y', '@swell/cli@latest', 'app', 'push', '-y', ...process.argv.slice(2)], { cwd: copy, encoding: 'utf8' });
const out = `${r.stdout}${r.stderr}`;
console.log(out.split('\n').filter((l) => /rror|View your|✖|fail/i.test(l)).join('\n') || out.slice(-600));
process.exit(r.status ?? 1);
