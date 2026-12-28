import type { CSSProperties } from 'react';
import type { SiteInfo, Translate } from 'ui-kit';
import { Container, Icon, safeUrl, sectionColours } from 'ui-kit';

// The top of the home page: a line of flags, one for each shop that is open, newest first, each a link to its shop;
// then what the store is, in its own words. The flags come from Seller Desk's "sellers" data, so nobody arranges them:
// a shop that opens is on the line within a minute, one that closes is off it. With no shop open yet (or without the
// app) the store's own flag hangs there alone. The line sags like a rope: each flag hangs from the same curve the rope
// is drawn with (y = 4 × sag × t × (1 − t)). On a phone the line is straight and scrolls sideways.
export const schema = {
  label: 'Line of flags',
  fields: [
    { id: 'heading', type: 'text', label: 'Heading', default: 'Many shops. One cart.' },
    { id: 'text', type: 'textarea', label: 'Text', default: 'Everything here is sold and shipped by the independent shop whose flag it flies. You pay once.' },
    { id: 'button_label', type: 'text', label: 'Button', default: 'Shop everything' },
    { id: 'button_href', type: 'url', label: 'Button link', default: '/products' },
    { id: 'link_label', type: 'text', label: 'Second button', default: 'See all sellers' },
    { id: 'link_href', type: 'url', label: 'Second button link', default: '/categories/sellers' },
    { id: 'count', type: 'select', label: 'Flags on the line', options: ['8', '10', '12', '14'], default: '12' },
    { id: 'sellers', type: 'app_data', label: 'Open shops', app: 'seller_desk', source: 'sellers' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
& .fl-top { background: var(--uk-color-muted-bg); padding: 0 0 clamp(28px, 3vw, 44px); overflow: hidden; }
& .fl-rope { position: relative; padding: 20px 0 0; }
& .fl-rope > svg { position: absolute; top: 20px; left: 0; width: 100%; max-width: none; height: var(--sag); overflow: visible; }
& .fl-rope ul { position: relative; display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); margin: 0; padding: 0; list-style: none; }
& .fl-rope li { display: grid; justify-items: center; align-content: start; transform: translateY(calc(var(--sag) * var(--drop))); }
& .fl-rope a, & .fl-rope .fl-solo { display: grid; justify-items: center; gap: 12px; width: 100%; padding: 0 6px 6px; color: var(--uk-color-ink); text-decoration: none; }
& .fl-hang { display: block; rotate: calc(var(--lean) * 1deg); transform-origin: 50% 0; border: 1px solid var(--uk-color-ink); }
& .fl-rope a > span:last-child, & .fl-solo > span:last-child { max-width: 100%; font-family: var(--uk-font-accent); font-size: 16px; font-weight: 600; line-height: 1.12; text-align: center; overflow-wrap: break-word; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }
& .fl-rope a:hover > span:last-child { text-decoration: underline; text-underline-offset: 4px; }
& .fl-say { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 480px); gap: 20px 64px; align-items: end; padding-top: calc(var(--sag) + 14px); }
& .fl-say h1 { margin: 0; max-width: 12em; font-size: var(--uk-heading-display); line-height: .92; letter-spacing: -.012em; }
& .fl-say p { margin: 0 0 16px; font-size: 19px; line-height: 1.45; white-space: pre-line; }
& .fl-go { display: flex; flex-wrap: wrap; gap: 10px; }
@media (prefers-reduced-motion: no-preference) {
  & .fl-hang { transition: rotate .35s cubic-bezier(.3, 1.6, .5, 1); }
  & .fl-rope a:hover .fl-hang { rotate: calc(var(--lean) * 1deg + 4deg); }
}
@media (max-width: 900px) {
  & .fl-top { --sag: 0px !important; }
  & .fl-rope { padding-top: 20px; margin: 0 calc(-1 * var(--uk-gutter)); overflow-x: auto; scrollbar-width: none; scroll-snap-type: x proximity; }
  & .fl-rope::-webkit-scrollbar { display: none; }
  & .fl-rope > svg { display: none; }
  & .fl-rope ul { width: max-content; min-width: 100%; grid-template-columns: none !important; grid-auto-columns: 92px; padding: 0 var(--uk-gutter); border-top: 2px solid var(--uk-color-ink); }
  & .fl-rope li { grid-column: auto !important; scroll-snap-align: center; }
  & .fl-hang { rotate: none; border-top: 0; }
  & .fl-hang .fl-flag { width: 60px; height: 60px !important; }
  & .fl-rope a > span:last-child { font-size: 15px; }
  & .fl-say { grid-template-columns: minmax(0, 1fr); padding-top: 26px; }
  & .fl-say p { font-size: 17px; }
}
@media (max-width: 480px) { & .fl-go .uk-button { flex: 1 1 100%; } }
`;

// flag
// Every seller flies a flag: one of 32 cuts in five signal colors, picked by the letters of the shop's name, so the
// same name always gets the same flag, on every page, with nothing stored. Light cloth always meets dark cloth. The
// store flies its own for what it sells itself. Decorative: the name is always beside it. A section can't import a
// file of the theme's, so tools/stamp.mjs keeps this copy the same in each one that draws flags.
const CLOTH = ['#ffffff', '#f5c400', '#cc1f2b', '#0a4da3', '#0c1b33'];
const CUTS = (
  '1M12 0h12v24H12z;1M0 12h24v12H0z;1M9 0h6v9h9v6h-9v9H9v-9H0V9h9z;1M0 0h5l7 7 7-7h5v5l-7 7 7 7v5h-5l-7-7-7 7H0v-5l7-7-7-7z;1M12 0h12v12H0v12h12z;1M6 0h6v24H6zM18 0h6v24h-6zM0 6h24v6H0zM0 18h24v6H0z;'
  + '1M6 6h12v12H6z;1M4 0h4v24H4zM12 0h4v24h-4zM20 0h4v24h-4z;1M0 4h24v4H0zM0 12h24v4H0zM0 20h24v4H0z;1M24 0v24H0z;1M8 0h8L0 16V8zM24 0v8L8 24H0zM24 16v8h-8z;1M12 5a7 7 0 1 0 0 14 7 7 0 1 0 0-14z;1M12 0l12 12-12 12L0 12z;'
  + '1M0 0l16 12L0 24z;1M8 0h8v24H8z;1M0 8h24v8H0z;1M12 0h12v24H12zM12 5a7 7 0 0 0 0 14z|0M12 5a7 7 0 0 1 0 14z;1M8 0h8v24H8z|2M16 0h8v24h-8z;1M0 8h24v8H0z|2M0 16h24v8H0z;1M4 4h16v16H4z|2M9 9h6v6H9z;'
  + '1M0 0l12 12L0 24zM24 0v24L12 12z|2M0 24l12-12 12 12z;1M7 0h10v7h7v10h-7v7H7v-7H0V7h7z|2M10 0h4v10h10v4H14v10h-4V14H0v-4h10z;1M0 0h5l7 7 7-7h5v5l-7 7 7 7v5h-5l-7-7-7 7H0v-5l7-7-7-7z|2M12 7l5 5-5 5-5-5z;'
  + '1M0 0h15v15H0z|2M5 5h5v5H5z;1M0 0l20 12L0 24z|2M0 6l10 6-10 6z;1M12 0l12 12-12 12L0 12z|2M12 6l6 6-6 6-6-6z;1M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z|2M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 1 0 0-9z;'
  + '1M0 5h24v14H0z|2M0 9.5h24v5H0z;1M14 0h10v10L10 24H0V14z|2M24 10v14H10z;1M5 0h14v24H5z|2M9.5 0h5v24h-5z;1M3 3h18v18H3z|2M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z;1M0 0h8v24H0z|2M2 9h4v6H2z'
).split(';');
function flagOf(name: string) {
  let h = 2166136261;
  for (const c of name.normalize('NFC').trim().toLowerCase()) h = Math.imul(h ^ (c.codePointAt(0) ?? 0), 16777619) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
  h = (h ^ (h >>> 13)) >>> 0;
  const next = (n: number) => { const r = h % n; h = Math.floor(h / n); return r; };
  const pick = next(CUTS.length);
  const flip = next(2) === 1;
  const [own, other] = next(2) ? [[0, 1], [2, 3, 4]] : [[2, 3, 4], [0, 1]];
  const a = next(own.length);
  const b = next(other.length);
  const c = (a + 1 + next(own.length - 1)) % own.length;
  const [field, first, second] = [own[a], other[b], own[c]].map((i) => CLOTH[i]);
  return { field, flip, parts: CUTS[pick].split('|').map((d) => ({ d: d.slice(1), fill: d.startsWith('0') ? field : d.startsWith('1') ? first : second })) };
}
function Flag({ name, size, fill = false }: { name: string; size: number; fill?: boolean }) {
  const f = flagOf(name);
  return (
    <svg className="fl-flag" viewBox="0 0 24 24" width={fill ? '100%' : size} height={size} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" style={{ display: 'block', flex: 'none', maxWidth: 'none', height: size, transform: f.flip ? 'scaleX(-1)' : undefined }}>
      <path fill={f.field} d="M0 0h24v24H0z" />
      {f.parts.map((p, i) => <path key={i} fill={p.fill} fillRule="evenodd" d={p.d} />)}
    </svg>
  );
}
// end of flag

type Shop = { name?: unknown; slug?: unknown };
type Props = {
  t: Translate; site?: SiteInfo; heading?: string; text?: string; button_label?: string; button_href?: string; link_label?: string; link_href?: string; count?: string;
  sellers?: { status: string; value: unknown } | null; background_colour?: string; text_colour?: string;
};

const SAG = 34;

export default function FlagLine({ t, site, heading, text, button_label, button_href, link_label, link_href, count = '12', sellers, ...colours }: Props) {
  const data = sellers?.status === 'ok' && sellers.value && typeof sellers.value === 'object' ? sellers.value as { sellers?: unknown } : null;
  const open = (Array.isArray(data?.sellers) ? data.sellers as Shop[] : []).flatMap((s) => (s && typeof s.name === 'string' && typeof s.slug === 'string' ? [{ name: s.name, url: `/categories/${s.slug}` }] : []));
  const shops = open.slice(0, Number(count) || 12);
  const store = site?.store.name || '';
  const flags: { name: string; url?: string }[] = shops.length ? shops : [{ name: store || 'store' }];
  const n = flags.length;
  // few flags hang in the middle of the line, never stretched across it
  const slots = Math.max(n, 7);
  const first = Math.floor((slots - n) / 2);
  const to = { button: safeUrl(button_href), link: safeUrl(link_href) };
  return (
    <section style={{ padding: 0 }}>
      <div className="fl-top" style={{ '--sag': `${SAG}px`, ...sectionColours(colours) } as CSSProperties}>
        <Container>
          <div className="fl-rope">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path d="M-20 -96Q50 296 120 -96" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            <ul aria-label={shops.length ? t('market.sellers') || undefined : undefined} style={{ gridTemplateColumns: `repeat(${slots}, minmax(0, 1fr))` }}>
              {flags.map((f, i) => {
                const at = (first + i + 0.5) / slots;
                const hung = <><span className="fl-hang"><Flag name={f.name} size={76} /></span><span title={f.name}>{f.name}</span></>;
                return <li key={i} style={{ gridColumn: first + i + 1, '--drop': (4 * at * (1 - at)).toFixed(4), '--lean': (6 * (1 - 2 * at)).toFixed(2) } as CSSProperties}>{f.url ? <a href={f.url}>{hung}</a> : <span className="fl-solo">{hung}</span>}</li>;
              })}
            </ul>
          </div>
          <div className="fl-say">
            {heading ? <h1 className="uk-heading">{heading}</h1> : <h1 className="uk-visually-hidden">{store}</h1>}
            <div>
              {text ? <p>{text}</p> : null}
              <div className="fl-go">
                {button_label && to.button ? <a className="uk-button uk-button--primary" href={to.button}>{button_label}</a> : null}
                {link_label && to.link && shops.length ? <a className="uk-button uk-button--secondary" href={to.link}>{link_label}<Icon name="arrow" size={18} /></a> : null}
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
