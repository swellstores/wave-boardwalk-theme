// Fits the built theme to the demo store and pushes it to the preview storefront (store swell-apps, TEST only):
//   swell theme build && node demo/preview.mjs
// The changes go into a copy of app/, never into the theme: the store has other demos' products and departments, so the
// lists that would mix them name Roadstead's own.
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
const best = { from: 'products', products: ['brass-fountain-pen', 'everyday-mug', 'linen-column-lamp', 'traverse-daypack', 'marble-run', 'gooseneck-kettle'] };
edit('config/settings.json', (d) => { d.brand.store_name = 'Roadstead'; });
const departments = { from: 'collections', collections: ['lighting', 'kitchen-table', 'desk-paper', 'linen-blankets', 'outdoors', 'prints', 'vases-plants', 'toys-games'] };
edit('templates/categories.json', (d, s) => { s('departments').collections = departments; });
edit('templates/home.json', (d, s) => {
  s('departments').collections = departments;
  s('popular').products = best;
});
edit('templates/search.json', (d, s) => { s('popular').products = best; });
const r = spawnSync('npx', ['-y', '@swell/cli@latest', 'app', 'push', '-y', ...process.argv.slice(2)], { cwd: copy, encoding: 'utf8' });
const out = `${r.stdout}${r.stderr}`;
console.log(out.split('\n').filter((l) => /rror|View your|✖|fail/i.test(l)).join('\n') || out.slice(-600));
process.exit(r.status ?? 1);
