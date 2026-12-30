import type { ReactElement, ReactNode } from 'react';
import type { ProductData, SiteInfo, Translate } from 'ui-kit';
import { AppAction, Image, pricesHiddenFor, ProductInfo } from 'ui-kit';

// A product: its photos, large, two across and edge to edge, and beside them everything needed to decide, in view while
// the photos scroll: the shop, the name, the price, the versions, the button, the description, then who sells and sends
// it (Seller Desk's "sold_by" data): where from, how soon, how often on time (only once the shop has shipped enough for
// the app to say so), its returns, and a question to it. A product the store sells itself names the store and has the
// store's policies. One photo alone shows whole. On a phone the photos swipe above the rest.
// Blocks keep the merchant's order; the shop's own lines come after the button and the description.
export const schema = {
  label: 'Listing',
  fields: [
    { id: 'product', type: 'product', label: 'Product', default: 'current' },
    { id: 'seller', type: 'app_data', label: 'Seller', app: 'seller_desk', source: 'sold_by' },
    { id: 'fit', type: 'select', label: 'Photo fit', help: 'Cover crops every photo to one shape. Contain shows all of it.', options: ['cover', 'contain'], default: 'cover' },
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
      { type: 'add_to_cart' }, { type: 'product_stock' }, { type: 'product_description' }, { type: 'bundle_items' }, { type: 'listing_facts' },
    ],
    required: ['add_to_cart'],
  },
} as const;

export const styles = `
& .fl-lay { display: grid; grid-template-columns: minmax(0, 3fr) minmax(300px, 1.12fr); gap: 32px; align-items: start; padding-inline-end: var(--uk-gutter); }
& .fl-pics { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2px; margin: 0; padding: 0; list-style: none; }
& .fl-pics > li { position: relative; aspect-ratio: 20 / 27; background: var(--uk-color-tile); overflow: hidden; }
& .fl-pics > li:nth-child(n+3):last-child:nth-child(odd) { grid-column: 1 / -1; aspect-ratio: 16 / 10; }
& .fl-pics > li:only-child { grid-column: 1 / -1; aspect-ratio: auto; height: min(calc(100vh - 72px), 75vw); min-height: 460px; }
& .fl-pics img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; background: none; }
& .fl-whole img, & .fl-pics > li:only-child img { object-fit: contain; }
& .fl-pics > .fl-bare { display: grid; place-items: center; height: 44vw !important; color: var(--uk-color-text-muted); }
& [data-site-zoom] { cursor: zoom-in; }
& [data-site-zoom] > img { transform-origin: var(--uk-zoom-x, 50%) var(--uk-zoom-y, 50%); }
& [data-site-zoom][data-zoomed] { cursor: zoom-out; }
& [data-site-zoom][data-zoomed] > img { transform: scale(2); }
@media (hover: hover) { & [data-site-zoom="hover"]:hover > img { transform: scale(2); } }
@media (prefers-reduced-motion: no-preference) { & [data-site-zoom] > img { transition: transform .2s ease; } }
& .fl-buy { display: grid; gap: 24px; padding: 26px 0 0; }
& .fl-buy > *, & .fl-act > * { min-width: 0; }
& .fl-buy > :empty, & .fl-act > :empty, & .fl-act:not(:has(> :not(:empty))) { display: none; }
& .fl-shop { margin: 0 0 -20px; font-weight: 500; overflow-wrap: anywhere; }
& .fl-buy a { color: inherit; }
& .fl-shop a, & .fl-links a { text-decoration: none; }
& .fl-shop a:hover { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; }
& [data-block-type="product_description"] { --uk-color-text-muted: var(--uk-color-ink); }
& .fl-act { display: grid; gap: 24px; }
& .fl-buy .uk-heading { margin: 0; font-size: 30px; overflow-wrap: anywhere; }
& [data-block-type="product_price"] { margin-top: -16px; }
& .fl-buy .uk-product-price, & .fl-buy .uk-price { font-size: 15px; font-weight: 400; font-variant-numeric: tabular-nums; }
& .fl-buy .uk-button { width: 100%; min-height: 52px; font-size: 15px; font-weight: 500; }
& .fl-buy .uk-button[disabled] { border-color: var(--uk-color-line); background: var(--uk-color-tile); color: var(--uk-color-text-muted); opacity: 1; }
& .uk-option > legend, & .fl-buy .uk-label { font-size: 15px; font-weight: 400; }
& .uk-choices { gap: 0; padding: 0 0 1px 1px; }
& .uk-choice { flex: 0 0 20%; min-width: max-content; margin: 0 0 -1px; }
& .uk-choice > span { flex: 1; justify-content: center; min-height: 46px; margin-inline-start: -1px; padding: 0 12px; border-color: var(--uk-color-line-strong); font-size: 15px; font-weight: 400; }
& .uk-choice > input:checked + span { position: relative; z-index: 1; }
& .uk-choice--unavailable > span { border-style: solid; }
& .uk-stock-line { margin: -12px 0 0; }
& .fl-rows { border-top: 1px solid var(--uk-color-line); }
& .fl-rows > * { padding: 14px 0; border-bottom: 1px solid var(--uk-color-line); }
& .fl-rows b { display: block; font-weight: 500; }
& .fl-rows p { margin: 0; white-space: pre-line; overflow-wrap: anywhere; }
& .fl-rows details { padding: 0; }
& .fl-rows summary { padding: 14px 0; list-style: none; cursor: pointer; }
& .fl-rows summary::-webkit-details-marker { display: none; }
& .fl-rows summary span { border-bottom: 1px solid; padding-bottom: 2px; }
@media (min-width: 1001px) and (min-height: 700px) { & .fl-side:not(:has(details[open])) { position: sticky; top: var(--uk-header-sticky, 0px); } }
@media (max-width: 1000px) and (min-width: 701px) { & .fl-pics { grid-template-columns: minmax(0, 1fr); } & .fl-lay { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 700px) {
  & .fl-lay { display: block; padding: 0; }
  & .fl-pics { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }
  & .fl-pics > li, & .fl-pics > li:nth-child(n) { flex: 0 0 calc(100% - 28px); height: auto; min-height: 0; aspect-ratio: 4 / 5; scroll-snap-align: start; }
  & .fl-pics > li:only-child { flex-basis: 100%; }
  & .fl-pics > .fl-bare { height: 60vw !important; aspect-ratio: auto; }
  & .fl-buy { padding: 20px var(--uk-gutter) 0; }
  & .fl-buy .uk-heading { font-size: 26px; }
}
@media (max-width: 1000px) { & .fl-pics > li:only-child { height: auto; min-height: 0; aspect-ratio: auto; } & .fl-pics > li:only-child img { position: static; height: auto; max-height: 150vw; } }
`;

