import type { CollectionData, ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';
import { Image, Price, sectionColours } from 'ui-kit';

// What the search box suggests while a shopper types: the shops and departments whose name matches, then products, each
// with its shop, then every result. As wide as the search box.
export const schema = {
  label: 'Search suggestions',
  fields: [
    { id: 'products', type: 'product_list', label: 'Products', max: 8, default: { from: 'search', limit: 6 } },
    { id: 'categories', type: 'collection_list', label: 'Departments to match', max: 24, default: { from: 'top', limit: 24 } },
    { id: 'sellers', type: 'app_data', label: 'Open shops', app: 'seller_desk', source: 'sellers' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
& .fl-sug { box-sizing: border-box; width: 100%; max-height: calc(100vh - 110px); overflow-y: auto; padding: 0 0 28px; background: var(--uk-color-bg); box-shadow: 0 0 0 100vmax var(--uk-color-bg); clip-path: inset(0 -100vmax); color: var(--uk-color-ink); text-align: start; }
& .fl-sug > div { border-top: 1px solid var(--uk-color-line); padding: 10px 0; }
& .fl-sug > div:first-child { border-color: var(--uk-color-ink); }
& .fl-sug a { display: flex; align-items: center; gap: 16px; padding: 7px 0; color: inherit; text-decoration: none; }
& .fl-sug a > span { flex: 1; min-width: 0; }
& .fl-sug a > span > * { display: block; }
& .fl-sug a:hover .fl-n, & .fl-sug a[aria-selected="true"] .fl-n { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; }
& .fl-sug a[aria-selected="true"] { background: var(--uk-color-muted-bg); }
& .fl-sug i { flex: none; display: block; width: 54px; height: 72px; background: var(--uk-color-tile); overflow: hidden; }
& .fl-sug i img { width: 100%; height: 100%; object-fit: cover; background: none; }
& .fl-sug b { font-weight: 500; }
& .fl-sug mark { background: none; color: inherit; font-weight: 500; }
& .fl-sug small { flex: none; font-size: inherit; color: var(--uk-color-text-muted); }
& .fl-sug a > .uk-price { flex: none; }
& .fl-sug .uk-price { font-weight: 400; }
& .fl-sug .uk-price-was { display: none; }
& .fl-sug .uk-price-now { color: inherit; }
& .fl-sug p { margin: 0; overflow-wrap: anywhere; }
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

type Props = { t: Translate; site?: SiteInfo; products?: ProductList | null; categories?: CollectionData[] | null; sellers?: { status: string; value: unknown } | null; background_colour?: string; text_colour?: string };

const soldBy = (p: ProductData) => (Array.isArray(p.attributes) ? p.attributes : []).find((a) => a?.id === 'sold_by')?.values?.[0]?.trim() || '';

function marked(name: string, words: string) {
  const at = name.toLowerCase().indexOf(words);
  if (at < 0 || name.slice(at, at + words.length).toLowerCase() !== words) return name;
  return <>{name.slice(0, at)}<mark>{name.slice(at, at + words.length)}</mark>{name.slice(at + words.length)}</>;
}

export default function MarketSuggest({ t, site, products, categories, sellers, ...colours }: Props) {
  const list = products && typeof products === 'object' ? products : null;
  const query = typeof list?.query === 'string' ? list.query.trim() : '';
  if (!query) return null;
  const words = query.toLowerCase();
  const items: ProductData[] = Array.isArray(list?.items) ? list.items : [];
  const shops = openShops(sellers).filter((s) => s.name.toLowerCase().includes(words) || s.sells.toLowerCase().includes(words)).slice(0, 3);
  const areas = (Array.isArray(categories) ? categories : []).filter((c) => typeof c?.name === 'string' && c.name.toLowerCase().includes(words)).slice(0, 3);
  const to = { all: `/search?q=${encodeURIComponent(query)}` };
  return (
    <div className="fl-sug" style={{ ...sectionColours(colours) }}>
      {shops.length ? (
        <div role="group" aria-label={t('market.sellers')}>
          {shops.map((s) => <a key={s.url} href={s.url} data-site-suggest-option=""><span className="fl-n">{marked(s.name, words)}</span><small>{s.sells ? marked(s.sells, words) : t('market.shop')}</small></a>)}
        </div>
      ) : null}
      {areas.length ? (
        <div role="group" aria-label={t('market.departments')}>
          {areas.map((c) => <a key={c.url} href={c.url} data-site-suggest-option=""><span className="fl-n">{marked(c.name, words)}</span><small>{t('market.department')}</small></a>)}
        </div>
      ) : null}
      {items.length ? (
        <div role="group" aria-label={t('search.suggest_products')}>
          {items.map((p) => ({ p, seller: soldBy(p) || site?.store.name || '' })).map(({ p, seller }) => (
            <a key={p.id} href={p.url} data-site-suggest-option="">
              <i>{p.image ? <Image image={p.image} alt="" sizes="54px" /> : null}</i>
              <span>{seller ? <b>{seller}</b> : null}<span className="fl-n">{marked(p.name, words)}</span></span>
              {p.price && !site?.prices_hidden ? <Price price={p.price} compare={p.compare_at} labels={{ was: t('product.was'), now: t('product.now') }} /> : null}
            </a>
          ))}
          <a href={to.all} data-site-suggest-option=""><span className="fl-n">{t('search.view_all')}</span>{list && list.total > items.length ? <small>{list.total}</small> : null}</a>
        </div>
      ) : null}
      {!items.length && !shops.length && !areas.length ? (
        <div>
          <p>{t('search.suggest_empty', { query })}</p>
          <p style={{ color: 'var(--uk-color-text-muted)' }}>{t('search.suggest_hint')}</p>
        </div>
      ) : null}
    </div>
  );
}
