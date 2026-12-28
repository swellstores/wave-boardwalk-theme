import type { ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';
import { Container, Heading, Icon, Image, Price, safeUrl, sectionColours } from 'ui-kit';

// A few shops, each with four things it just listed. One list of the newest products, sorted by who sells them, so it
// fills itself and changes as sellers list: the shops with something new come first. A shop needs two products with
// photos to be here, and with fewer than two such shops the section leaves the page.
export const schema = {
  label: 'Shop windows',
  fields: [
    { id: 'heading', type: 'text', label: 'Heading', default: 'Inside the shops' },
    { id: 'link_label', type: 'text', label: 'Link label', default: 'All sellers' },
    { id: 'link_href', type: 'url', label: 'Link', default: '/categories/sellers' },
    { id: 'products', type: 'product_list', label: 'Products', max: 48, default: { from: 'all', sort: 'newest', limit: 48 } },
    { id: 'sellers', type: 'app_data', label: 'Open shops', app: 'seller_desk', source: 'sellers' },
    { id: 'count', type: 'select', label: 'Shops', options: ['3', '6'], default: '3' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
& .fl-flag { outline: 1px solid var(--uk-color-ink); }
& .fl-top { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px 24px; margin-bottom: 18px; }
& .fl-top .uk-heading { margin: 0; }
& .fl-top > a { display: inline-flex; align-items: center; gap: 6px; min-height: 28px; font-weight: 600; text-underline-offset: 4px; }
& .fl-wins { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 360px), 1fr)); gap: 28px 24px; margin: 0; padding: 0; list-style: none; }
& .fl-wins > li { display: grid; grid-row: span 2; grid-template-rows: subgrid; row-gap: 0; min-width: 0; background: var(--uk-color-bg); border: 1px solid var(--uk-color-line-strong); }
& .fl-who { display: flex; align-items: center; gap: 14px; padding: 14px 16px; color: inherit; text-decoration: none; }
& .fl-who h3 { margin: 0 0 2px; font: 700 23px/1.1 var(--uk-font-heading); overflow-wrap: anywhere; }
& .fl-who p { margin: 0; font-size: 15px; line-height: 1.3; color: var(--uk-color-text-muted); }
& .fl-who:hover h3 { text-decoration: underline; text-underline-offset: 4px; }
& .fl-wins ul { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--uk-color-line); }
& .fl-wins ul a { display: block; position: relative; color: inherit; text-decoration: none; }
& .fl-wins ul i { display: block; aspect-ratio: 1; background: var(--uk-color-tile); }
& .fl-wins ul img { width: 100%; height: 100%; object-fit: cover; background: none; mix-blend-mode: multiply; }
& .fl-wins ul span { position: absolute; inset-inline-start: 0; bottom: 0; padding: 5px 9px; background: var(--uk-color-bg); font: 800 18px/1.1 var(--uk-font-heading); font-variant-numeric: tabular-nums; }
& .fl-wins .uk-price-was { display: none; }
& .fl-wins .uk-price-now { color: inherit; }
& .fl-wins a:focus-visible { outline: 3px solid var(--uk-color-ink); outline-offset: -3px; z-index: 1; }
@media (max-width: 760px) {
  & .fl-wins ul { grid-template-columns: repeat(4, 1fr); }
  & .fl-wins ul span { padding: 3px 5px; font-size: 15px; }
}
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

type Props = {
  t: Translate; site?: SiteInfo; heading?: string; link_label?: string; link_href?: string; products?: ProductList | null; sellers?: { status: string; value: unknown } | null; count?: string;
  background_colour?: string; text_colour?: string;
};
const soldBy = (p: ProductData) => (Array.isArray(p.attributes) ? p.attributes : []).find((a) => a?.id === 'sold_by')?.values?.[0]?.trim() || '';

export default function ShopWindows({ t, heading, link_label, link_href, products, sellers, count, ...colours }: Props) {
  const raw = sellers?.status === 'ok' ? (sellers.value as { sellers?: unknown } | null)?.sellers : null;
  const shops = new Map((Array.isArray(raw) ? raw as Record<string, unknown>[] : []).flatMap((s) => (typeof s?.name === 'string' && typeof s.slug === 'string' ? [[s.name.trim(), { url: `/categories/${s.slug}`, from: typeof s.ships_from === 'string' ? s.ships_from : '' }] as const] : [])));
  const by = new Map<string, ProductData[]>();
  for (const p of Array.isArray(products?.items) ? products.items : []) if (p.image && shops.has(soldBy(p))) by.set(soldBy(p), [...(by.get(soldBy(p)) ?? []), p]);
  const windows = [...by].filter(([, items]) => items.length > 1).slice(0, Number(count) || 3).map(([name, items]) => ({ name, shop: shops.get(name), items: items.slice(items.length > 3 ? -4 : -2) }));
  if (windows.length < 2) return null;
  const to = { all: safeUrl(link_href) };
  return (
    <section style={{ padding: 'var(--uk-section-sm) 0', ...sectionColours(colours) }}>
      <Container>
        <div className="fl-top">
          {heading ? <Heading level={2} size="lg">{heading}</Heading> : null}
          {link_label && to.all ? <a href={to.all}>{link_label}<Icon name="arrow" size={18} /></a> : null}
        </div>
        <ul className="fl-wins">
          {windows.map((w) => (
            <li key={w.name}>
              <a className="fl-who" href={w.shop?.url}>
                <Flag name={w.name} size={52} />
                <div><h3>{w.name}</h3>{w.shop?.from ? <p>{t('market.ships_from', { place: w.shop.from })}</p> : null}</div>
              </a>
              <ul>
                {w.items.map((p) => (
                  <li key={p.id}>
                    <a href={p.url}>
                      <i><Image image={p.image} alt={p.name} sizes="(max-width: 760px) 25vw, 230px" /></i>
                      {p.price ? <span><Price price={p.price} compare={p.compare_at} labels={{ was: t('product.was'), now: t('product.now') }} /></span> : null}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
