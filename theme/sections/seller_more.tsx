import type { CSSProperties } from 'react';
import type { ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';
import { CardRating, Container, Heading, Icon, Image, Price, pricesHiddenFor, QuickAdd } from 'ui-kit';

// Under a listing: more from the same seller, and the same department from other sellers. Both come from one list (the
// product's department), sorted by who sells each; the link goes to everything the seller has. The products in view
// (its own page's list) are never repeated: the listing itself is left out.
export const schema = {
  label: 'More from this seller',
  fields: [
    { id: 'product', type: 'product', label: 'Product', default: 'current' },
    { id: 'products', type: 'product_list', label: 'Products', max: 48, default: { from: 'related', limit: 36 } },
    { id: 'sellers', type: 'app_data', label: 'Open shops', app: 'seller_desk', source: 'sellers' },
    { id: 'count', type: 'select', label: 'Products in each row', options: ['6', '5', '4'], default: '6' },
    { id: 'others', type: 'select', label: 'From other sellers', options: ['show', 'hide'], default: 'show' },
  ],
} as const;

export const styles = `
/* card */
& .fl-flag{outline:1px solid var(--uk-color-ink)}& .fl-cells{display:grid;grid-template-columns:repeat(var(--cols,6),minmax(0,1fr));gap:1px;margin:0;padding:0;list-style:none}& .fl-cells>li{display:grid;min-width:0;outline:1px solid var(--uk-color-line-strong)}& .fl-card{position:relative;display:flex;flex-direction:column;min-width:0}& .fl-photo{position:relative;display:grid;place-items:center;aspect-ratio:1;background:var(--uk-color-tile);color:var(--uk-color-outline);overflow:hidden;text-decoration:none}& .fl-photo>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:none;mix-blend-mode:multiply}& .fl-photo>.fl-flag{position:absolute;inset:0;width:100%;height:100% !important;opacity:.13}& .fl-none{position:relative;font-size:14px;color:var(--uk-color-text-muted)}& .fl-whole>img{object-fit:contain;padding:8%}& .fl-gone .fl-photo>img{opacity:.5}& .fl-tag{position:absolute;top:0;inset-inline-start:0;padding:5px 9px;background:var(--uk-color-highlight);color:var(--uk-color-ink);font:700 16px/1.1 var(--uk-font-accent)}& .fl-gone .fl-tag{background:var(--uk-color-ink);color:var(--uk-color-bg)}& .fl-mid{display:grid;gap:6px;align-content:start;flex:1;padding:12px 14px 0;min-width:0}& .fl-by{display:flex;align-items:center;gap:8px;margin:0;min-width:0;font-size:14px;line-height:1.25;color:var(--uk-color-text-muted)}& .fl-by>:last-child{padding:3px 0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}& .fl-by a{position:relative;z-index:1;color:inherit;text-decoration:none}& .fl-by a:hover,& .fl-card:hover .fl-name a{text-decoration:underline;text-underline-offset:3px}& .fl-name{margin:0;font:600 16px/1.3 var(--uk-font-body);letter-spacing:0;color:var(--uk-color-heading)}& .fl-name a{color:inherit;text-decoration:none}& .fl-name a::after{content:"";position:absolute;inset:0}& .fl-name a:focus-visible{outline:0}& .fl-name a:focus-visible::after{outline:3px solid var(--uk-color-ink);outline-offset:-3px}& .fl-end{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:6px 10px;padding:8px 14px 14px;min-height:58px}& .fl-price{display:grid;margin:0;align-content:end;min-height:36px;font:800 23px/1.05 var(--uk-font-heading);font-variant-numeric:tabular-nums;color:var(--uk-color-heading)}& .fl-price .uk-price{display:grid;justify-items:start;gap:3px;font-weight:800}& .fl-price .uk-price-now{color:inherit !important}& .fl-price .uk-price-was{order:-1;font-size:16px;font-weight:500}& .uk-sell-add{position:relative;z-index:1}& .uk-sell-add .uk-button,& a.uk-sell-add{min-height:36px;padding:0 13px;font-size:14px}& .uk-sell-add .uk-button:hover,& a.uk-sell-add:hover{background:var(--uk-color-ink);color:var(--uk-color-bg)}@media (max-width:1180px){& .fl-cells{grid-template-columns:repeat(auto-fill,minmax(196px,1fr))}}@media (max-width:600px){& .fl-cells{grid-template-columns:repeat(2,minmax(0,1fr));margin:0 calc(-1 * var(--uk-gutter))}& .fl-mid{padding:10px 12px 0}& .fl-end{padding:8px 12px 12px}& .fl-name{font-size:15px}& .fl-price{font-size:21px}}
/* end of card */
& .fl-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 24px; margin-bottom: 16px; }
& .fl-row .uk-heading { margin: 0; }
& .fl-row > a { display: inline-flex; align-items: center; gap: 6px; min-height: 28px; font-weight: 600; text-underline-offset: 4px; }
& .fl-one { grid-template-columns: repeat(var(--in-row), minmax(0, 1fr)); }
@media (max-width: 1100px) {
  & .fl-one { display: flex; overflow-x: auto; scroll-snap-type: x proximity; scrollbar-width: thin; padding: 1px; }
  & .fl-one > li { flex: 0 0 210px; scroll-snap-align: start; }
}
@media (max-width: 600px) { & .fl-one > li { flex-basis: 168px; } }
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

type Props = { t: Translate; site?: SiteInfo; product?: ProductData | null; products?: ProductList | null; sellers?: unknown; count?: string; others?: string };

export default function SellerMore({ t, site, product, products, sellers, count = '6', others }: Props) {
  if (!product || typeof product !== 'object') return null;
  const list = (Array.isArray(products?.items) ? products.items : []).filter((p) => p.id !== product.id);
  const seller = soldBy(product);
  const shops = shopsOf(sellers);
  const n = Number(count) || 6;
  const same = list.filter((p) => soldBy(p) === seller).slice(0, n);
  const more = others === 'hide' ? [] : list.filter((p) => soldBy(p) !== seller).slice(0, n);
  const shop = shops.get(seller);
  const look: Look = { t, site, shops, seller: false, level: 3, sizes: `(max-width: 600px) 168px, (max-width: 1100px) 210px, ${Math.round(1376 / n)}px` };
  const row = (items: ProductData[], showSeller: boolean) => (
    <ul className="fl-cells fl-one" style={{ '--in-row': n } as CSSProperties}>{items.map((p) => <li key={p.id}><ProductCell p={p} look={{ ...look, seller: showSeller }} /></li>)}</ul>
  );
  if (!same.length && !more.length) return null;
  return (
    <section style={{ padding: '0 0 var(--uk-section-md)' }}>
      <Container>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--uk-section-sm)' }}>
          {same.length ? (
            <div>
              <div className="fl-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                  <Flag name={seller || site?.store.name || ''} size={30} />
                  <Heading level={2} size="md">{t('market.more_from', { seller: seller || site?.store.name || '' })}</Heading>
                </div>
                {shop ? <a href={shop.url}>{t('market.visit_shop')}<Icon name="arrow" size={18} /></a> : null}
              </div>
              {row(same, false)}
            </div>
          ) : null}
          {more.length ? (
            <div>
              <div className="fl-row">
                <Heading level={2} size="md">{t('market.other_sellers')}</Heading>
                {product.category ? <a href={product.category.url}>{t('market.all_in', { department: product.category.name })}<Icon name="arrow" size={18} /></a> : null}
              </div>
              {row(more, true)}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
