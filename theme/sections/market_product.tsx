import type { ReactElement, ReactNode } from 'react';
import type { ProductData, SiteInfo, Translate } from 'ui-kit';
import { AppAction, Container, Icon, Image, pricesHiddenFor, ProductInfo } from 'ui-kit';

// A listing: photos, what it is, and the buy box. Everything needed to decide is in the box: the price, the versions,
// the quantity, the button and the stock, then who sells and ships it (Seller Desk's "sold_by" data): where from, how
// soon, how often on time (only once the shop has shipped enough for the app to say so), its returns, and a question
// to the seller. A product the store sells itself flies the store's flag and has the store's policies.
//   Wide screens: photos, the listing, the box, side by side; the box stays in view. Narrower: photos beside the box.
//   Phones: photos, name, box, listing.
// Blocks: the trail, name and rating go above the listing; the price, versions, purchase options, quantity, button,
// stock and add-ons go in the box; everything else goes under the listing's heading, in the merchant's order.
export const schema = {
  label: 'Listing',
  fields: [
    { id: 'product', type: 'product', label: 'Product', default: 'current' },
    { id: 'seller', type: 'app_data', label: 'Seller', app: 'seller_desk', source: 'sold_by' },
    { id: 'fit', type: 'select', label: 'Photo fit', help: 'Cover fills the square. Contain shows the whole photo.', options: ['cover', 'contain'], default: 'cover' },
    { id: 'zoom', type: 'select', label: 'Photo zoom', options: ['on click', 'on hover', 'off'], default: 'on click' },
    { id: 'ask', type: 'select', label: 'Question to the seller', options: ['show', 'hide'], default: 'show' },
  ],
  blocks: {
    types: [
      'product_breadcrumbs', 'product_title', 'product_rating', 'product_price', 'variant_picker', 'purchase_options', 'product_quantity', 'add_to_cart', 'product_stock', 'product_addons',
      'product_description', 'listing_facts', 'product_specs', 'collapsible_row', 'text', 'video', 'pairs_with', 'bundle_items', 'promises', 'app_block',
    ],
    max: 30,
    default: [
      { type: 'product_breadcrumbs' }, { type: 'product_title' }, { type: 'product_rating' }, { type: 'product_price' }, { type: 'variant_picker' }, { type: 'purchase_options' },
      { type: 'product_quantity' }, { type: 'add_to_cart' }, { type: 'product_stock' }, { type: 'product_description' }, { type: 'bundle_items' }, { type: 'listing_facts' },
    ],
    required: ['add_to_cart'],
  },
} as const;

