import type { CollectionData, ProductData, ProductList, SiteInfo, Translate } from 'ui-kit';
import { Image, sectionColours } from 'ui-kit';

// The top of the home page: tall photos of four shops, edge to edge, each a link to its shop, with its name and what it
// sells under it. The shops picked here come first, then the newest that have a photo: their own wide picture (Seller
// Desk's "sellers" data), else one of their products. A shop with neither isn't shown. On a phone they swipe.
export const schema = {
  label: 'Shop photos',
  fields: [
    { id: 'first', type: 'collection_list', label: 'Shops to show first', help: 'Pick shop pages. The newest shops with a photo fill the rest.', max: 5 },
    { id: 'count', type: 'select', label: 'Photos', options: ['4', '3', '5'], default: '4' },
    { id: 'sellers', type: 'app_data', label: 'Open shops', app: 'seller_desk', source: 'sellers' },
    { id: 'products', type: 'product_list', label: 'Products', help: 'A shop shows the second photo of its first product here, else its own.', max: 48, default: { from: 'all', sort: 'newest', limit: 48 } },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
& .fl-shops { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 2px; margin: 0; padding: 0; list-style: none; }
& .fl-shops a { display: block; color: inherit; text-decoration: none; }
& .fl-pic { position: relative; height: clamp(420px, 44.5vw, 860px); background: var(--uk-color-tile); overflow: hidden; }
& .fl-pic > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; background: none; }
& .fl-cap { display: block; padding: 14px 16px 0; }
& .fl-shops > li:first-child .fl-cap { padding-inline-start: var(--uk-gutter); }
& .fl-cap b { display: block; font-size: 17px; font-weight: 500; line-height: 1.4; overflow-wrap: anywhere; }
& .fl-cap span { display: block; color: var(--uk-color-text-muted); }
& .fl-shops a:hover b { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 4px; }
& .fl-shops a:focus-visible { outline: 2px solid var(--uk-color-ink); outline-offset: -2px; }
@media (prefers-reduced-motion: no-preference) and (hover: hover) { & .fl-pic > img { transition: scale 1.1s cubic-bezier(.2, .6, .2, 1); } & .fl-shops a:hover img { scale: 1.025; } }
@media (max-width: 900px) {
  & .fl-shops { display: flex; overflow-x: auto; scroll-snap-type: x proximity; scrollbar-width: none; }
  & .fl-shops::-webkit-scrollbar { display: none; }
  & .fl-shops > li { flex: 0 0 min(78vw, 420px); scroll-snap-align: start; }
  & .fl-pic { height: min(126vw, 600px); }
  & .fl-cap { padding-inline: var(--uk-gutter) 8px; }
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

const soldBy = (p: ProductData) => (Array.isArray(p.attributes) ? p.attributes : []).find((a) => a?.id === 'sold_by')?.values?.[0]?.trim() || '';

type Props = { t: Translate; site?: SiteInfo; first?: CollectionData[] | null; count?: string; sellers?: unknown; products?: ProductList | null; background_colour?: string; text_colour?: string };

export default function BoutiqueRow({ t, first, count, sellers, products, ...colours }: Props) {
  const n = Number(count) || 4;
  const open = openShops(sellers);
  const picked = (Array.isArray(first) ? first : []).flatMap((c) => open.find((s) => s.slug === c?.slug) ?? []);
  const items = Array.isArray(products?.items) ? products.items : [];
  // a shop's photo: a product's second one, which shows it worn or in use and is as tall as its place here; else the
  // shop's own wide one, cropped; else a product's first
  const known = [...new Set([...picked, ...open])]
    .map((s) => ({ ...s, of: items.find((p) => soldBy(p) === s.name && p.images?.[1])?.images[1] ?? (s.photo ? null : items.find((p) => soldBy(p) === s.name && p.image)?.image) ?? null }))
    .filter((s) => s.photo || s.of);
  // the editor's sample shops sell none of the store's products: there, the shops the products name, each photo a link
  // to its product
  const named = items.flatMap((p, i) => (soldBy(p) && p.image && items.findIndex((o) => soldBy(o) === soldBy(p)) === i ? [{ name: soldBy(p), slug: p.id, url: p.url, sells: '', photo: '', of: p.images?.[1] ?? p.image }] : []));
  const shops = (known.length > 1 ? known : named).slice(0, n);
  if (shops.length < 2) return null;
  const sizes = `(max-width: 900px) 78vw, ${Math.round(100 / shops.length)}vw`;
  return (
    <section style={{ padding: 0, ...sectionColours(colours) }}>
      <ul className="fl-shops" aria-label={t('market.sellers')} style={{ '--n': shops.length } as Record<string, number>}>
        {shops.map((s, i) => (
          <li key={s.slug}>
            <a href={s.url}>
              <div className="fl-pic">{!s.of && s.photo ? <Image src={s.photo} alt="" sizes={sizes} priority={i === 0} eager={i > 0 && i < 4} /> : <Image image={s.of} alt="" sizes={sizes} priority={i === 0} eager={i > 0 && i < 4} />}</div>
              <span className="fl-cap"><b>{s.name}</b>{s.sells ? <span>{s.sells}</span> : null}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
