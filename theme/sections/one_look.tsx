import type { ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';
import { Image, Price, sectionColours } from 'ui-kit';

// One photo and the products in it, each from the shop that sells it, with one button that puts them all in the bag.
// The button is a plain form with a line for each product. One that comes in sizes or colors asks for one on its line,
// among those for sale (only a product chosen on its own brings its sizes, never a list); one that is sold out, or sold only as a plan, is left out. The button says how many it adds.
export const schema = {
  label: 'One look',
  fields: [
    { id: 'heading', type: 'text', label: 'Heading', default: 'One look, several shops' },
    { id: 'text', type: 'textarea', label: 'Text' },
    { id: 'image', type: 'image', label: 'Photo', help: 'Empty: the first product\'s photo.' },
    { id: 'first', type: 'product', label: 'First product' },
    { id: 'second', type: 'product', label: 'Second product' },
    { id: 'third', type: 'product', label: 'Third product' },
    { id: 'fourth', type: 'product', label: 'Fourth product' },
    { id: 'fifth', type: 'product', label: 'Fifth product' },
    { id: 'products', type: 'product_list', label: 'Until you choose', help: 'Shown while no product is chosen above. A list has no sizes to choose, so products that come in sizes link to their own page.', max: 5, default: { from: 'all', sort: 'newest', limit: 4 } },
    { id: 'show_button', type: 'select', label: 'Add them all button', options: ['show', 'hide'], default: 'show' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
& .fl-look { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; align-items: end; padding-inline-end: var(--uk-gutter); }
& .fl-pic { position: relative; grid-column: 1 / 4; height: clamp(480px, 57vw, 1000px); background: var(--uk-color-tile); overflow: hidden; }
& .fl-pic > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; background: none; }
& .fl-look h2 { margin: 0 0 24px; font-size: var(--uk-heading-lg); }
& .fl-look p { margin: 0 0 24px; white-space: pre-line; }
& .fl-look ul { margin: 0 0 14px; padding: 0; list-style: none; }
& .fl-look li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0 14px; padding: 12px 0; border-top: 1px solid var(--uk-color-line); }
& .fl-look li b { grid-column: 1 / -1; font-weight: 500; }
& .fl-look li a { color: inherit; text-decoration: none; }
& .fl-look li a:hover { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; }
& .fl-look li small { grid-column: 1 / -1; font-size: inherit; color: var(--uk-color-text-muted); }
& .fl-pick { position: relative; justify-self: start; margin-top: 4px; }
& .fl-pick select { appearance: none; max-width: 100%; height: 32px; padding: 0; padding-inline-end: 22px; border: 0; border-bottom: 1px solid var(--uk-color-line-strong); border-radius: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
& .fl-pick svg { position: absolute; top: 13px; inset-inline-end: 3px; width: 11px; height: 7px; pointer-events: none; }
& .fl-look .uk-price { font-weight: 400; justify-content: flex-end; }
& .fl-look .uk-button { width: 100%; font-weight: 500; }
@media (max-width: 1000px) {
  & .fl-look { display: block; padding: 0; }
  & .fl-pic { height: min(134vw, 720px); }
  & .fl-side { padding: 26px var(--uk-gutter) 0; }
  & .fl-pick select { height: 44px; font-size: 16px; }
  & .fl-pick svg { top: 19px; }
}
`;

const soldBy = (p: ProductData) => (Array.isArray(p.attributes) ? p.attributes : []).find((a) => a?.id === 'sold_by')?.values?.[0]?.trim() || '';

type Photo = { url: string; alt?: string; width?: number; height?: number } | null;
type Props = { t: Translate; site?: SiteInfo; heading?: string; text?: string; image?: Photo; first?: ProductData | null; second?: ProductData | null; third?: ProductData | null; fourth?: ProductData | null; fifth?: ProductData | null; products?: ProductList | null; show_button?: string; background_colour?: string; text_colour?: string };

export default function OneLook({ t, site, heading, text, image, first, second, third, fourth, fifth, products, show_button, ...colours }: Props) {
  const chosen = [first, second, third, fourth, fifth].flatMap((p, i, all) => (p && all.findIndex((x) => x?.id === p.id) === i ? [p] : []));
  const items = chosen.length ? chosen : Array.isArray(products?.items) ? products.items : [];
  const hidden = !!site?.prices_hidden;
  const lines = items.map((p) => {
    const versions = p.available ? (p.variants ?? []).filter((v) => v.available) : [];
    // a subscription or a trial is the shopper's to choose on the product's own page
    const can = p.available && p.purchase?.standard !== false && !p.prices_hidden && (versions.length > 0 || (!p.variants?.length && !p.options?.length));
    return { p, versions, can };
  });
  const adds = lines.filter((l) => l.can);
  // the total, unless a size could change it
  const total = adds.some((l) => !l.p.price || l.versions.some((v) => v.price?.amount !== l.p.price?.amount)) ? null : adds.reduce((sum, l) => sum + l.p.price!.amount * (l.p.quantity?.min || 1), 0);
  const money = (sum: number) => {
    try {
      return new Intl.NumberFormat(site?.locale || 'en-US', { style: 'currency', currency: site?.currency || 'USD', minimumFractionDigits: Number.isInteger(sum) ? 0 : undefined }).format(sum);
    } catch {
      return '';
    }
  };
  const form = show_button !== 'hide' && adds.length > 1 && !hidden;
  // a piece that comes in sizes asks for one: the form won't send without it, with or without scripts
  const list = (
    <ul>
      {lines.map(({ p, versions, can }) => {
        const n = adds.findIndex((l) => l.p === p);
        const what = (p.options ?? []).map((o) => o.name).join(', ');
        return (
          <li key={p.id}>
            <b>{soldBy(p) || site?.store.name}</b>
            <a href={p.url}>{p.name}</a>
            {hidden ? null : <Price price={p.price} labels={{ was: t('product.was'), now: t('product.now') }} />}
            {!p.available ? <small>{t('product.sold_out')}</small> : null}
            {form && can && versions.length ? (
              <span className="fl-pick">
                <select name={`items[${n}][variant_id]`} required defaultValue="" aria-label={`${what}, ${p.name}`}>
                  <option value="">{what}</option>
                  {versions.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
                </select>
                <svg viewBox="0 0 12 7" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true" focusable="false"><path d="M1 1l5 5 5-5" /></svg>
              </span>
            ) : null}
            {form && can ? <input type="hidden" name={`items[${n}][product_id]`} value={p.id} /> : null}
            {form && can ? <input type="hidden" name={`items[${n}][quantity]`} value={p.quantity?.min || 1} /> : null}
          </li>
        );
      })}
    </ul>
  );
  const main = image?.url ? image : null;
  if (!items.length || !(main || items[0].image)) return null;
  return (
    <section style={{ padding: 'var(--uk-section-lg) 0 0', ...sectionColours(colours) }}>
      <div className="fl-look">
        <div className="fl-pic">{main ? <Image image={main as ProductData['image']} sizes="(max-width: 1000px) 100vw, 75vw" /> : <Image image={items[0].images?.[1] ?? items[0].image} alt="" sizes="(max-width: 1000px) 100vw, 75vw" />}</div>
        <div className="fl-side">
          {heading ? <h2 className="uk-heading">{heading}</h2> : null}
          {text ? <p>{text}</p> : null}
          {form ? (
            <form method="post" action="/cart/add" data-site-form="cart-add">
              {list}
              <button type="submit" className="uk-button uk-button--primary">{total === null ? t('market.add_all_plain', { count: adds.length }) : t('market.add_all', { count: adds.length, total: money(total) })}</button>
            </form>
          ) : list}
        </div>
      </div>
    </section>
  );
}