type Shop = {
  name: string; slug?: string; ships_from?: string | null; handling_days?: number | null; since?: string | null; away?: { until?: string | null; message?: string | null } | null;
  category_id?: string | null; returns_policy?: string | null; shipped?: number | null; on_time?: number | null;
};
type Props = { t: Translate; site?: SiteInfo; blocks?: ReactElement[]; product?: ProductData | null; seller?: { status: string; value: unknown } | null; fit?: string; zoom?: string; ask?: string };

const BUY = ['variant_picker', 'purchase_options', 'product_quantity', 'add_to_cart', 'product_stock', 'product_addons'];
const FIRST = ['product_breadcrumbs', 'product_title', 'product_rating', 'product_price', 'product_description', ...BUY];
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
      <summary><span>{t('market.ask')}</span></summary>
      <div style={{ paddingBottom: 16 }}>
        {sent ? <p className="uk-notice" role="status" style={{ margin: 0 }}>{t('market.ask_sent', { seller: shop.name })}</p> : !site?.shopper?.signed_in ? (
          <p><a href={signIn.url}>{t('login.sign_in')}</a>{` ${t('market.ask_sign_in')}`}</p>
        ) : (
          <AppAction app="seller_desk" action="message_seller" returnTo={back} flash={flash}>
            {({ values, errors }) => (
              <div style={{ display: 'grid', gap: 10 }}>
                <input type="hidden" name="product_id" value={item.id} />
                <label className="uk-field">
                  <span className="uk-label" style={{ fontWeight: 400 }}>{t('market.ask_label', { seller: shop.name })}</span>
                  <textarea className="uk-input" name="message" rows={4} maxLength={2000} required defaultValue={values.message} aria-invalid={errors.message ? true : undefined} />
                </label>
                {errors.message ? <p role="alert" style={{ color: 'var(--uk-color-sale)' }}>{errors.message}</p> : null}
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
  const from = shop.ships_from ?? '';
  const leaves = typeof days !== 'number' ? (from ? t('market.ships_from', { place: from }) : '')
    : from ? (days > 0 ? t('market.leaves_place', { place: from, count: days }) : t('market.leaves_place_today', { place: from })) : (days > 0 ? t('market.leaves', { count: days }) : t('market.leaves_today'));
  const since = theirs ? dateOf(shop.since, site?.locale, { month: 'long', year: 'numeric' }) : '';
  const sent = [leaves, typeof shop.on_time === 'number' ? t('market.on_time_of', { percent: shop.on_time, count: shop.shipped ?? 0 }) : '', since ? t('market.open_since', { date: since }) : ''].filter(Boolean);
  const main = item.selected?.image ?? item.image;
  const photos = [main, ...(Array.isArray(item.images) ? item.images : []).filter((ph) => ph.url !== main?.url)].flatMap((ph) => (ph ? [ph] : []));
  const zooms = zoom === 'off' ? undefined : zoom === 'on hover' ? 'hover' : 'click';
  // folding rows one after another share one ruled list
  const more: ReactNode[] = [];
  let rows: ReactElement[] = [];
  const close = () => { if (rows.length) more.push(<div key={`rows-${more.length}`} className="uk-product-rows">{rows}</div>); rows = []; };
  for (const b of blocks) {
    if (FIRST.includes(typeOf(b))) continue;
    if (typeOf(b) === 'collapsible_row') rows.push(b);
    else { close(); more.push(b); }
  }
  close();
  const facts = more.filter((b) => typeOf(b as ReactElement) === 'listing_facts');
  const known = shop.name && !closed;
  return (
    <section style={{ padding: 0 }}>
      <div className="fl-lay">
        <ul className={fit === 'contain' ? 'fl-pics fl-whole' : 'fl-pics'} aria-label={item.name}>
          {photos.length ? photos.map((ph, i) => (
            <li key={ph.url} data-site-zoom={zooms}>
              <Image image={ph} alt={i === 0 ? undefined : ph.alt && ph.alt !== item.name ? ph.alt : t('product.photo', { number: i + 1 }) || `${item.name} ${i + 1}`} sizes={photos.length === 1 || (i > 1 && i % 2 === 0 && i === photos.length - 1) ? '(max-width: 700px) 100vw, 73vw' : '(max-width: 700px) 92vw, 37vw'} priority={i === 0} eager={i === 1} variantImage={i === 0} />
            </li>
          )) : <li className="fl-bare">{t('market.no_photo')}</li>}
        </ul>
        <div className="fl-side">
          <ProductInfo
            product={item} primary={own} locale={site?.locale} style={{ display: 'contents' }}
            pricesHidden={pricesHiddenFor(site, t('product.sign_in_prices'), { label: t('product.prices_pending'), href: site?.theme_settings?.apply_page })}
            blocks={[
              <div key="buy" className="fl-buy">
                {known ? <p className="fl-shop">{shopTo.url ? <a href={shopTo.url}>{shop.name}</a> : shop.name}</p> : null}
                {blocks.filter((b) => FIRST.includes(typeOf(b)) && !(shop.away && BUY.includes(typeOf(b))))}
                {shop.away ? <p className="uk-notice" style={{ margin: 0 }}>{back ? t('market.away_until', { seller: shop.name, date: back }) : t('market.away', { seller: shop.name })}{shop.away.message ? ` ${shop.away.message}` : ''}</p> : null}
                <div className="fl-rows">
                  {known ? <div><b>{t('market.sold_by', { seller: shop.name })}</b>{sent.map((x) => <span key={x} style={{ display: 'block' }}>{x}</span>)}</div> : null}
                  {known && shop.returns_policy ? <div><b>{t('market.returns_to', { seller: shop.name })}</b><p>{shop.returns_policy}</p></div> : known && refund ? <div><b>{t('market.returns')}</b><a href={refund.url}>{refund.title}</a></div> : null}
                  {facts}
                  {known && theirs && data?.seller && ask !== 'hide' && site?.store.accounts !== 'disabled' ? <Ask t={t} site={site} item={item} shop={shop} /> : null}
                </div>
                {more.filter((b) => !facts.includes(b))}
              </div>,
            ]}
          />
        </div>
      </div>
    </section>
  );
}
