// The theme's sections can't import each other, so what several of them draw lives here once and is copied into them:
// tools/<name>.tsx between "// <name>" and "// end of <name>", tools/<name>.css between "/* <name> */" and
// "/* end of <name> */" in their styles.
//   node tools/stamp.mjs          write the copies
//   node tools/stamp.mjs --check  fail when a copy differs
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const root = new URL('..', import.meta.url);
const check = process.argv.includes('--check');
const parts = readdirSync(new URL('tools/', root)).filter((f) => /\.(tsx|css)$/.test(f)).map((f) => {
  const name = f.replace(/\.\w+$/, '');
  const [open, close] = f.endsWith('.css') ? [`/* ${name} */`, `/* end of ${name} */`] : [`// ${name}`, `// end of ${name}`];
  const text = readFileSync(new URL(`tools/${f}`, root), 'utf8').trim();
  // styles are at most 8 KB a section: the copy goes without its spaces
  return { open, close, body: f.endsWith('.css') ? text.replace(/\s+/g, ' ').replace(/ ?([{};,>]) ?/g, '$1').replace(/: /g, ':').replace(/;}/g, '}') : text };
});
let off = 0;
for (const dir of ['theme/sections/', 'theme/blocks/']) {
  for (const file of readdirSync(new URL(dir, root)).filter((f) => f.endsWith('.tsx'))) {
    const at = new URL(dir + file, root);
    const now = readFileSync(at, 'utf8');
    let next = now;
    for (const { open, close, body } of parts) {
      const a = next.indexOf(`${open}\n`);
      const b = a < 0 ? -1 : next.indexOf(close, a);
      if (b > 0) next = `${next.slice(0, a)}${open}\n${body}\n${next.slice(b)}`;
    }
    if (next === now) continue;
    off++;
    if (check) console.error(`${dir}${file}: a copy differs from tools/`);
    else writeFileSync(at, next);
  }
}
console.log(check ? (off ? `${off} to stamp` : 'Every copy is the same') : `${off} stamped`);
if (check && off) process.exit(1);
