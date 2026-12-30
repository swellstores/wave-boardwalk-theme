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
