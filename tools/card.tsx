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
