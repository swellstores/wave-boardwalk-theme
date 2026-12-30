import { useId } from 'react';
import type { CSSProperties } from 'react';
import type { CollectionData, ProductData, ProductFilter, ProductList, SiteInfo, Translate } from 'ui-kit';
import { ActiveFilters, CardRating, Container, Heading, Image, Pagination, Price, pricesHiddenFor, QuickAdd, safeUrl, sectionColours } from 'ui-kit';

// Any list of the store's products as photos in rows, each with its shop, name and price. The page's own list (a
// department's, a shop's, a search's) also gets its count, sort, filters and pages.
//   Filters: beside the list on wide screens, in words: each value is a link that turns it on or off at once and keeps
//   the page where it is; the price is a small form. "On one line" puts the first of them above the list instead, for a
//   shop's own page. On a phone they fold behind Filter, which opens them above the list (its link targets them: no
//   script; the price form has no action, so it answers at the page's own address and keeps them open), and they stay
//   open while values are picked, with the number of products they leave on the button that closes them.
//   A large photo: the fifth product takes two places and shows its second photo, when it has one.
//   A search has no filters in Swell: beside its results are the departments and shops they come from.
export const schema = {
  label: 'Product grid',
  fields: [
    { id: 'heading', type: 'text', label: 'Heading' },
    { id: 'link_label', type: 'text', label: 'Link label' },
    { id: 'link_href', type: 'url', label: 'Link', default: '/products' },
    { id: 'products', type: 'product_list', label: 'Products', max: 48, filters: true, default: { from: 'all', sort: 'newest', limit: 10 } },
    { id: 'sellers', type: 'app_data', label: 'Open shops', app: 'seller_desk', source: 'sellers' },
    { id: 'columns', type: 'select', label: 'Columns', help: 'At most this many; fewer on narrower screens.', options: ['4', '3', '5'], default: '4' },
    { id: 'show_filters', type: 'select', label: 'Filters', help: 'For the page\'s own list.', options: ['beside', 'on one line', 'hide'], default: 'beside' },
    { id: 'show_sort', type: 'select', label: 'Sort', help: 'For the page\'s own list.', options: ['show', 'hide'], default: 'show' },
    { id: 'show_seller', type: 'select', label: 'Seller on each product', help: 'Hide it on a seller\'s own page.', options: ['show', 'hide'], default: 'show' },
    { id: 'large_photo', type: 'select', label: 'One large photo', help: 'On the first page of the page\'s own list.', options: ['hide', 'show'], default: 'hide' },
    { id: 'collection', type: 'collection', label: 'Department', help: 'While it has no products of its own, its sub-departments show in their place.' },
    { id: 'empty_text', type: 'text', label: 'Words when there are no products' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
/* card */
& .fl-cells{display:grid;grid-template-columns:repeat(var(--cols,4),minmax(0,1fr));gap:48px 16px;margin:0;padding:0;list-style:none}& .fl-cells>li{min-width:0}& .fl-card{position:relative;display:flex;flex-direction:column;min-width:0;height:100%}& .fl-photo{position:relative;display:grid;place-items:center;aspect-ratio:3 / 4;background:var(--uk-color-tile);overflow:hidden}& .fl-photo>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:none}& .fl-none{color:var(--uk-color-text-muted)}& .fl-whole>img{object-fit:contain}& .fl-gone .fl-photo>img{opacity:.55}& .fl-words{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 14px;align-content:start;padding-top:12px}/* two links on lines of their own:24px apart,so each can be tapped */ & .fl-words>*{grid-column:1 / -1;margin:0;line-height:1.6}& .fl-by{font-weight:500;overflow-wrap:anywhere}& .fl-by a{position:relative;z-index:1;color:inherit;text-decoration:none}& .fl-by a:hover,& .fl-card:hover .fl-name a{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}& .fl-words>.fl-name{grid-column:1;font:400 15px/1.6 var(--uk-font-body);letter-spacing:0;color:inherit}& .fl-name a{color:inherit;text-decoration:none}& .fl-name a::after{content:"";position:absolute;inset:0}& .fl-name a:focus-visible{outline:0}& .fl-name a:focus-visible::after{outline:2px solid var(--uk-color-ink);outline-offset:2px}& .fl-words>.fl-price{grid-column:2;font-variant-numeric:tabular-nums;text-align:end}& .fl-price .uk-price{gap:0 8px;justify-content:flex-end;font-weight:400}& .fl-tag{color:var(--uk-color-text-muted)}& .fl-words .uk-card-rating{margin-top:4px}& .uk-sell-add{position:relative;z-index:1;justify-self:start}& .uk-sell-add .uk-button,& a.uk-sell-add.uk-button{display:inline;min-height:0;margin-top:6px;padding:0 0 1px;border-bottom:1px solid;background:none;box-shadow:none;color:inherit;font-size:15px;font-weight:400;line-height:1.5}& .uk-sell-add .uk-button:hover,& a.uk-sell-add.uk-button:hover{border-color:transparent}& .uk-sell-add .uk-button::before,& a.uk-sell-add.uk-button::before{content:"";position:absolute;inset:0 -8px -8px}@media (max-width:1000px){& .fl-cells{grid-template-columns:repeat(3,minmax(0,1fr))}}@media (max-width:700px){& .fl-cells{grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 8px}& .fl-words{display:block;padding-top:10px}& .fl-words>.fl-price{text-align:start}& .fl-price .uk-price{justify-content:flex-start}}
/* end of card */
& .fl-top { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px 24px; margin-bottom: 24px; }
& .fl-top .uk-heading { margin: 0; }
& .fl-top h1.uk-heading { margin-top: 32px; font-weight: 300; letter-spacing: -.035em; overflow-wrap: anywhere; }
& .fl-top a, & .fl-more { padding-bottom: 2px; border-bottom: 1px solid; text-decoration: none; }
& .fl-top a:hover, & .fl-more:hover { border-color: transparent; }
& .fl-split { display: grid; grid-template-columns: minmax(160px, 220px) minmax(0, 1fr); gap: 32px; align-items: start; }
& .fl-split > div { min-width: 0; }
& [id] { scroll-margin-top: calc(var(--uk-header-sticky, 0px) + 16px); }
& .fl-bar { display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px 26px; margin-bottom: 24px; }
& .fl-ruled { padding-top: 14px; border-top: 1px solid var(--uk-color-ink); }
& .fl-bar p { margin: 0; }
& .fl-bar > ul { display: flex; flex-wrap: wrap; gap: 4px 26px; margin: 0; padding: 0; list-style: none; }
& .fl-bar a { text-decoration: none; }
& .fl-bar > ul a:hover, & .fl-opts a:hover > span:first-child, & .fl-sort a:hover { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 4px; }
& [aria-current] > span:first-child, & .fl-bar [aria-current], & .fl-sort [aria-current] { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 4px; }
& .fl-sort { position: relative; margin-inline-start: auto; }
& .fl-sort summary { display: flex; align-items: center; gap: 8px; }
& .fl-sort svg { flex: none; width: 11px; height: 7px; }
& .fl-sort[open] svg { rotate: 180deg; }
& .fl-sort ul { position: absolute; z-index: 5; top: calc(100% + 10px); inset-inline-end: 0; min-width: 190px; margin: 0; padding: 10px 0; border: 1px solid var(--uk-color-line); background: var(--uk-color-bg); list-style: none; }
& .fl-sort li a { display: block; padding: 6px 18px; white-space: nowrap; }
& .fl-open, & .fl-done { display: none; }
& .uk-active-filters { gap: 6px 22px; margin-bottom: 24px; }
& .uk-active-filters .uk-chip { min-height: 28px; padding: 0; border: 0; font-size: 15px; }
& .fl-aside { display: grid; gap: 30px; }
& .fl-aside b { display: block; margin-bottom: 8px; font-weight: 500; }
& .fl-opts { margin: 0; padding: 0; list-style: none; max-height: 392px; overflow-y: auto; scrollbar-width: thin; }
& .fl-opts a { display: flex; justify-content: space-between; gap: 12px; padding-block: 4px; padding-inline-end: 2px; text-decoration: none; }
& .fl-opts a > span:first-child { min-width: 0; overflow-wrap: anywhere; }
& .fl-opts a > span:last-child:not(:first-child) { color: var(--uk-color-text-muted); font-variant-numeric: tabular-nums; }
& .fl-price-form { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
& .fl-price-form .uk-input { min-height: 44px; padding: 6px 10px; }
& .fl-price-form .uk-label { font-weight: 400; }
& .fl-price-form button { grid-column: 1 / -1; min-height: 44px; font-weight: 500; }
& .fl-wide { grid-column: span 2; }
& .fl-wide .fl-photo { flex: 1 0 auto; aspect-ratio: 5 / 3; }
@media (max-width: 900px) {
  & .fl-split { grid-template-columns: minmax(0, 1fr); gap: 0; }
  & .fl-aside:not(:target) { display: none; }
  & .fl-open { display: block; }
  & .fl-done { display: flex; margin-bottom: 28px; }
  & .fl-opts a { padding-block: 9px; }
  & .fl-opts { max-height: 300px; }
  & .fl-sort li a { padding-block: 11px; }
}
@media (max-width: 700px) {
  & .fl-wide .fl-photo { aspect-ratio: 4 / 5; }
  & .fl-bar > ul { flex: 0 0 100%; order: 1; flex-wrap: nowrap; overflow-x: auto; margin-inline: calc(-1 * var(--uk-gutter)); padding: 4px var(--uk-gutter); box-sizing: content-box; scrollbar-width: none; }
  & .fl-bar > ul li { flex: none; }
}
`;

// shops
// The open shops, newest first (Seller Desk's "sellers" data): none without the app. sells: what the shop says it
// sells, in a few words; photo: its wide picture, sent for the newest shops.
type Shop = { name: string; slug: string; url: string; from: string; sells: string; photo: string; count: number };
function openShops(data: unknown): Shop[] {
  const d = data as { status?: string; value?: { sellers?: unknown } | null } | null | undefined;
  const list = d?.status === 'ok' && Array.isArray(d.value?.sellers) ? d.value.sellers as Record<string, unknown>[] : [];
  const text = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
  return list.flatMap((s) => (text(s?.name) && text(s.slug) ? [{ name: text(s.name), slug: text(s.slug), url: `/categories/${text(s.slug)}`, from: text(s.ships_from), sells: text(s.specialty), photo: text(s.banner), count: Number(s.listings) || 0 }] : []));
}
// end of shops

// card
// A product as the theme draws it in every list. Its seller is its "Sold by" attribute, which Seller Desk keeps on each
// product, so a card asks the app for nothing. shops: the open shops by name (Seller Desk's "sellers" data), for the
// link to the shop; without them the name is plain text. Every photo is cropped to the same shape on the same
// background, so many sellers' photos sit together. A section can't import a file of the theme's: tools/stamp.mjs keeps this copy the same in each one that lists products.
type Shops = Map<string, Shop>;
type Look = { t: Translate; site?: SiteInfo; shops?: Shops; seller: boolean; level: 2 | 3; sizes: string };
const soldBy = (p: ProductData) => (Array.isArray(p.attributes) ? p.attributes : []).find((a) => a?.id === 'sold_by')?.values?.[0]?.trim() || '';
const shopsOf = (data: unknown): Shops => new Map(openShops(data).map((s) => [s.name, s]));
// wide: a cell two columns across, which shows the product's second photo
function ProductCell({ p, look, priority = false, eager = false, wide = false }: { p: ProductData; look: Look; priority?: boolean; eager?: boolean; wide?: boolean }) {
  const { t, site, shops } = look;
  const set = site?.theme_settings ?? {};
  const seller = look.seller && set.card_seller !== false ? soldBy(p) || site?.store.name || '' : '';
  const shop = shops?.get(seller);
  const gone = !!p.price && !p.available && (p.stock === 'out_of_stock' || p.stock === 'discontinued');
  const off = p.available && p.price && p.compare_at && p.compare_at.amount > p.price.amount ? Math.round((1 - p.price.amount / p.compare_at.amount) * 100) : 0;
  const tag = gone ? t('product.sold_out') : off ? t('market.percent_off', { percent: off }) : p.stock === 'preorder' ? t('product.preorder') : p.stock === 'backorder' ? t('product.backorder') : '';
  const hidden = pricesHiddenFor(site, t('product.sign_in_prices'), { label: t('product.prices_pending'), href: set.apply_page });
  const photo = wide ? p.images?.[1] ?? p.image : p.image;
  const name = <a href={p.url}>{p.name}</a>;
  return (
    <article className={gone ? 'fl-card fl-gone' : 'fl-card'}>
      <a href={p.url} tabIndex={-1} aria-hidden="true" className={set.card_photo_fit === 'contain' ? 'fl-photo fl-whole' : 'fl-photo'}>
        {photo ? <Image image={photo} alt="" sizes={look.sizes} priority={priority} eager={eager} /> : <span className="fl-none">{t('market.no_photo')}</span>}
      </a>
      <div className="fl-words">
        {seller ? <p className="fl-by">{shop ? <a href={shop.url}>{seller}</a> : seller}</p> : null}
        {look.level === 2 ? <h2 className="fl-name">{name}</h2> : <h3 className="fl-name">{name}</h3>}
        <div className="fl-price"><Price price={p.price} compare={p.compare_at} labels={{ was: t('product.was'), now: t('product.now') }} /></div>
        {tag ? <p className="fl-tag">{tag}</p> : null}
        {set.card_rating !== false ? <CardRating rating={p.rating} label={(average, count) => t('product.rated', { average, count })} /> : null}
        {set.card_quick_add === true && !gone ? <QuickAdd product={p} labels={{ add: t('product.quick_add'), choose: t('market.options') }} pricesHidden={hidden} /> : null}
      </div>
    </article>
  );
}
// end of card

// Which product takes two columns: one with a second photo, under the first row, that leaves no hole in its row and isn't
// alone in it; else one in the first row; -1 for none.
function widest(items: ProductData[], n: number): number {
  const two = (x: ProductData) => x.images?.length > 1;
  const under = items.findIndex((x, i) => i >= n && two(x) && i % n < n - 1 && (i % n > 0 || i < items.length - 1));
  return under >= 0 ? under : items.findIndex((x, i) => i < n - 1 && two(x));
}

type Props = {
  t: Translate; site?: SiteInfo; heading?: string; link_label?: string; link_href?: string; products?: ProductList | null; sellers?: unknown; columns?: string;
  show_filters?: string; show_sort?: string; show_seller?: string; large_photo?: string; collection?: CollectionData | null; empty_text?: string; background_colour?: string; text_colour?: string;
};

const COLUMNS = ['3', '4', '5'];
// an address with a place on its page to come back to
const at = (url: string, id: string) => ({ url: `${url.replace(/#.*$/, '')}#${id}` });
const isStock = (f: ProductFilter) => f.id === 'stock_status';
const isSeller = (f: ProductFilter) => /(^|_)sold_by$/.test(f.id);
const down = <svg viewBox="0 0 12 7" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true" focusable="false"><path d="M1 1l5 5 5-5" /></svg>;

// The ways to sort, as links: picking one applies it, with or without scripts. The store's script closes the menu on a
// click outside and on Escape, as it does the header's.
function Sort({ list, id, labels }: { list: ProductList; id: string; labels: Record<string, string> }) {
  const options = list.sort_options.filter((o) => labels[o.value]);
  const chosen = options.find((o) => o.selected) ?? options[0];
  if (options.length < 2 || !chosen) return null;
  return (
    <details className="uk-nav-dropdown fl-sort">
      <summary><span className="uk-visually-hidden">{labels.label}</span>{labels[chosen.value]}{down}</summary>
      <ul>
        {options.map((o) => {
          const to = at(o.url, id);
          return <li key={o.value}><a href={to.url} rel="nofollow" aria-current={o === chosen ? 'true' : undefined}>{labels[o.value]}</a></li>;
        })}
      </ul>
    </details>
  );
}

function Filter({ f, t, list, panel }: { f: ProductFilter; t: Translate; list: ProductList; panel: string }) {
  const sort = list.sort_options.find((o) => o.selected);
  return (
    <div role="group" aria-label={f.label}>
      <b>{f.label}</b>
      {f.type === 'range' ? (
        <form method="get" className="fl-price-form">
          {sort && sort.value !== 'featured' ? <input type="hidden" name="sort" value={sort.value} /> : null}
          {list.filters.flatMap((x) => x.options.filter((o) => o.selected).map((o) => <input key={`${x.id} ${o.value}`} type="hidden" name={`filter_${x.id}`} value={o.value} />))}
          {([['gte', t('filter.min'), f.from, f.min], ['lte', t('filter.max'), f.to, f.max]] as const).map(([side, label, value, hint]) => (
            <label key={side} className="uk-field">
              <span className="uk-label">{label}</span>
              <input className="uk-input" type="number" inputMode="decimal" step="any" min={f.min} max={f.max} name={`filter_${f.id}[${side}]`} defaultValue={value} placeholder={hint === undefined ? undefined : String(hint)} />
            </label>
          ))}
          <button type="submit" className="uk-button uk-button--secondary">{t('common.apply')}</button>
        </form>
      ) : (
        <ul className="fl-opts">
          {f.options.map((o) => ({ ...o, to: at(o.url, panel) })).map((o) => (
            <li key={o.value}>
              <a href={o.to.url} rel="nofollow" aria-current={o.selected ? 'true' : undefined}>
                <span>{o.selected ? <span className="uk-visually-hidden">{`${t('filter.remove')} `}</span> : null}{o.label}</span>
                <span>{o.count}<span className="uk-visually-hidden">{` ${t('filter.count_word')}`}</span></span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Beside a search's results: the departments and the shops they come from
function Narrow({ items, shops, t }: { items: ProductData[]; shops: Shops; t: Translate }) {
  const areas = [...new Map(items.flatMap((p) => (p.category ? [[p.category.url, p.category.name] as const] : []))).entries()].slice(0, 10).map(([url, name]) => ({ url, name }));
  const sellers = [...new Set(items.map(soldBy))].flatMap((n) => shops.get(n) ?? []).slice(0, 12).map(({ url, name }) => ({ url, name }));
  if (areas.length + sellers.length < 2) return null;
  const group = (title: string, links: { url: string; name: string }[]) => (links.length ? <div role="group" aria-label={title}><b>{title}</b><ul className="fl-opts">{links.map((a) => <li key={a.url}><a href={a.url}><span>{a.name}</span></a></li>)}</ul></div> : null);
  return <>{group(t('market.sellers'), sellers)}{group(t('market.departments'), areas)}</>;
}

export default function MarketGrid(p: Props) {
  const { t, site } = p;
  const id = useId();
  const list = p.products && typeof p.products === 'object' ? p.products : null;
  const main = !!list && Array.isArray(list.sort_options) && list.sort_options.length > 0;
  const columns = Number(p.columns && COLUMNS.includes(p.columns) ? p.columns : '4');
  // a row of picks ends on a full row; the page's own list shows them all
  const every = Array.isArray(list?.items) ? list.items : [];
  const items = main || every.length < columns ? every : every.slice(0, every.length - (every.length % columns));
  const search = main && site?.page.kind === 'search';
  const query = search ? (list?.query ?? '').trim() : '';
  if (!list || (!items.length && !main)) return null;
  const parts = p.collection && typeof p.collection === 'object' ? p.collection.children : [];
  const chosen = main ? list.active_filters.length : 0;
  const shops = shopsOf(p.sellers);
  const panel = `${id}-filters`;
  // a shop's own page needs no "Sold by"; a filter with one value says nothing
  const rank = (f: ProductFilter) => (isSeller(f) ? 0 : f.id === 'category' ? 1 : f.type === 'range' ? 3 : isStock(f) ? 4 : 2);
  const filters = main && p.show_filters !== 'hide' ? [...list.filters].sort((a, b) => rank(a) - rank(b)).filter((f) => (f.type === 'range' ? f.max !== f.min : f.options.length > (isSeller(f) && p.show_seller === 'hide' ? 999 : f.options.some((o) => o.selected) ? 0 : 1))) : [];
  const line = p.show_filters === 'on one line';
  const inLine = line ? filters.find((f) => f.type !== 'range' && !isStock(f) && f.options.length <= 8) : undefined;
  const narrow = search && items.length ? Narrow({ items, shops, t }) : null;
  const beside = !line && (filters.length > 0 || !!narrow);
  const top = search || (site?.page.path === '/products' && main);
  const heading = search ? (query ? t('search.results', { count: list.total, query }) : t('search.search')) : p.heading;
  const n = beside ? Math.min(3, columns) : columns;
  const look: Look = { t, site, shops, seller: p.show_seller !== 'hide', level: heading && !main ? 3 : 2, sizes: `(max-width: 700px) 50vw, (max-width: 1000px) 33vw, ${Math.round((beside ? 84 : 100) / n)}vw` };
  const wide = main && !search && p.large_photo === 'show' && !chosen && list.page <= 1 && items.length > 4 ? widest(items, n) : -1;
  const sort = { label: t('sort.label'), featured: search ? t('search.sort_best_match') : t('sort.featured'), best_selling: t('sort.best_selling'), newest: t('sort.newest'), price_asc: t('sort.price_low'), price_desc: t('sort.price_high'), name: t('sort.name') };
  const total = t('market.listings', { count: list.total });
  const to = { link: safeUrl(p.link_href), all: chosen && list.filters[0] ? at(list.filters[0].action.split('?')[0], id).url : '/products' };
  return (
    <section id={id} style={{ padding: main ? (line ? '80px 0 0' : '0 0 var(--uk-section-md)') : 'var(--uk-section-lg) 0 0', ...sectionColours(p) }}>
      <Container>
        {heading ? (
          <div className="fl-top">
            <Heading level={top ? 1 : 2} size={top ? 'xl' : 'lg'}>{heading}</Heading>
            {p.link_label && to.link && !search ? <a href={to.link}>{p.link_label}</a> : null}
          </div>
        ) : null}
        {main && (items.length || chosen) ? (
          <div className={line ? 'fl-bar fl-ruled' : 'fl-bar'}>
            {search ? null : <p role="status">{total}</p>}
            {beside ? <a className="fl-open" href={`#${panel}`}>{t('filter.button')}{chosen ? ` (${chosen})` : ''}</a> : null}
            {inLine ? <ul aria-label={inLine.label}>{inLine.options.map((o) => ({ ...o, to: at(o.url, id) })).map((o) => <li key={o.value}><a href={o.to.url} rel="nofollow" aria-current={o.selected ? 'true' : undefined}>{o.selected ? <span className="uk-visually-hidden">{`${t('filter.remove')} `}</span> : null}{o.label}</a></li>)}</ul> : null}
            {p.show_sort !== 'hide' && items.length > 1 ? <Sort list={list} id={id} labels={sort} /> : null}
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
            {chosen && !inLine ? <ActiveFilters list={list} anchor={id} labels={{ remove: t('filter.remove') }} /> : null}
            {items.length ? (
              <ul className="fl-cells" style={{ '--cols': n } as CSSProperties}>
                {items.map((x, i) => <li key={x.id} className={i === wide ? 'fl-wide' : undefined}><ProductCell p={x} look={i === wide ? { ...look, sizes: '(max-width: 700px) 100vw, 50vw' } : look} priority={main && i < 2} eager={main && i < n} wide={i === wide} /></li>)}
              </ul>
            ) : parts.length && !chosen ? (
              <ul className="fl-cells">
                {parts.map((c) => (
                  <li key={c.url}>
                    <article className="fl-card">
                      <div className="fl-photo">{c.image ? <Image image={c.image} alt="" sizes="(max-width: 700px) 50vw, 25vw" /> : null}</div>
                      <div className="fl-words"><h2 className="fl-name"><a href={c.url}>{c.name}</a></h2></div>
                    </article>
                  </li>
                ))}
              </ul>
            ) : !search || query ? (
              <div style={{ paddingTop: 20, borderTop: '1px solid var(--uk-color-ink)' }}>
                <p style={{ margin: '0 0 16px' }}>{search ? t('search.empty') : chosen ? t('filter.empty') : p.empty_text || t('collection.empty')}</p>
                <a className="fl-more" href={to.all}>{chosen ? t('market.clear') : t('cart.continue')}</a>
              </div>
            ) : null}
            <div style={{ marginTop: 48 }}><Pagination list={list} prev={t('pagination.previous')} next={t('pagination.next')} label={t('pagination.label')} page={t('pagination.page')} of={t('pagination.of')} anchor={id} /></div>
          </div>
        </div>
      </Container>
    </section>
  );
}
