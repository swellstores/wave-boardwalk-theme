import { useId } from 'react';
import type { ReactElement } from 'react';
import type { CartData, CartItem, ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';
import {
  CartAmount, cartLineId, cartLineText, CartNote, CartQuantity, CartTotals, Container, CouponForm, Heading, Icon, Image, Notice, pricesHiddenFor, SellList, SubscribeSwitch,
} from 'ui-kit';

// The cart, sorted by who ships what: one group for each seller, under their flag, with where it ships from. Above
// them, in plain words, how many parcels to expect; shipping is one choice at checkout for all of them, and the note by
// the button says so. A line knows its seller from the product's "Sold by": from the line itself, else from the cart's
// products (a storefront whose cart lines don't carry it). What the store sells itself is under the store's own flag;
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
& .fl-flag { outline: 1px solid var(--uk-color-ink); }
& .fl-lay { display: grid; grid-template-columns: minmax(0, 1fr) 380px; gap: 28px 48px; align-items: start; }
& .fl-lay > * { min-width: 0; }
& .fl-parcels { margin: 0 0 18px; padding: 12px 16px; background: var(--uk-color-accent-soft); font-size: 16px; line-height: 1.4; }
& .fl-from { padding: 0; }
& .fl-from + .fl-from { margin-top: 28px; }
& .fl-from > header { display: flex; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 2px solid var(--uk-color-ink); }
& .fl-from > header > div { min-width: 0; }
& .fl-from h2 { margin: 0; font: 700 21px/1.15 var(--uk-font-heading); overflow-wrap: anywhere; }
& .fl-from h2 a { color: inherit; text-decoration: none; }
& .fl-from h2 a:hover { text-decoration: underline; text-underline-offset: 4px; }
& .fl-from header p { margin: 0; font-size: 15px; line-height: 1.35; color: var(--uk-color-text-muted); }
& .fl-from ul { margin: 0; padding: 0; list-style: none; }
& .fl-line { display: grid; grid-template-columns: 84px minmax(0, 1fr) auto; grid-template-rows: auto 1fr; gap: 10px 16px; align-items: start; padding: 16px 0; border-bottom: 1px solid var(--uk-color-line); }
& .fl-line > a, & .fl-line > span { grid-row: 1 / 3; display: grid; grid-template: 84px / 84px; place-items: center; width: 84px; height: 84px; background: var(--uk-color-tile); color: var(--uk-color-text-muted); }
& .fl-line img { width: 100%; height: 100%; object-fit: cover; background: none; mix-blend-mode: multiply; }
& .fl-line p { margin: 0; }
& .fl-line .fl-what { font-weight: 600; line-height: 1.3; }
& .fl-what a { color: inherit; text-decoration: none; }
& .fl-what a:hover { text-decoration: underline; text-underline-offset: 3px; }
& .fl-sub { margin-top: 3px !important; font-size: 15px; line-height: 1.35; color: var(--uk-color-text-muted); }
& .fl-sum { font: 800 22px/1.1 var(--uk-font-heading); font-variant-numeric: tabular-nums; white-space: nowrap; }
& .fl-set { grid-column: 2 / -1; align-self: end; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
& .fl-side { display: grid; gap: 16px; padding: 20px; border: 2px solid var(--uk-color-ink); }
& .fl-side .uk-button--primary { min-height: 54px; font-size: 18px; font-weight: 700; }
@media (min-width: 901px) { & .fl-side { position: sticky; top: calc(var(--uk-header-sticky, 0px) + 20px); } }
@media (max-width: 900px) { & .fl-lay { grid-template-columns: minmax(0, 1fr); } }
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
  const photo = image ? <Image image={image} alt="" sizes="84px" /> : <Icon name="box" size={24} />;
  return (
    <li id={cartLineId(anchor, item)} className="fl-line">
      {url ? <a href={url} tabIndex={-1} aria-hidden="true">{photo}</a> : <span>{photo}</span>}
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
  const raw = p.sellers?.status === 'ok' ? (p.sellers.value as { sellers?: unknown } | null)?.sellers : null;
  const shops = new Map((Array.isArray(raw) ? raw as Record<string, unknown>[] : []).flatMap((s) => (typeof s?.name === 'string' && typeof s.slug === 'string' ? [[s.name.trim(), { url: `/categories/${s.slug}`, from: typeof s.ships_from === 'string' ? s.ships_from : '' }] as const] : [])));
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
    <div>
      <Notice id={`${anchor}-notice`} notice={cart.notice} messages={messages} />
      {items.length ? (
        <>
          {posted > 1 || (posted > 0 && groups.has(null)) ? <p className="fl-parcels">{groups.has(null) ? t('market.each_ships') : t('market.parcels', { count: posted })}</p> : null}
          {[...groups].sort(([a], [b]) => Number(a === null) - Number(b === null)).map(([seller, list]) => {
            const shop = seller ? shops.get(seller) : undefined;
            const name = seller === null ? t('market.also_in_cart') : seller || store;
            return (
              <section key={seller ?? 'other'} className="fl-from">
                {seller === null && groups.size === 1 ? null : (
                  <header>
                    {seller === null ? null : <Flag name={name || 'store'} size={36} />}
                    <div>
                      <h2>{shop ? <a href={shop.url}>{name}</a> : name}</h2>
                      {shop?.from ? <p>{t('market.ships_from', { place: shop.from })}</p> : null}
                    </div>
                  </header>
                )}
                <ul>{list.map(({ item, product }) => <Line key={item.id} item={item} product={product} anchor={anchor} small={drawer} t={t} />)}</ul>
              </section>
            );
          })}
        </>
      ) : cart.empty && !cart.unavailable ? (
        <div style={{ display: 'grid', gap: 16, justifyItems: 'start', padding: drawer ? '28px 0' : '8px 0 24px' }}>
          <p style={{ margin: 0, fontSize: 19 }}>{t('cart.empty')}</p>
          <a className="uk-button uk-button--primary" href={p.continue_href || '/products'}>{t('cart.continue')}</a>
        </div>
      ) : null}
    </div>
  );
  if (drawer) return <section id={anchor}><Container>{lines}{blocks.length ? <div hidden>{blocks}</div> : null}</Container></section>;
  return (
    <section id={anchor} style={{ padding: '24px 0 var(--uk-section-md)' }}>
      <Container>
        <div style={{ marginBottom: 20 }}><Heading level={own ? 1 : 2} size="xl">{t('cart.title')}</Heading></div>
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
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.4, color: 'var(--uk-color-text-muted)' }}>{p.note || (groups.size > 1 ? t('market.one_payment') : t('market.at_checkout'))}</p>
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
