// The store the demo tools write to, always its TEST environment: swell-apps, or the one named with
//   --store <store id> --front <storefront id>
// The CLI has to be signed in to it. SWELL_CONFIG_HOME picks a folder with another sign-in.
import { execFileSync } from 'node:child_process';

const arg = (name) => { const at = process.argv.indexOf(`--${name}`); return at > 0 ? process.argv.splice(at, 2)[1] : undefined; };
export const STORE = arg('store') ?? 'swell-apps';
export const FRONT = arg('front') ?? (STORE === 'swell-apps' ? 'naCj8l0n' : undefined);
export const LEDGER = STORE === 'swell-apps' ? 'ledger-esplanade.json' : `ledger-${STORE}.json`;
if (!FRONT) throw new Error(`--store ${STORE} needs --front <storefront id>`);

// with one store in the sign-in, the CLI marks none as current
const stores = [...execFileSync('swell', ['whoami'], { encoding: 'utf8' }).matchAll(/^- .*?, (\S+)( \(current\))?/gm)];
const current = (stores.find((s) => s[2]) ?? (stores.length === 1 ? stores[0] : undefined))?.[1];
if (current !== STORE) throw new Error(`The current store is ${current}, not ${STORE}`);
