import { useId } from 'react';
import type { ReactElement } from 'react';
import type { CartData, CartItem, ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';
import {
  CartAmount, cartLineId, cartLineText, CartNote, CartQuantity, CartTotals, Container, CouponForm, Heading, Icon, Image, Notice, pricesHiddenFor, SellList, SubscribeSwitch,
} from 'ui-kit';

// The cart, sorted by who ships what: one group for each shop, under its name, with where it ships from. Under
// them, in plain words, how many parcels to expect; shipping is one choice at checkout for all of them, and the note by
// the button says so. A line knows its seller from the product's "Sold by": from the line itself, else from the cart's
// products (a storefront whose cart lines don't carry it). What the store sells itself is under the store's own name;
// a line nothing is known about is under neither, in a group of its own at the end.
// On the cart page the totals and the checkout button are beside the lines, in view; in the cart drawer the drawer's
// own foot has them (cart_summary), so this is the lines alone.
export const schema = {
  label: 'Cart by seller',
  fields: [
    { id: 'cart', type: 'cart', label: 'Cart', attributes: true, default: 'current' },
    { id: 'products', type: 'product_list', label: 'The cart\'s products', help: 'Who sells each line, and its plans.', max: 48, default: { from: 'cart_products', limit: 48 } },
    { id: 'sellers', type: 'app_data', label: 'Open shops', app: 'seller_desk', source: 'sellers' },
    { id: 'cross_sells', type: 'product_list', label: 'Add to your order', help: 'The cart\'s cross-sells.', max: 4, default: { from: 'cart_cross_sells', limit: 3 } },
    { id: 'continue_href', type: 'url', label: 'Continue shopping link', default: '/products' },
    { id: 'show_note', type: 'select', label: 'Order note box', options: ['hide', 'show'], default: 'hide' },
    { id: 'note', type: 'textarea', label: 'Note under the checkout button' },
  ],
  blocks: { types: ['upsell_product', 'app_block'], max: 6 },
} as const;

export const styles = `
& .fl-lay { display: grid; grid-template-columns: minmax(0, 1fr) minmax(320px, 26%); gap: 28px clamp(32px, 6vw, 96px); align-items: start; }
& .fl-lay > * { min-width: 0; }
& .fl-parcels { margin: 0; padding: 14px 0; border-top: 1px solid var(--uk-color-line); color: var(--uk-color-text-muted); }
& .fl-from { padding: 12px 0 24px; border-top: 1px solid var(--uk-color-ink); }
& .fl-from > header { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0 16px; margin-bottom: 14px; }
& .fl-from h2 { margin: 0; font: 500 15px/1.5 var(--uk-font-body); letter-spacing: 0; overflow-wrap: anywhere; }
& .fl-from a { color: inherit; text-decoration: none; }
& .fl-from h2 a:hover, & .fl-what a:hover { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; }
& .fl-from header p { margin: 0; color: var(--uk-color-text-muted); }
& .fl-from ul { display: grid; gap: 16px; margin: 0; padding: 0; list-style: none; }
& .fl-line { --w: 86px; display: grid; grid-template-columns: var(--w) minmax(0, 1fr) auto; grid-template-rows: auto 1fr; gap: 8px 16px; }
& .fl-own .fl-line { --w: 120px; }
& .fl-pic { grid-row: 1 / 3; display: grid; place-items: center; width: var(--w); aspect-ratio: 3 / 4; background: var(--uk-color-tile); color: var(--uk-color-text-muted); overflow: hidden; }
& .fl-line img { width: 100%; height: 100%; object-fit: cover; background: none; }
& .fl-line p { margin: 0; }
& .fl-sub { color: var(--uk-color-text-muted); }
& .fl-sum { font-variant-numeric: tabular-nums; white-space: nowrap; }
& .fl-set { grid-column: 2 / -1; align-self: end; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; }
& .fl-set .uk-chip { border-color: transparent !important; background: none !important; padding: 0 !important; min-width: 24px; }
& .fl-set .uk-chip:hover { border-color: var(--uk-color-line-strong) !important; }
& .fl-side { display: grid; gap: 16px; padding-top: 14px; border-top: 1px solid var(--uk-color-ink); }
& .fl-side .uk-button { font-weight: 500; }
@media (min-width: 901px) { & .fl-side { position: sticky; top: calc(var(--uk-header-sticky, 0px) + 20px); } }
@media (max-width: 900px) { & .fl-lay { grid-template-columns: minmax(0, 1fr); } & .fl-own .fl-line { --w: 86px; } }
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

type Props = {
  t: Translate; site?: SiteInfo; cart?: CartData | null; products?: ProductList | null; sellers?: { status: string; value: unknown } | null; cross_sells?: ProductList | null;
  continue_href?: string; show_note?: string; note?: string; blocks?: ReactElement[];
};
type Attributes = { id: string; values: string[] }[];

const sellerIn = (list: unknown) => (Array.isArray(list) ? list as Attributes : []).find((a) => a?.id === 'sold_by')?.values?.[0]?.trim() || '';

function Line({ item, product, anchor, small, t }: { item: CartItem; product?: ProductData; anchor: string; small: boolean; t: Translate }) {
  const labels = { subscription: t('cart.subscription'), decrease: t('cart.decrease'), increase: t('cart.increase'), quantity: t('common.quantity'), update: t('cart.update'), remove: t('common.remove') };
  const { details, plan } = cartLineText(item, labels);
  const { name, url, image } = item.product;
  const photo = image ? <Image image={image} alt="" sizes="120px" /> : <Icon name="box" size={24} />;
  return (
    <li id={cartLineId(anchor, item)} className="fl-line">
      {url ? <a className="fl-pic" href={url} tabIndex={-1} aria-hidden="true">{photo}</a> : <span className="fl-pic">{photo}</span>}
      <div>
        <p className="fl-what">{url ? <a href={url}>{name}</a> : name}</p>
        {details.length ? <p className="fl-sub">{details.join(' · ')}</p> : null}
        {plan ? <p className="fl-sub">{plan}</p> : null}
        {item.quantity > 1 ? <p className="fl-sub"><CartAmount item={item} of="price" />{` ${t('market.each')}`}</p> : null}
      </div>
      <p className="fl-sum"><CartAmount item={item} of="total" /></p>
      <div className="fl-set">
        <CartQuantity item={item} anchor={anchor} labels={labels} step={product?.quantity?.step} min={product?.quantity?.min} size={small ? 'sm' : undefined} />
        <SubscribeSwitch item={item} anchor={anchor} product={product} labels={{ switch: (percent: number | null) => (percent ? t('cart.switch_save', { percent }) : t('cart.switch')) }} />
      </div>
    </li>
  );
}

export default function MarketCart(p: Props) {
  const { t, site } = p;
  const anchor = useId();
  const cart = p.cart && typeof p.cart === 'object' ? p.cart : null;
  if (!cart) return null;
  const drawer = site?.page.drawer === true;
  const own = site?.page.kind === 'cart' && !drawer;
  const items = Array.isArray(cart.items) ? cart.items : [];
  const known = Array.isArray(p.products?.items) ? p.products.items : [];
  const shops = new Map(openShops(p.sellers).map((s) => [s.name, s]));
  const store = site?.store.name ?? '';
  const groups = new Map<string | null, { item: CartItem; product?: ProductData }[]>();
  for (const item of items) {
    const product = item.product.url ? known.find((x) => x.url === item.product.url) : undefined;
    const facts = (item.product as { attributes?: unknown }).attributes;
    const seller = sellerIn(facts) || sellerIn(product?.attributes) || (facts || product ? '' : null);
    groups.set(seller, [...(groups.get(seller) ?? []), { item, product }]);
  }
  // gift cards and downloads come by email: no parcel
  const posted = [...groups.values()].filter((lines) => lines.some(({ product }) => product?.type !== 'digital' && product?.type !== 'giftcard')).length;
  const messages = {
    invalid: t('errors.try_again'), unavailable: cart.unavailable ? t('cart.unavailable') : t('errors.try_again'), rate_limited: t('errors.rate_limited'), session_reset: t('errors.session_reset'), checkout_unavailable: t('cart.checkout_unavailable'),
    item_unavailable: t('cart.item_unavailable'), quantity_unavailable: t('cart.quantity_unavailable'), partial: t('cart.partial'),
  };
  const said = { coupon_invalid: t('cart.coupon_invalid'), coupon_applied: t('cart.coupon_applied'), coupon_removed: t('cart.coupon_removed'), note_saved: t('cart.note_saved') };
  const blocks = Array.isArray(p.blocks) ? p.blocks : [];
  const side = own && items.length > 0;
  const sideNotice = `${anchor}-side`;
  const lines = (
    <div className={drawer ? undefined : 'fl-own'}>
      <Notice id={`${anchor}-notice`} notice={cart.notice} messages={messages} />
      {items.length ? (
        <>
          {[...groups].sort(([a], [b]) => Number(a === null) - Number(b === null)).map(([seller, list]) => {
            const shop = seller ? shops.get(seller) : undefined;
            const name = seller === null ? t('market.also_in_cart') : seller || store;
            return (
              <section key={seller ?? 'other'} className="fl-from">
                {seller === null && groups.size === 1 ? null : (
                  <header>
                    <h2>{shop ? <a href={shop.url}>{name}</a> : name}</h2>
                    {shop?.from ? <p>{t('market.ships_from', { place: shop.from })}</p> : null}
                  </header>
                )}
                <ul>{list.map(({ item, product }) => <Line key={item.id} item={item} product={product} anchor={anchor} small={drawer} t={t} />)}</ul>
              </section>
            );
          })}
          {posted > 1 || (posted > 0 && groups.has(null)) ? <p className="fl-parcels">{groups.has(null) ? t('market.each_ships') : t('market.parcels', { count: posted })}</p> : null}
        </>
      ) : cart.empty && !cart.unavailable ? (
        <div style={{ display: 'grid', gap: 16, justifyItems: 'start', padding: drawer ? '28px 0' : '8px 0 24px' }}>
          <p style={{ margin: 0 }}>{t('cart.empty')}</p>
          <a className="uk-button uk-button--primary" href={p.continue_href || '/products'}>{t('cart.continue')}</a>
        </div>
      ) : null}
    </div>
  );
  if (drawer) return <section id={anchor}><Container>{lines}{blocks.length ? <div hidden>{blocks}</div> : null}</Container></section>;
  return (
    <section id={anchor} style={{ padding: '56px 0 0' }}>
      <Container>
        <div style={{ marginBottom: 28 }}><Heading level={own ? 1 : 2} size="xl">{t('cart.title')}</Heading></div>
        <div className={side ? 'fl-lay' : undefined}>
          {lines}
          {side ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 24 }}>
              <div className="fl-side">
                <CartTotals cart={cart} labels={{ subtotal: t('cart.subtotal'), discount: t('cart.discount'), shipping: t('cart.shipping'), tax: t('cart.tax'), total: t('cart.total') }} />
                <Notice id={sideNotice} notice={cart.notice} messages={said} />
                <CouponForm cart={cart} noticeId={sideNotice} labels={{ coupon: t('cart.coupon'), coupon_line: (code: string) => t('cart.coupon_line', { code }), remove: t('common.remove'), apply: t('common.apply') }} />
                {p.show_note === 'show' ? <CartNote cart={cart} noticeId={sideNotice} labels={{ note: t('cart.note'), save: t('cart.note_save'), hint: t('cart.note_hint') }} /> : null}
                <a className="uk-button uk-button--primary uk-button--full" href={cart.checkout_url}>{t('cart.checkout')}</a>
                <p style={{ margin: 0, color: 'var(--uk-color-text-muted)' }}>{p.note || (groups.size > 1 ? t('market.one_payment') : t('market.at_checkout'))}</p>
              </div>
              {blocks}
              {p.cross_sells?.items?.length ? (
                <div style={{ display: 'grid', gap: 12 }}>
                  <Heading level={2} size="sm">{t('cart.add_to_order')}</Heading>
                  <SellList
                    list={p.cross_sells} pricesHidden={pricesHiddenFor(site, t('product.sign_in_prices'), { label: t('product.prices_pending'), href: site?.theme_settings?.apply_page })}
                    labels={{ add: t('product.quick_add'), choose: t('product.choose'), was: t('product.was'), now: t('product.now'), sold_out: t('product.sold_out') }}
                  />
                </div>
              ) : null}
            </div>
          ) : blocks.length ? <div hidden>{blocks}</div> : null}
        </div>
      </Container>
    </section>
  );
}
