import { useId } from 'react';
import type { CSSProperties } from 'react';
import type { CollectionData, ProductData, ProductFilter, ProductList, SiteInfo, Translate } from 'ui-kit';
import { ActiveFilters, CardRating, Container, Heading, Icon, Image, Pagination, Price, pricesHiddenFor, QuickAdd, safeUrl, sectionColours } from 'ui-kit';

// Products in a ruled grid, as dense as they stay readable, each under its seller's flag. Any list of the store's
// products; the page's own list (a department's, a shop's, a search's) also gets its count, sort, filters and pages.
//   Filters: beside the list on wide screens. Each value is a link that turns it on or off at once and keeps the page
//   where it is; the price is a small form. "Sold by" shows every seller's flag. On a phone they fold behind Filter,
//   which opens them above the list (its link targets them: no script; the price form has no action, so it answers at the page's own address and keeps them open), and they stay open while values are picked,
//   with the number of products they leave on the button that closes them.
//   Grid or list: two radio buttons. The list lines the same products up as rows to compare: seller, facts, where each
//   ships from, price.
//   A search has no filters in Swell: beside its results are the departments and shops they come from.
export const schema = {
  label: 'Product grid',
  fields: [
    { id: 'heading', type: 'text', label: 'Heading' },
    { id: 'link_label', type: 'text', label: 'Link label' },
    { id: 'link_href', type: 'url', label: 'Link', default: '/products' },
    { id: 'products', type: 'product_list', label: 'Products', max: 48, filters: true, default: { from: 'all', sort: 'newest', limit: 10 } },
    { id: 'sellers', type: 'app_data', label: 'Open shops', app: 'seller_desk', source: 'sellers' },
    { id: 'columns', type: 'select', label: 'Columns', help: 'At most this many; fewer on narrower screens.', options: ['6', '5', '4', '3'], default: '5' },
    { id: 'show_filters', type: 'select', label: 'Filters', help: 'For the page\'s own list.', options: ['show', 'hide'], default: 'show' },
    { id: 'show_sort', type: 'select', label: 'Sort', help: 'For the page\'s own list.', options: ['show', 'hide'], default: 'show' },
    { id: 'show_seller', type: 'select', label: 'Seller on each product', help: 'Hide it on a seller\'s own page.', options: ['show', 'hide'], default: 'show' },
    { id: 'collection', type: 'collection', label: 'Department', help: 'While it has no products of its own, its sub-departments show in their place.' },
    { id: 'empty_text', type: 'text', label: 'Words when there are no products' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
/* card */
& .fl-flag{outline:1px solid var(--uk-color-ink)}& .fl-cells{display:grid;grid-template-columns:repeat(var(--cols,6),minmax(0,1fr));gap:1px;margin:0;padding:0;list-style:none}& .fl-cells>li{display:grid;min-width:0;outline:1px solid var(--uk-color-line-strong)}& .fl-card{position:relative;display:flex;flex-direction:column;min-width:0}& .fl-photo{position:relative;display:grid;place-items:center;aspect-ratio:1;background:var(--uk-color-tile);color:var(--uk-color-outline);overflow:hidden;text-decoration:none}& .fl-photo>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:none;mix-blend-mode:multiply}& .fl-photo>.fl-flag{position:absolute;inset:0;width:100%;height:100% !important;opacity:.13}& .fl-none{position:relative;font-size:14px;color:var(--uk-color-text-muted)}& .fl-whole>img{object-fit:contain;padding:8%}& .fl-gone .fl-photo>img{opacity:.5}& .fl-tag{position:absolute;top:0;inset-inline-start:0;padding:5px 9px;background:var(--uk-color-highlight);color:var(--uk-color-ink);font:700 16px/1.1 var(--uk-font-accent)}& .fl-gone .fl-tag{background:var(--uk-color-ink);color:var(--uk-color-bg)}& .fl-mid{display:grid;gap:6px;align-content:start;flex:1;padding:12px 14px 0;min-width:0}& .fl-by{display:flex;align-items:center;gap:8px;margin:0;min-width:0;font-size:14px;line-height:1.25;color:var(--uk-color-text-muted)}& .fl-by>:last-child{padding:3px 0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}& .fl-by a{position:relative;z-index:1;color:inherit;text-decoration:none}& .fl-by a:hover,& .fl-card:hover .fl-name a{text-decoration:underline;text-underline-offset:3px}& .fl-name{margin:0;font:600 16px/1.3 var(--uk-font-body);letter-spacing:0;color:var(--uk-color-heading)}& .fl-name a{color:inherit;text-decoration:none}& .fl-name a::after{content:"";position:absolute;inset:0}& .fl-name a:focus-visible{outline:0}& .fl-name a:focus-visible::after{outline:3px solid var(--uk-color-ink);outline-offset:-3px}& .fl-end{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:6px 10px;padding:8px 14px 14px;min-height:58px}& .fl-price{display:grid;margin:0;align-content:end;min-height:36px;font:800 23px/1.05 var(--uk-font-heading);font-variant-numeric:tabular-nums;color:var(--uk-color-heading)}& .fl-price .uk-price{display:grid;justify-items:start;gap:3px;font-weight:800}& .fl-price .uk-price-now{color:inherit !important}& .fl-price .uk-price-was{order:-1;font-size:16px;font-weight:500}& .uk-sell-add{position:relative;z-index:1}& .uk-sell-add .uk-button,& a.uk-sell-add{min-height:36px;padding:0 13px;font-size:14px}& .uk-sell-add .uk-button:hover,& a.uk-sell-add:hover{background:var(--uk-color-ink);color:var(--uk-color-bg)}@media (max-width:1180px){& .fl-cells{grid-template-columns:repeat(auto-fill,minmax(196px,1fr))}}@media (max-width:600px){& .fl-cells{grid-template-columns:repeat(2,minmax(0,1fr));margin:0 calc(-1 * var(--uk-gutter))}& .fl-mid{padding:10px 12px 0}& .fl-end{padding:8px 12px 12px}& .fl-name{font-size:15px}& .fl-price{font-size:21px}}
/* end of card */
& .fl-split { display: grid; grid-template-columns: 248px minmax(0, 1fr); gap: 32px; align-items: start; }
& .fl-split > div { min-width: 0; }
& [id] { scroll-margin-top: calc(var(--uk-header-sticky, 0px) + 16px); }
& .fl-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; margin-bottom: 14px; }
& .fl-bar > p { margin: 0; margin-inline-end: auto; font-weight: 600; }
& .fl-sort { position: relative; font-size: 15px; }
& .fl-sort summary { display: flex; align-items: center; gap: 6px; height: 40px; padding: 0 12px; border: 1px solid var(--uk-color-outline); }
& .fl-sort summary > b { flex: 1; min-width: 0; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
& .fl-sort summary > :last-child { flex: none; margin-inline-start: 6px; }
& .fl-sort ul { position: absolute; z-index: 5; top: calc(100% - 1px); inset-inline-end: 0; min-width: 100%; margin: 0; padding: 6px 0; border: 1px solid var(--uk-color-ink); background: var(--uk-color-bg); list-style: none; }
& .fl-sort a { display: block; padding: 9px 14px; text-decoration: none; white-space: nowrap; }
& .fl-sort a:hover { background: var(--uk-color-muted-bg); }
& .fl-sort a:focus-visible { outline-offset: -3px; }
& .fl-view { display: none; margin: 0; padding: 0; border: 0; }
@supports selector(:has(*)) { & .fl-view { display: flex; } }
& .fl-view label { display: grid; place-items: center; width: 42px; height: 40px; border: 1px solid var(--uk-color-outline); cursor: pointer; }
& .fl-view label + input + label { margin-inline-start: -1px; }
& .fl-view input:checked + label { background: var(--uk-color-ink); border-color: var(--uk-color-ink); color: var(--uk-color-bg); }
& .fl-view input:focus-visible + label { outline: 2px solid var(--uk-color-ink); outline-offset: 2px; }
& .fl-open, & .fl-done, & .fl-from, & .fl-facts { display: none; }
& .uk-active-filters { margin-bottom: 14px; }
& .uk-active-filters .uk-chip { min-height: 34px; padding: 0 12px; border-color: var(--uk-color-ink); font-weight: 600; }
& .fl-aside details { border-top: 1px solid var(--uk-color-line-strong); }
& .fl-aside details:last-of-type { border-bottom: 1px solid var(--uk-color-line-strong); }
& .fl-aside summary { display: flex; align-items: center; justify-content: space-between; min-height: 46px; font: 700 19px/1.2 var(--uk-font-accent); list-style: none; cursor: pointer; }
& .fl-aside summary::-webkit-details-marker { display: none; }
& .fl-aside [open] summary .uk-icon { rotate: 180deg; }
& .fl-opts { display: grid; margin: 0 0 14px; padding: 0; list-style: none; max-height: 384px; overflow-y: auto; scrollbar-width: thin; }
& .fl-opts a { display: flex; align-items: center; gap: 9px; min-height: 32px; padding: 4px 6px 4px 1px; font-size: 15px; line-height: 1.25; text-decoration: none; }
& .fl-opts a:hover { background: var(--uk-color-muted-bg); }
& .fl-opts a:focus-visible { outline-offset: -2px; }
& .fl-tick { flex: none; display: grid; place-items: center; width: 18px; height: 18px; border: 1px solid var(--uk-color-outline); color: transparent; }
& [aria-current] > .fl-tick { border-color: var(--uk-color-ink); background: var(--uk-color-ink); color: var(--uk-color-bg); }
& [aria-current] { font-weight: 600; }
&:has(.fl-as-list:checked) .fl-cells { grid-template-columns: minmax(0, 1fr); }
&:has(.fl-as-list:checked) .fl-card { display: grid; grid-template-columns: 104px minmax(0, 1fr) minmax(0, 200px) 210px; gap: 0 18px; align-items: center; }
&:has(.fl-as-list:checked) .fl-tag { font-size: 14px; padding: 3px 6px; }
&:has(.fl-as-list:checked) .fl-mid { padding: 12px 0; }
&:has(.fl-as-list:checked) .fl-from { display: block; }
&:has(.fl-as-list:checked) .fl-facts { display: flex; flex-wrap: wrap; gap: 0 16px; margin: 0; font-size: 14px; color: var(--uk-color-text-muted); }
@media (max-width: 1100px) { & .fl-split { grid-template-columns: 216px minmax(0, 1fr); gap: 22px; } }
@media (max-width: 900px) {
  & .fl-split { grid-template-columns: minmax(0, 1fr); gap: 0; }
  & .fl-aside:not(:target) { display: none; }
  & .fl-open { display: inline-flex; min-height: 40px; padding: 0 14px; }
  & .fl-done { display: flex; margin: 14px 0 18px; }
  & .fl-opts a { min-height: 42px; font-size: 16px; }
  & .fl-bar { gap: 8px; }
  & .fl-bar > p { order: 1; flex: 0 0 100%; font-weight: 400; }
  & .fl-bar > p:empty { display: none; }
  & .fl-sort { flex: 1 1 0; min-width: 0; }
  & .fl-bar > .fl-open { padding: 0 12px; }
  & .fl-sort summary > span:first-child { position: absolute; clip-path: inset(50%); }
  & .fl-sort a { padding-block: 12px; }
}
@media (max-width: 760px) {
  &:has(.fl-as-list:checked) .fl-card { grid-template-columns: 92px minmax(0, 1fr); gap: 0 14px; align-items: start; }
  &:has(.fl-as-list:checked) .fl-photo { grid-row: span 3; }
  &:has(.fl-as-list:checked) .fl-mid { padding: 10px 12px 0 0; }
  &:has(.fl-as-list:checked) .fl-end { padding: 6px 12px 10px 0; min-height: 0; }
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

// card
// A product as the theme draws it in every list. Its seller is its "Sold by" attribute, which Seller Desk keeps on each
// product, so a card asks the app for nothing. shops: the open shops by name (Seller Desk's "sellers" data), for the
// link to the shop and where it ships from; without them the name is plain text. A section can't import a file of the
// theme's: tools/stamp.mjs keeps this copy the same in each one that lists products.
type Shops = Map<string, { url: string; from: string }>;
type Look = { t: Translate; site?: SiteInfo; shops?: Shops; seller: boolean; level: 2 | 3; sizes: string; list?: boolean };
const soldBy = (p: ProductData) => (Array.isArray(p.attributes) ? p.attributes : []).find((a) => a?.id === 'sold_by')?.values?.[0]?.trim() || '';
function shopsOf(data: unknown): Shops {
  const d = data as { status?: string; value?: { sellers?: unknown } | null } | null | undefined;
  const list = d?.status === 'ok' && Array.isArray(d.value?.sellers) ? d.value.sellers as Record<string, unknown>[] : [];
  return new Map(list.flatMap((s) => (typeof s?.name === 'string' && typeof s.slug === 'string' ? [[s.name.trim(), { url: `/categories/${s.slug}`, from: typeof s.ships_from === 'string' ? s.ships_from : '' }] as const] : [])));
}
function By({ name, shops, size = 16 }: { name: string; shops?: Shops; size?: number }) {
  const shop = shops?.get(name);
  return <p className="fl-by"><Flag name={name} size={size} />{shop ? <a href={shop.url} title={name}>{name}</a> : <span title={name}>{name}</span>}</p>;
}
function ProductCell({ p, look, priority = false }: { p: ProductData; look: Look; priority?: boolean }) {
  const { t, site, shops } = look;
  const set = site?.theme_settings ?? {};
  const seller = look.seller && set.card_seller !== false ? soldBy(p) || site?.store.name || '' : '';
  const gone = !!p.price && !p.available && (p.stock === 'out_of_stock' || p.stock === 'discontinued');
  const off = p.available && p.price && p.compare_at && p.compare_at.amount > p.price.amount ? Math.round((1 - p.price.amount / p.compare_at.amount) * 100) : 0;
  const tag = gone ? t('product.sold_out') : off ? t('market.percent_off', { percent: off }) : '';
  const later = p.stock === 'preorder' ? t('product.preorder') : p.stock === 'backorder' ? t('product.backorder') : '';
  const from = shops?.get(soldBy(p))?.from;
  const facts = look.list ? (Array.isArray(p.attributes) ? p.attributes : []).filter((a) => a?.id !== 'sold_by' && a?.name && a.values?.length).slice(0, 3) : [];
  const hidden = pricesHiddenFor(site, t('product.sign_in_prices'), { label: t('product.prices_pending'), href: set.apply_page });
  const name = <a href={p.url}>{p.name}</a>;
  return (
    <article className={gone ? 'fl-card fl-gone' : 'fl-card'}>
      <a href={p.url} tabIndex={-1} aria-hidden="true" className={set.card_photo_fit === 'contain' ? 'fl-photo fl-whole' : 'fl-photo'}>
        {p.image ? <Image image={p.image} alt="" sizes={look.sizes} priority={priority} /> : <><Flag name={soldBy(p) || site?.store.name || 'store'} size={24} fill /><span className="fl-none">{t('market.no_photo')}</span></>}
        {tag ? <span className="fl-tag">{tag}</span> : null}
      </a>
      <div className="fl-mid">
        {seller ? <By name={seller} shops={shops} /> : null}
        {look.level === 2 ? <h2 className="fl-name">{name}</h2> : <h3 className="fl-name">{name}</h3>}
        {set.card_rating !== false ? <CardRating rating={p.rating} label={(average, count) => t('product.rated', { average, count })} /> : null}
        {facts.length ? <dl className="fl-facts">{facts.map((a) => <div key={a.id} style={{ display: 'flex', gap: 5 }}><dt>{a.name}</dt><dd style={{ margin: 0, color: 'var(--uk-color-ink)' }}>{a.values.join(', ')}</dd></div>)}</dl> : null}
      </div>
      {look.list ? <p className="fl-from" style={{ margin: 0, fontSize: 15, color: 'var(--uk-color-text-muted)' }}>{from ? t('market.ships_from', { place: from }) : null}</p> : null}
      <div className="fl-end">
        <p className="fl-price">
          <Price price={p.price} compare={p.compare_at} labels={{ was: t('product.was'), now: t('product.now') }} />
          {later ? <span style={{ font: '600 13px/1.3 var(--uk-font-body)' }}>{later}</span> : null}
        </p>
        {set.card_quick_add !== false && !gone ? <QuickAdd product={p} labels={{ add: t('product.quick_add'), choose: t('market.options') }} pricesHidden={hidden} /> : null}
      </div>
    </article>
  );
}
// end of card

type Props = {
  t: Translate; site?: SiteInfo; heading?: string; link_label?: string; link_href?: string; products?: ProductList | null; sellers?: unknown; columns?: string;
  show_filters?: string; show_sort?: string; show_seller?: string; collection?: CollectionData | null; empty_text?: string; background_colour?: string; text_colour?: string;
};

const COLUMNS = ['3', '4', '5', '6'];
// an address with a place on its page to come back to
// The ways to sort, as links: picking one applies it, with or without scripts. The store's script closes the menu on a
// click outside and on Escape, as it does the header's.
function Sort({ list, id, labels }: { list: ProductList; id: string; labels: Record<string, string> }) {
  const options = list.sort_options.filter((o) => labels[o.value]);
  const chosen = options.find((o) => o.selected) ?? options[0];
  if (options.length < 2 || !chosen) return null;
  return (
    <details className="uk-nav-dropdown fl-sort">
      <summary><span>{labels.label}</span><b>{labels[chosen.value]}</b><Icon name="chevron" size={18} /></summary>
      <ul>
        {options.map((o) => {
          const to = at(o.url, id);
          return <li key={o.value}><a href={to.url} rel="nofollow" aria-current={o === chosen ? 'true' : undefined}>{labels[o.value]}</a></li>;
        })}
      </ul>
    </details>
  );
}

const at = (url: string, id: string) => ({ url: `${url.replace(/#.*$/, '')}#${id}` });
const isSeller = (f: ProductFilter) => /(^|_)sold_by$/.test(f.id);

function Filter({ f, t, list, panel }: { f: ProductFilter; t: Translate; list: ProductList; panel: string }) {
  const chosen = f.type === 'range' ? f.from !== undefined || f.to !== undefined : f.options.some((o) => o.selected);
  const sort = list.sort_options.find((o) => o.selected);
  return (
    <details open={chosen || f.type === 'range' || f.options.length <= 40 || undefined}>
      <summary>{f.label}<Icon name="chevron" size={18} /></summary>
      {f.type === 'range' ? (
        <form method="get" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 8, alignItems: 'end', marginBottom: 16 }}>
          {sort && sort.value !== 'featured' ? <input type="hidden" name="sort" value={sort.value} /> : null}
          {list.filters.flatMap((x) => x.options.filter((o) => o.selected).map((o) => <input key={`${x.id} ${o.value}`} type="hidden" name={`filter_${x.id}`} value={o.value} />))}
          {([['gte', t('filter.min'), f.from, f.min], ['lte', t('filter.max'), f.to, f.max]] as const).map(([side, label, value, hint]) => (
            <label key={side} className="uk-field">
              <span className="uk-label">{label}</span>
              <input className="uk-input" style={{ minHeight: 40, padding: '6px 10px' }} type="number" inputMode="decimal" step="any" min={f.min} max={f.max} name={`filter_${f.id}[${side}]`} defaultValue={value} placeholder={hint === undefined ? undefined : String(hint)} />
            </label>
          ))}
          <button type="submit" className="uk-button uk-button--secondary" style={{ minHeight: 40, padding: '0 12px' }}>{t('common.apply')}</button>
        </form>
      ) : (
        <ul className="fl-opts">
          {f.options.map((o) => ({ ...o, to: at(o.url, panel) })).map((o) => (
            <li key={o.value}>
              <a href={o.to.url} rel="nofollow" aria-current={o.selected ? 'true' : undefined}>
                <span className="fl-tick"><Icon name="check" size={14} /></span>
                {isSeller(f) ? <Flag name={o.label} size={18} /> : null}
                <span style={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere' }}>{o.selected ? <span className="uk-visually-hidden">{`${t('filter.remove')} `}</span> : null}{o.label}</span>
                <span style={{ fontSize: 14, fontWeight: 400, color: 'var(--uk-color-text-subtle)', fontVariantNumeric: 'tabular-nums' }}>{o.count}<span className="uk-visually-hidden">{` ${t('filter.count_word')}`}</span></span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </details>
  );
}

// Beside a search's results: the departments and the shops they come from
function Narrow({ items, shops, t }: { items: ProductData[]; shops: Shops; t: Translate }) {
  const areas = [...new Map(items.flatMap((p) => (p.category ? [[p.category.url, p.category.name] as const] : []))).entries()].slice(0, 10);
  const sellers = [...new Set(items.map(soldBy))].filter((n) => shops.has(n)).slice(0, 12);
  if (areas.length + sellers.length < 2) return null;
  const group = (title: string, body: ReturnType<typeof Flag>[]) => (body.length ? <details open><summary>{title}<Icon name="chevron" size={18} /></summary><ul className="fl-opts">{body}</ul></details> : null);
  return (
    <>
      {group(t('market.departments'), areas.map(([url, name]) => ({ url, name })).map((a) => <li key={a.url}><a href={a.url}>{a.name}</a></li>))}
      {group(t('market.sellers'), sellers.map((name) => ({ name, url: shops.get(name)?.url })).map((s) => <li key={s.name}><a href={s.url}><Flag name={s.name} size={18} />{s.name}</a></li>))}
    </>
  );
}

export default function MarketGrid(p: Props) {
  const { t, site } = p;
  const id = useId();
  const list = p.products && typeof p.products === 'object' ? p.products : null;
  const main = !!list && Array.isArray(list.sort_options) && list.sort_options.length > 0;
  const columns = p.columns && COLUMNS.includes(p.columns) ? p.columns : '5';
  // a row of picks ends on a full row; the page's own list shows them all
  const every = Array.isArray(list?.items) ? list.items : [];
  const items = main || every.length < Number(columns) ? every : every.slice(0, every.length - (every.length % Number(columns)));
  const search = !!list && Array.isArray(list.sort_options) && list.sort_options.length > 0 && site?.page.kind === 'search';
  const query = search ? (list?.query ?? '').trim() : '';
  if (!list || (!items.length && !main && !search)) return null;
  const parts = p.collection && typeof p.collection === 'object' ? p.collection.children : [];
  const chosen = main ? list.active_filters.length : 0;
  const shops = shopsOf(p.sellers);
  const panel = `${id}-filters`;
  // a shop's own page needs no "Sold by"; a filter with one value says nothing
  const filters = main && p.show_filters !== 'hide' ? list.filters.filter((f) => (f.type === 'range' ? f.max !== f.min : f.options.length > (isSeller(f) && p.show_seller === 'hide' ? 999 : f.options.some((o) => o.selected) ? 0 : 1))) : [];
  const narrow = search && items.length ? Narrow({ items, shops, t }) : null;
  const beside = filters.length > 0 || !!narrow;
  const top = search || (site?.page.path === '/products' && main);
  const heading = search ? (query ? t('search.results', { count: list.total, query }) : t('search.search')) : p.heading;
  const look: Look = { t, site, shops, seller: p.show_seller !== 'hide', level: heading || main ? (search || main ? 2 : 3) : 2, list: main, sizes: `(max-width: 600px) 50vw, (max-width: 1100px) 33vw, ${Math.round(1376 / Number(columns))}px` };
  const sort = { label: t('sort.label'), apply: t('common.apply'), featured: search ? t('search.sort_best_match') : t('sort.featured'), best_selling: t('sort.best_selling'), newest: t('sort.newest'), price_asc: t('sort.price_low'), price_desc: t('sort.price_high'), name: t('sort.name') };
  const total = t('market.listings', { count: list.total });
  const to = { link: safeUrl(p.link_href), all: chosen && list.filters[0] ? at(list.filters[0].action.split('?')[0], id).url : '/products' };
  return (
    <section id={id} style={{ padding: search ? 'var(--uk-space-6) 0 var(--uk-section-md)' : main ? '0 0 var(--uk-section-md)' : 'var(--uk-section-sm) 0', ...sectionColours(p) }}>
      <Container>
        {heading ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '6px 24px', marginBottom: 18 }}>
            <Heading level={top ? 1 : 2} size={top ? 'xl' : 'lg'}>{heading}</Heading>
            {p.link_label && to.link && !search ? <a href={to.link} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 28, fontWeight: 600, textUnderlineOffset: 4 }}>{p.link_label}<Icon name="arrow" size={18} /></a> : null}
          </div>
        ) : null}
        <div className={beside ? 'fl-split' : undefined}>
          {beside ? (
            <aside id={panel} className="fl-aside" aria-label={t('filter.button')}>
              {filters.map((f) => <Filter key={f.id} f={f} t={t} list={list} panel={panel} />)}
              {narrow}
              <a className="uk-button uk-button--primary fl-done" href={`#${id}`}>{t('market.show_listings', { listings: total })}</a>
            </aside>
          ) : null}
          <div>
            {main && (items.length || chosen) ? (
              <div className="fl-bar">
                <p role="status">{search ? null : total}</p>
                {beside ? <a className="uk-button uk-button--secondary fl-open" href={`#${panel}`}><Icon name="sliders" size={18} />{t('filter.button')}{chosen ? ` (${chosen})` : ''}</a> : null}
                {p.show_sort !== 'hide' && items.length > 1 ? <Sort list={list} id={id} labels={sort} /> : null}
                {items.length > 1 ? (
                  <fieldset className="fl-view">
                    <legend className="uk-visually-hidden">{t('market.view')}</legend>
                    {(['grid', 'list'] as const).map((v) => [
                      <input key={v} type="radio" name={`${id}-view`} id={`${id}-${v}`} className={`uk-visually-hidden fl-as-${v}`} defaultChecked={v === 'grid'} />,
                      <label key={`${v}-label`} htmlFor={`${id}-${v}`}>
                        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false"><path fill="currentColor" d={v === 'grid' ? 'M1 1h7v7H1zM10 1h7v7h-7zM1 10h7v7H1zM10 10h7v7h-7z' : 'M1 2h16v3H1zM1 7.5h16v3H1zM1 13h16v3H1z'} /></svg>
                        <span className="uk-visually-hidden">{v === 'grid' ? t('market.view_grid') : t('market.view_list')}</span>
                      </label>,
                    ])}
                  </fieldset>
                ) : null}
              </div>
            ) : null}
            {chosen ? <ActiveFilters list={list} anchor={id} labels={{ remove: t('filter.remove') }} /> : null}
            {items.length ? (
              <ul className="fl-cells" style={{ '--cols': beside ? Math.min(5, Number(columns)) : Number(columns) } as CSSProperties}>
                {items.map((x, i) => <li key={x.id}><ProductCell p={x} look={look} priority={main && i < 4} /></li>)}
              </ul>
            ) : parts.length && !chosen ? (
              <ul className="fl-cells" style={{ '--cols': 4 } as CSSProperties}>
                {parts.map((c) => (
                  <li key={c.url}>
                    <article className="fl-card">
                      <div className="fl-photo">{c.image ? <Image image={c.image} alt="" sizes="(max-width: 600px) 50vw, 344px" /> : null}</div>
                      <div className="fl-mid" style={{ paddingBottom: 14 }}><h2 className="fl-name" style={{ font: '700 22px/1.15 var(--uk-font-heading)' }}><a href={c.url}>{c.name}</a></h2></div>
                    </article>
                  </li>
                ))}
              </ul>
            ) : !search || query ? (
              <div style={{ padding: '44px 0', borderBlock: '1px solid var(--uk-color-line-strong)' }}>
                <p style={{ margin: '0 0 16px', fontSize: 19 }}>{search ? t('search.empty') : chosen ? t('filter.empty') : p.empty_text || t('collection.empty')}</p>
                <a className="uk-button uk-button--secondary" href={to.all}>{chosen ? t('market.clear') : t('cart.continue')}</a>
              </div>
            ) : null}
            <div style={{ marginTop: 28 }}><Pagination list={list} prev={t('pagination.previous')} next={t('pagination.next')} label={t('pagination.label')} page={t('pagination.page')} of={t('pagination.of')} anchor={id} /></div>
          </div>
        </div>
      </Container>
    </section>
  );
}
