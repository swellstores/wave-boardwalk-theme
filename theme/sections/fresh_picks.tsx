import type { ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';
import { CardRating, Container, Heading, Image, Price, pricesHiddenFor, QuickAdd, safeUrl, sectionColours } from 'ui-kit';

// Five products: one large, four beside it. The large one is the first of the first few with a second photo, which it
// shows. Fewer than five products make one plain row.
export const schema = {
  label: 'Five products',
  fields: [
    { id: 'heading', type: 'text', label: 'Heading', default: 'New this week' },
    { id: 'link_label', type: 'text', label: 'Link label', default: 'Everything new' },
    { id: 'link_href', type: 'url', label: 'Link', default: '/products?sort=newest' },
    { id: 'products', type: 'product_list', label: 'Products', max: 8, default: { from: 'all', sort: 'newest', limit: 8 } },
    { id: 'sellers', type: 'app_data', label: 'Open shops', app: 'seller_desk', source: 'sellers' },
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
& .fl-top a { padding-bottom: 2px; border-bottom: 1px solid; text-decoration: none; }
& .fl-top a:hover { border-color: transparent; }
& .fl-five { row-gap: 40px; }
& .fl-five > li:first-child { grid-column: span 2; grid-row: span 2; }
& .fl-five > li:first-child .fl-photo { flex: 1; aspect-ratio: auto; min-height: 420px; }
@media (max-width: 1000px) { & .fl-five { grid-template-columns: repeat(2, minmax(0, 1fr)); } & .fl-five > li:first-child .fl-photo { flex: none; aspect-ratio: 4 / 5; min-height: 0; } }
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

type Props = {
  t: Translate; site?: SiteInfo; heading?: string; link_label?: string; link_href?: string; products?: ProductList | null; sellers?: unknown; background_colour?: string; text_colour?: string;
};

export default function FreshPicks({ t, site, heading, link_label, link_href, products, sellers, ...colours }: Props) {
  const list = Array.isArray(products?.items) ? products.items : [];
  if (!list.length) return null;
  const five = list.length >= 5;
  const lead = five ? list.slice(0, 5).find((p) => p.images?.length > 1) ?? list[0] : null;
  const items = lead ? [lead, ...list.filter((p) => p !== lead).slice(0, 4)] : list.slice(0, 4);
  const to = { link: safeUrl(link_href) };
  const look: Look = { t, site, shops: shopsOf(sellers), seller: true, level: heading ? 3 : 2, sizes: '(max-width: 1000px) 50vw, 25vw' };
  return (
    <section style={{ padding: 'var(--uk-section-lg) 0 0', ...sectionColours(colours) }}>
      <Container>
        {heading ? (
          <div className="fl-top">
            <Heading level={2} size="lg">{heading}</Heading>
            {link_label && to.link ? <a href={to.link}>{link_label}</a> : null}
          </div>
        ) : null}
        <ul className={five ? 'fl-cells fl-five' : 'fl-cells'}>
          {items.map((p) => <li key={p.id}><ProductCell p={p} wide={p === lead} look={p === lead ? { ...look, sizes: '(max-width: 1000px) 100vw, 50vw' } : look} /></li>)}
        </ul>
      </Container>
    </section>
  );
}
