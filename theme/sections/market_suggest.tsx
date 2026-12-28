import type { CollectionData, ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';
import { Icon, Image, Price, sectionColours } from 'ui-kit';

// What the search box suggests while a shopper types: the shops and departments whose name matches, then products, each
// under its seller's flag, then every result. As wide as the search box.
export const schema = {
  label: 'Search suggestions',
  fields: [
    { id: 'products', type: 'product_list', label: 'Products', max: 8, default: { from: 'search', limit: 6 } },
    { id: 'categories', type: 'collection_list', label: 'Departments to match', max: 24, default: { from: 'top', limit: 24 } },
    { id: 'sellers', type: 'app_data', label: 'Open shops', app: 'seller_desk', source: 'sellers' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
& .fl-flag { outline: 1px solid var(--uk-color-ink); }
& .fl-sug { box-sizing: border-box; background: var(--uk-color-bg); color: var(--uk-color-ink); border: 2px solid var(--uk-color-ink); border-top: 0; font-size: 16px; line-height: 1.3; text-align: start; }
& .fl-sug a { display: flex; align-items: center; gap: 12px; padding: 8px 14px; color: inherit; text-decoration: none; }
& .fl-sug a:hover, & .fl-sug a[aria-selected="true"] { background: var(--uk-color-accent-soft); }
& .fl-sug > div + div { border-top: 1px solid var(--uk-color-line-strong); }
& .fl-sug i { flex: none; display: block; width: 48px; height: 48px; background: var(--uk-color-tile); }
& .fl-sug i img { width: 100%; height: 100%; object-fit: cover; background: none; mix-blend-mode: multiply; }
& .fl-sug a > span { flex: 1; min-width: 0; }
& .fl-sug b { font-weight: 600; }
& .fl-sug mark { background: none; color: inherit; font-weight: 700; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 3px; }
& .fl-sug small { display: flex; align-items: center; gap: 7px; margin-top: 3px; font-size: 14px; color: var(--uk-color-text-muted); }
& .fl-sug em { flex: none; font: 800 19px/1 var(--uk-font-heading); font-variant-numeric: tabular-nums; }
& .fl-sug em .uk-price-now { color: inherit; }
& .fl-sug em .uk-price-was { display: none; }
& .fl-sug .fl-all { justify-content: space-between; min-height: 48px; box-sizing: border-box; font-weight: 600; border-top: 1px solid var(--uk-color-line-strong); }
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

type Props = { t: Translate; site?: SiteInfo; products?: ProductList | null; categories?: CollectionData[] | null; sellers?: { status: string; value: unknown } | null; background_colour?: string; text_colour?: string };

const soldBy = (p: ProductData) => (Array.isArray(p.attributes) ? p.attributes : []).find((a) => a?.id === 'sold_by')?.values?.[0]?.trim() || '';

function marked(name: string, words: string) {
  const at = name.toLowerCase().indexOf(words);
  if (at < 0 || name.slice(at, at + words.length).toLowerCase() !== words) return name;
  return <>{name.slice(0, at)}<mark>{name.slice(at, at + words.length)}</mark>{name.slice(at + words.length)}</>;
}

export default function MarketSuggest({ t, site, products, categories, sellers, ...colours }: Props) {
  const list = products && typeof products === 'object' ? products : null;
  const query = typeof list?.query === 'string' ? list.query.trim() : '';
  if (!query) return null;
  const words = query.toLowerCase();
  const items: ProductData[] = Array.isArray(list?.items) ? list.items : [];
  const raw = sellers?.status === 'ok' ? (sellers.value as { sellers?: unknown } | null)?.sellers : null;
  const shops = (Array.isArray(raw) ? raw as { name?: unknown; slug?: unknown }[] : []).flatMap((s) => (typeof s?.name === 'string' && typeof s.slug === 'string' && s.name.toLowerCase().includes(words) ? [{ name: s.name, url: `/categories/${s.slug}` }] : [])).slice(0, 3);
  const areas = (Array.isArray(categories) ? categories : []).filter((c) => typeof c?.name === 'string' && c.name.toLowerCase().includes(words)).slice(0, 3);
  const to = { all: `/search?q=${encodeURIComponent(query)}` };
  return (
    <div className="fl-sug" style={{ ...sectionColours(colours) }}>
      {shops.length ? (
        <div role="group" aria-label={t('market.sellers')}>
          {shops.map((s) => <a key={s.url} href={s.url} data-site-suggest-option=""><Flag name={s.name} size={28} /><span><b>{marked(s.name, words)}</b></span><small style={{ margin: 0 }}>{t('market.shop')}</small></a>)}
        </div>
      ) : null}
      {areas.length ? (
        <div role="group" aria-label={t('market.departments')}>
          {areas.map((c) => <a key={c.url} href={c.url} data-site-suggest-option=""><span>{marked(c.name, words)}</span><small style={{ margin: 0 }}>{t('market.department')}</small></a>)}
        </div>
      ) : null}
      {items.length ? (
        <div role="group" aria-label={t('search.suggest_products')}>
          {items.map((p) => ({ p, seller: soldBy(p) || site?.store.name || '' })).map(({ p, seller }) => (
            <a key={p.id} href={p.url} data-site-suggest-option="">
              <i>{p.image ? <Image image={p.image} alt="" sizes="48px" /> : null}</i>
              <span><b style={{ fontWeight: 400 }}>{marked(p.name, words)}</b>{seller ? <small><Flag name={seller} size={13} />{seller}</small> : null}</span>
              {p.price && !site?.prices_hidden ? <em><Price price={p.price} compare={p.compare_at} labels={{ was: t('product.was'), now: t('product.now') }} /></em> : null}
            </a>
          ))}
          <a href={to.all} className="fl-all" data-site-suggest-option=""><span>{t('search.view_all')}</span>{list && list.total > items.length ? list.total : null}<Icon name="arrow" size={18} /></a>
        </div>
      ) : null}
      {!items.length && !shops.length && !areas.length ? (
        <div style={{ padding: 16 }}>
          <p style={{ margin: 0, fontWeight: 600, overflowWrap: 'anywhere' }}>{t('search.suggest_empty', { query })}</p>
          <p style={{ margin: '4px 0 0', color: 'var(--uk-color-text-muted)' }}>{t('search.suggest_hint')}</p>
        </div>
      ) : null}
    </div>
  );
}