export const styles = `
& .fl-flag { outline: 1px solid var(--uk-color-ink); }
& .fl-lay { display: grid; grid-template: "trail trail trail" auto "pics head box" auto "pics more box" 1fr / minmax(0, 1.25fr) minmax(0, 1fr) 356px; gap: 0 36px; align-items: start; }
& .fl-pics { grid-area: pics; }
& .fl-trail { grid-area: trail; padding-bottom: 14px; }
& .fl-trail > :empty, & .fl-more > :empty, & .fl-box > :empty { display: none; }
& .fl-head { grid-area: head; display: grid; gap: 8px; margin-bottom: 20px; }
& .fl-head .uk-heading { margin: 0; font-size: clamp(30px, 2.7vw, 42px); }
& .fl-box { grid-area: box; border: 2px solid var(--uk-color-ink); background: var(--uk-color-bg); }
& .fl-more { grid-area: more; display: grid; gap: 24px; }
& .fl-big { position: relative; display: grid; place-items: center; aspect-ratio: 1; background: var(--uk-color-tile); color: var(--uk-color-outline); overflow: hidden; }
& .fl-big > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; background: none; mix-blend-mode: multiply; }
& .fl-whole .fl-big > img { object-fit: contain; }
& .fl-bare { aspect-ratio: 3 / 2; }
& .fl-bare > .fl-flag { position: absolute; inset: 0; width: 100%; height: 100% !important; opacity: .13; }
& .fl-bare > span { position: relative; font-size: 15px; color: var(--uk-color-text-muted); }
& .fl-thumbs { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0 0; padding: 0; list-style: none; }
& .fl-thumbs a { display: block; width: 72px; height: 72px; background: var(--uk-color-tile); border: 1px solid transparent; }
& .fl-thumbs a:hover { border-color: var(--uk-color-outline); }
& .fl-thumbs a[aria-current="true"] { outline: 2px solid var(--uk-color-ink); }
& .fl-thumbs a:focus-visible { outline: 3px solid var(--uk-color-ink); outline-offset: 2px; }
& .fl-thumbs img { width: 100%; height: 100%; object-fit: cover; background: none; mix-blend-mode: multiply; }
& [data-site-zoom] { cursor: zoom-in; }
& [data-site-zoom] > img { transform-origin: var(--uk-zoom-x, 50%) var(--uk-zoom-y, 50%); }
& [data-site-zoom][data-zoomed] { cursor: zoom-out; }
& [data-site-zoom][data-zoomed] > img { transform: scale(2); }
@media (hover: hover) { & [data-site-zoom="hover"]:hover > img { transform: scale(2); } }
@media (prefers-reduced-motion: no-preference) { & [data-site-zoom] > img { transition: transform .2s ease; } }
& .fl-buy { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 16px 12px; align-items: end; padding: 20px; }
& .fl-buy > * { grid-column: 1 / -1; min-width: 0; }
& .fl-buy > :empty { display: none; }
& .fl-buy > [data-block-type="product_quantity"]:not(:empty) { grid-column: 1; }
& .fl-buy > [data-block-type="product_quantity"]:not(:empty) + [data-block-type="add_to_cart"] { grid-column: 2; }
& .fl-buy .uk-button { width: 100%; min-height: 52px; padding-inline: 14px; font-size: 18px; font-weight: 700; }
& .fl-buy .uk-button[disabled] { border-color: var(--uk-color-line); background: var(--uk-color-tile); color: var(--uk-color-text-muted); opacity: 1; }
& .fl-buy .uk-quantity .uk-input { min-height: 52px; max-width: 76px; font-size: 18px; }
& .fl-buy .uk-product-price { font: 800 40px/1 var(--uk-font-heading); font-variant-numeric: tabular-nums; }
& .fl-buy .uk-price { font-weight: 800; }
& .fl-buy .uk-price-now { color: inherit !important; }
& .fl-buy .uk-price-was { font-size: 24px; font-weight: 500; }
& .fl-buy .uk-choice > span { min-height: 44px; padding: 8px 14px; font-size: 16px; font-weight: 600; }
& .fl-buy .uk-stock-line { font-size: 16px; font-weight: 600; }
& .fl-by { padding: 18px 20px 6px; border-top: 1px solid var(--uk-color-line-strong); background: var(--uk-color-muted-bg); }
& .fl-by dl { display: grid; margin: 14px 0 0; font-size: 15px; line-height: 1.35; }
& .fl-by dl > div { display: grid; grid-template-columns: 96px minmax(0, 1fr); gap: 10px; padding: 9px 0; border-top: 1px solid var(--uk-color-line-strong); }
& .fl-by dt { color: var(--uk-color-text-muted); }
& .fl-by dd { margin: 0; font-weight: 600; overflow-wrap: anywhere; }
& .fl-by details { border-top: 1px solid var(--uk-color-line-strong); }
& .fl-by summary { display: flex; align-items: center; justify-content: space-between; min-height: 46px; font-weight: 600; list-style: none; cursor: pointer; }
& .fl-by summary::-webkit-details-marker { display: none; }
& .fl-by [open] > summary .uk-icon { rotate: 180deg; }
@media (min-width: 1181px) and (min-height: 760px) { & .fl-box { position: sticky; top: calc(var(--uk-header-sticky, 0px) + 20px); } }
@media (max-width: 1180px) { & .fl-lay { grid-template: "trail trail" auto "pics head" auto "pics box" auto "more box" 1fr / minmax(0, 1fr) minmax(0, 1fr); gap: 0 32px; } & .fl-more { padding-top: 28px; } }
@media (max-width: 760px) {
  & .fl-lay { grid-template: "trail" auto "pics" auto "head" auto "box" auto "more" auto / minmax(0, 1fr); }
  & .fl-big { margin: 0 calc(-1 * var(--uk-gutter)); }
  & .fl-bare { aspect-ratio: 5 / 2; }
  & .fl-head { margin: 18px 0; }
  & .fl-thumbs { flex-wrap: nowrap; overflow-x: auto; padding: 3px; margin-inline: -3px; scrollbar-width: none; }
  & .fl-thumbs a { width: 60px; height: 60px; } & .fl-thumbs li { flex: none; }
  & .fl-buy, & .fl-by { padding-inline: 16px; }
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

type Shop = {
  name: string; slug?: string; ships_from?: string | null; handling_days?: number | null; since?: string | null; away?: { until?: string | null; message?: string | null } | null;
  category_id?: string | null; returns_policy?: string | null; shipped?: number | null; on_time?: number | null;
};
type Props = { t: Translate; site?: SiteInfo; blocks?: ReactElement[]; product?: ProductData | null; seller?: { status: string; value: unknown } | null; fit?: string; zoom?: string; ask?: string };

const TRAIL = ['product_breadcrumbs'];
const HEAD = ['product_title', 'product_rating'];
const BUY = ['product_price', 'variant_picker', 'purchase_options', 'product_quantity', 'add_to_cart', 'product_stock', 'product_addons'];
const typeOf = (el: ReactElement) => String((el?.props as Record<string, unknown> | null)?.['data-block-type'] ?? '');

function dateOf(iso: string | null | undefined, locale: string | undefined, o: Intl.DateTimeFormatOptions) {
  const at = new Date(iso ?? '');
  if (Number.isNaN(at.getTime())) return '';
  try {
    return new Intl.DateTimeFormat(locale || 'en-US', { ...o, timeZone: 'UTC' }).format(at);
  } catch {
    return '';
  }
}

function Ask({ t, site, item, shop }: { t: Translate; site?: SiteInfo; item: ProductData; shop: Shop }) {
  const flash = site?.app_flash?.app === 'seller_desk' && site.app_flash.action === 'message_seller' ? site.app_flash : null;
  const sent = !!flash && !flash.errors;
  const back = `${item.url}#ask`;
  const signIn = { url: `/account/login?return=${encodeURIComponent(back)}` };
  return (
    <details id="ask" open={!!flash || undefined} style={{ scrollMarginTop: 'calc(var(--uk-header-sticky, 0px) + 24px)' }}>
      <summary>{t('market.ask')}<Icon name="chevron" size={18} /></summary>
      <div style={{ paddingBottom: 16 }}>
        {sent ? <p className="uk-notice" role="status" style={{ margin: 0 }}>{t('market.ask_sent', { seller: shop.name })}</p> : !site?.shopper?.signed_in ? (
          <p style={{ margin: 0, fontSize: 15 }}><a href={signIn.url}>{t('login.sign_in')}</a>{` ${t('market.ask_sign_in')}`}</p>
        ) : (
          <AppAction app="seller_desk" action="message_seller" returnTo={back} flash={flash}>
            {({ values, errors }) => (
              <div style={{ display: 'grid', gap: 10 }}>
                <input type="hidden" name="product_id" value={item.id} />
                <label className="uk-field">
                  <span className="uk-label" style={{ fontWeight: 400, fontSize: 15 }}>{t('market.ask_label', { seller: shop.name })}</span>
                  <textarea className="uk-input" name="message" rows={4} maxLength={2000} required defaultValue={values.message} aria-invalid={errors.message ? true : undefined} />
                </label>
                {errors.message ? <p role="alert" style={{ margin: 0, fontSize: 15, color: 'var(--uk-color-sale)' }}>{errors.message}</p> : null}
                <button type="submit" className="uk-button uk-button--secondary">{t('market.ask_send')}</button>
              </div>
            )}
          </AppAction>
        )}
      </div>
    </details>
  );
}

