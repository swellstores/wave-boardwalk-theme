import type { CSSProperties } from 'react';
import type { ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';
import { CardRating, Container, Heading, Image, Price, pricesHiddenFor, QuickAdd } from 'ui-kit';

// Under a listing: more from the same seller, and the same department from other sellers. Both come from one list (the
// product's department), sorted by who sells each; the link goes to everything the seller has. The products in view
// (its own page's list) are never repeated: the listing itself is left out.
export const schema = {
  label: 'More from this seller',
  fields: [
    { id: 'product', type: 'product', label: 'Product', default: 'current' },
    { id: 'products', type: 'product_list', label: 'Products', max: 48, default: { from: 'related', limit: 36 } },
    { id: 'sellers', type: 'app_data', label: 'Open shops', app: 'seller_desk', source: 'sellers' },
    { id: 'count', type: 'select', label: 'Products in each row', options: ['4', '5', '3'], default: '4' },
    { id: 'others', type: 'select', label: 'From other sellers', options: ['show', 'hide'], default: 'show' },
  ],
} as const;

export const styles = `
/* card */
& .fl-cells{display:grid;grid-template-columns:repeat(var(--cols,4),minmax(0,1fr));gap:48px 16px;margin:0;padding:0;list-style:none}& .fl-cells>li{min-width:0}& .fl-card{position:relative;display:flex;flex-direction:column;min-width:0;height:100%}& .fl-photo{position:relative;display:grid;place-items:center;aspect-ratio:3 / 4;background:var(--uk-color-tile);overflow:hidden}& .fl-photo>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:none}& .fl-none{color:var(--uk-color-text-muted)}& .fl-whole>img{object-fit:contain}& .fl-gone .fl-photo>img{opacity:.55}& .fl-words{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 14px;align-content:start;padding-top:12px}/* two links on lines of their own:24px apart,so each can be tapped */ & .fl-words>*{grid-column:1 / -1;margin:0;line-height:1.6}& .fl-by{font-weight:500;overflow-wrap:anywhere}& .fl-by a{position:relative;z-index:1;color:inherit;text-decoration:none}& .fl-by a:hover,& .fl-card:hover .fl-name a{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}& .fl-words>.fl-name{grid-column:1;font:400 15px/1.6 var(--uk-font-body);letter-spacing:0;color:inherit}& .fl-name a{color:inherit;text-decoration:none}& .fl-name a::after{content:"";position:absolute;inset:0}& .fl-name a:focus-visible{outline:0}& .fl-name a:focus-visible::after{outline:2px solid var(--uk-color-ink);outline-offset:2px}& .fl-words>.fl-price{grid-column:2;font-variant-numeric:tabular-nums;text-align:end}& .fl-price .uk-price{gap:0 8px;justify-content:flex-end;font-weight:400}& .fl-tag{color:var(--uk-color-text-muted)}& .fl-words .uk-card-rating{margin-top:4px}& .uk-sell-add{position:relative;z-index:1;justify-self:start}& .uk-sell-add .uk-button,& a.uk-sell-add.uk-button{display:inline;min-height:0;margin-top:6px;padding:0 0 1px;border-bottom:1px solid;background:none;box-shadow:none;color:inherit;font-size:15px;font-weight:400;line-height:1.5}& .uk-sell-add .uk-button:hover,& a.uk-sell-add.uk-button:hover{border-color:transparent}& .uk-sell-add .uk-button::before,& a.uk-sell-add.uk-button::before{content:"";position:absolute;inset:0 -8px -8px}@media (max-width:1000px){& .fl-cells{grid-template-columns:repeat(3,minmax(0,1fr))}}@media (max-width:700px){& .fl-cells{grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 8px}& .fl-words{display:block;padding-top:10px}& .fl-words>.fl-price{text-align:start}& .fl-price .uk-price{justify-content:flex-start}}
/* end of card */
& .fl-row { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px 24px; margin-bottom: 24px; }
& .fl-row .uk-heading { margin: 0; }
& .fl-row > a { padding-bottom: 2px; border-bottom: 1px solid; text-decoration: none; }
& .fl-row > a:hover { border-color: transparent; }
@media (max-width: 1000px) {
  & .fl-one { display: flex; gap: 8px; overflow-x: auto; scroll-snap-type: x proximity; scroll-padding: var(--uk-gutter); scrollbar-width: none; margin-inline: calc(-1 * var(--uk-gutter)); padding: 0 var(--uk-gutter); }
  & .fl-one > li { flex: 0 0 min(62vw, 280px); scroll-snap-align: start; }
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

type Props = { t: Translate; site?: SiteInfo; product?: ProductData | null; products?: ProductList | null; sellers?: unknown; count?: string; others?: string };

export default function SellerMore({ t, site, product, products, sellers, count = '4', others }: Props) {
  if (!product || typeof product !== 'object') return null;
  const list = (Array.isArray(products?.items) ? products.items : []).filter((p) => p.id !== product.id);
  const seller = soldBy(product);
  const shops = shopsOf(sellers);
  const n = Number(count) || 4;
  const same = list.filter((p) => soldBy(p) === seller).slice(0, n);
  const more = others === 'hide' ? [] : list.filter((p) => soldBy(p) !== seller).slice(0, n);
  const shop = shops.get(seller);
  const look: Look = { t, site, shops, seller: false, level: 3, sizes: `(max-width: 1000px) 62vw, ${Math.round(100 / n)}vw` };
  const row = (items: ProductData[], showSeller: boolean) => (
    <ul className="fl-cells fl-one" style={{ '--cols': n } as CSSProperties}>{items.map((p) => <li key={p.id}><ProductCell p={p} look={{ ...look, seller: showSeller }} /></li>)}</ul>
  );
  if (!same.length && more.length < 2) return null; // one product is not a row
  return (
    <section style={{ padding: 'var(--uk-section-md) 0 0' }}>
      <Container>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--uk-section-md)' }}>
          {same.length ? (
            <div>
              <div className="fl-row">
                <Heading level={2} size="lg">{t('market.more_from', { seller: seller || site?.store.name || '' })}</Heading>
                {shop ? <a href={shop.url}>{t('market.visit_shop')}</a> : null}
              </div>
              {row(same, false)}
            </div>
          ) : null}
          {more.length > 1 ? (
            <div>
              <div className="fl-row">
                <Heading level={2} size="lg">{t('market.other_sellers')}</Heading>
                {product.category ? <a href={product.category.url}>{t('market.all_in', { department: product.category.name })}</a> : null}
              </div>
              {row(more, true)}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