export default function MarketProduct({ t, site, blocks = [], product, seller, fit, zoom, ask }: Props) {
  const item = product && typeof product === 'object' ? product : null;
  if (!item) return <>{blocks}</>;
  const own = site?.page.kind === 'product' && item.url === site.page.path;
  const data = seller?.status === 'ok' ? seller.value as { seller?: Shop | null } | null : null;
  // the app's answer; without it, the name the listing carries; without that, the store sells it itself
  const named = item.attributes.find((a) => a.id === 'sold_by')?.values[0]?.trim();
  const shop: Shop = data?.seller?.name ? data.seller : { name: named || site?.store.name || '' };
  const theirs = !!(data?.seller?.name || named);
  // the app says nothing of a shop that is suspended or closed: neither does the page
  const closed = !!named && seller?.status === 'ok' && !data?.seller;
  const shopTo = { url: shop.slug ? `/categories/${shop.slug}` : '' };
  const refund = theirs ? undefined : site?.store.policies?.find((p) => p.id === 'refund');
  const days = shop.handling_days;
  // an away shop's listings come off sale; until they have, nothing here offers to sell one
  const back = dateOf(shop.away?.until, site?.locale, { month: 'long', day: 'numeric' });
  const facts: [string, ReactNode][] = [
    [t('market.ships_from_label'), shop.ships_from],
    [t('market.handling'), typeof days === 'number' ? (days > 0 ? t('market.within_days', { count: days }) : t('market.same_day')) : ''],
    [t('market.on_time'), typeof shop.on_time === 'number' ? t('market.on_time_of', { percent: shop.on_time, count: shop.shipped ?? 0 }) : ''],
    [t('market.since'), theirs ? dateOf(shop.since, site?.locale, { month: 'long', year: 'numeric' }) : ''],
    [t('market.returns'), shop.returns_policy ? <span style={{ fontWeight: 400, whiteSpace: 'pre-line' }}>{shop.returns_policy}</span> : refund ? <a href={refund.url}>{refund.title}</a> : ''],
  ];
  const main = item.selected?.image ?? item.image;
  const photos = Array.isArray(item.images) ? item.images : [];
  const of = (types: string[]) => blocks.filter((b) => types.includes(typeOf(b)));
  // folding rows one after another share one ruled list
  const more: ReactNode[] = [];
  let rows: ReactElement[] = [];
  const close = () => { if (rows.length) more.push(<div key={`rows-${more.length}`} className="uk-product-rows">{rows}</div>); rows = []; };
  for (const b of blocks) {
    if ([...TRAIL, ...HEAD, ...BUY].includes(typeOf(b))) continue;
    if (typeOf(b) === 'collapsible_row') rows.push(b);
    else { close(); more.push(b); }
  }
  close();
  return (
    <section style={{ padding: '16px 0 var(--uk-section-md)' }}>
      <Container>
        <div className="fl-lay">
          <div className={fit === 'contain' ? 'fl-pics fl-whole' : 'fl-pics'}>
            <div className={main ? 'fl-big' : 'fl-big fl-bare'} data-site-zoom={main && zoom !== 'off' ? (zoom === 'on hover' ? 'hover' : 'click') : undefined}>
              {main ? <Image image={main} sizes="(max-width: 760px) 100vw, (max-width: 1180px) 50vw, 540px" priority variantImage /> : <><Flag name={shop.name || 'store'} size={24} fill /><span>{t('market.no_photo')}</span></>}
            </div>
            {photos.length > 1 ? (
              <ul className="fl-thumbs">
                {photos.map((ph, i) => (
                  <li key={i}>
                    <a href={ph.url} data-site-photo="" aria-current={ph.url === main?.url ? 'true' : undefined}>
                      <Image image={ph} alt={ph.alt && ph.alt !== item.name ? ph.alt : t('product.photo', { number: i + 1 }) || `${item.name} ${i + 1}`} sizes="72px" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <ProductInfo
            product={item} primary={own} locale={site?.locale} style={{ display: 'contents' }}
            pricesHidden={pricesHiddenFor(site, t('product.sign_in_prices'), { label: t('product.prices_pending'), href: site?.theme_settings?.apply_page })}
            blocks={[
              <div key="trail" className="fl-trail">{of(TRAIL)}</div>,
              <div key="head" className="fl-head">{of(HEAD)}</div>,
              <div key="box" className="fl-box">
                <div className="fl-buy">
                  {of(shop.away ? ['product_price'] : BUY)}
                  {shop.away ? <p className="uk-notice" style={{ margin: 0 }}>{back ? t('market.away_until', { seller: shop.name, date: back }) : t('market.away', { seller: shop.name })}{shop.away.message ? ` ${shop.away.message}` : ''}</p> : null}
                </div>
                {shop.name && !closed ? (
                  <div className="fl-by">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <Flag name={shop.name} size={52} />
                      <p style={{ margin: 0, minWidth: 0, fontSize: 15, lineHeight: 1.3 }}>
                        {t('market.sold_by')}
                        <span style={{ display: 'block', fontFamily: 'var(--uk-font-heading)', fontSize: 24, fontWeight: 700, lineHeight: 1.1, overflowWrap: 'anywhere' }}>
                          {shopTo.url ? <a href={shopTo.url} style={{ textDecorationThickness: 1, textUnderlineOffset: 4 }}>{shop.name}</a> : shop.name}
                        </span>
                      </p>
                    </div>
                    <dl>{facts.map(([name, value]) => (value ? <div key={name}><dt>{name}</dt><dd>{value}</dd></div> : null))}</dl>
                    {theirs && data?.seller && ask !== 'hide' && site?.store.accounts !== 'disabled' ? <Ask t={t} site={site} item={item} shop={shop} /> : null}
                  </div>
                ) : null}
              </div>,
              <div key="more" className="fl-more">{more}</div>,
            ]}
          />
        </div>
      </Container>
    </section>
  );
}
