import type { CollectionData, SiteInfo, Translate } from 'ui-kit';
import { Breadcrumbs, Container, Heading, Image, safeUrl, sectionColours } from 'ui-kit';

// Every open shop by name, in large type on ruled lines: what it sells, where it is and how much it has, beside a photo
// from one of them. Seller Desk's "sellers" data: no shop is listed by hand. On its own page it is the whole list, with
// letters to jump by past two dozen; anywhere else, the first shops and a link to the rest. Before the first shop opens
// it says so, and asks for sellers.
export const schema = {
  label: 'Shops by name',
  fields: [
    { id: 'collection', type: 'collection', label: 'Sellers page', default: 'current' },
    { id: 'heading', type: 'text', label: 'Heading', help: 'Empty: the page\'s own name.' },
    { id: 'text', type: 'textarea', label: 'Text' },
    { id: 'image', type: 'image', label: 'Photo', help: 'Empty: the first shop\'s photo.' },
    { id: 'sellers', type: 'app_data', label: 'Open shops', app: 'seller_desk', source: 'sellers' },
    { id: 'order', type: 'select', label: 'Order', options: ['by name', 'newest first'], default: 'by name' },
    { id: 'count', type: 'select', label: 'Shops on other pages', help: 'The sellers page always lists them all.', options: ['12', '8', '16', '24'], default: '12' },
    { id: 'all_label', type: 'text', label: 'Link to every shop', default: 'See every shop' },
    { id: 'all_href', type: 'url', label: 'Every shop\'s address', default: '/categories/sellers' },
    { id: 'sell_label', type: 'text', label: 'Selling link', default: 'Open a shop here' },
    { id: 'sell_href', type: 'url', label: 'Selling link address', default: '/pages/sell' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
& .fl-intro { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 12px 40px; margin-bottom: 24px; }
& .fl-intro .uk-heading { margin: 0; }
& .fl-intro p { margin: 14px 0 0; max-width: 46ch; white-space: pre-line; }
& .fl-own { padding: 24px 0 20px; }
& .fl-own .uk-heading { margin-top: 28px; font-weight: 300; letter-spacing: -.035em; }
& .fl-link { padding-bottom: 2px; border-bottom: 1px solid; text-decoration: none; }
& .fl-link:hover { border-color: transparent; }
& .fl-letters { display: flex; flex-wrap: wrap; gap: 0 18px; margin: 0 0 18px; padding: 0; list-style: none; }
& .fl-letters a { display: grid; place-items: center; min-width: 24px; height: 36px; text-decoration: none; }
& .fl-letters a:hover { text-decoration: underline; text-underline-offset: 4px; }
& .fl-lay { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 3fr); gap: 16px; }
& .fl-lay > :only-child { grid-column: 1 / -1; }
& .fl-pic { position: relative; min-height: 320px; background: var(--uk-color-tile); overflow: hidden; }
& .fl-pic > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; background: none; }
& .fl-shops { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--uk-color-ink); }
& .fl-shops > li { border-bottom: 1px solid var(--uk-color-line); scroll-margin-top: calc(var(--uk-header-sticky, 0px) + 16px); }
& .fl-shops a { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr) minmax(0, .9fr) 60px; align-items: baseline; gap: 16px; padding: 9px 0 10px; color: inherit; text-decoration: none; }
& .fl-shops b { justify-self: start; font-size: 29px; font-weight: 400; line-height: 1.2; letter-spacing: -.022em; overflow-wrap: anywhere; }
& .fl-shops a:hover b { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 5px; }
& .fl-shops a:focus-visible { outline: 2px solid var(--uk-color-ink); outline-offset: 2px; }
& .fl-from, & .fl-count { color: var(--uk-color-text-muted); }
& .fl-count { text-align: end; font-variant-numeric: tabular-nums; }
@media (max-width: 1000px) { & .fl-lay { grid-template-columns: minmax(0, 1fr); } & .fl-lay > .fl-pic { display: none; } }
@media (max-width: 700px) {
  & .fl-shops a { grid-template-columns: minmax(0, 1fr) auto; gap: 0 16px; padding: 8px 0 11px; }
  & .fl-shops b { font-size: 25px; }
  & .fl-sells, & .fl-from { grid-column: 1; color: var(--uk-color-text-muted); }
  & .fl-sells + .fl-from { display: none; }
  & .fl-count { grid-area: 1 / 2; }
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

type Photo = { url: string; alt?: string; width?: number; height?: number } | string | null;
type Props = {
  t: Translate; site?: SiteInfo; collection?: CollectionData | null; heading?: string; text?: string; image?: Photo; sellers?: { status: string; value: unknown } | null; order?: string; count?: string;
  all_label?: string; all_href?: string; sell_label?: string; sell_href?: string; background_colour?: string; text_colour?: string;
};

const letterOf = (name: string) => name.normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').charAt(0).toUpperCase() || '#';

export default function SellersDirectory({ t, site, collection, heading, text, image, sellers, order, count, all_label, all_href, sell_label, sell_href, ...colours }: Props) {
  const page = collection && typeof collection === 'object' ? collection : null;
  const own = site?.page.kind === 'collection';
  const open = openShops(sellers);
  // the app sends as many shops as fit; count is all of them
  const all = Number((sellers?.value as { count?: unknown } | null)?.count) || open.length;
  const sorted = (order === 'newest first' ? open : [...open].sort((a, b) => a.name.localeCompare(b.name, site?.locale || 'en'))).map((s) => ({ ...s, letter: letterOf(s.name) }));
  const shops = own ? sorted : sorted.slice(0, Number(count) || 12);
  const letters = own && order !== 'newest first' && shops.length > 24 ? [...new Set(shops.map((s) => s.letter))] : [];
  const firsts = new Set(letters.map((l) => shops.find((s) => s.letter === l)?.slug));
  const to = { sell: safeUrl(sell_href), all: safeUrl(all_href), photo: safeUrl((typeof image === 'string' ? image : image?.url) || shops.find((s) => s.photo)?.photo) };
  const title = heading || (own ? page?.name : '') || t('market.sellers');
  if (!own && !shops.length) return null;
  const sell = sell_label && to.sell ? <a className="fl-link" href={to.sell}>{sell_label}</a> : null;
  return (
    <section style={{ padding: own ? '0 0 var(--uk-section-md)' : 'var(--uk-section-lg) 0 0', ...sectionColours(colours) }}>
      <Container>
        {own ? <div style={{ paddingTop: 24 }}><Breadcrumbs items={[t('navigation.home') ? { name: t('navigation.home'), url: '/' } : null, { name: title, url: page?.url }]} label={t('navigation.breadcrumb')} /></div> : null}
        <div className={own ? 'fl-intro fl-own' : 'fl-intro'}>
          <div>
            <Heading level={own ? 1 : 2} size={own ? 'xl' : 'lg'}>{title}</Heading>
            {text ? <p>{text}</p> : null}
          </div>
          {own ? (shops.length ? sell : null) : all > shops.length && all_label && to.all ? <a className="fl-link" href={to.all}>{all_label}</a> : null}
        </div>
        {letters.length ? <nav aria-label={t('market.by_letter')}><ul className="fl-letters">{letters.map((l) => <li key={l}><a href={`#shop-${l}`}>{l}</a></li>)}</ul></nav> : null}
        {shops.length ? (
          <div className="fl-lay">
            {to.photo ? <div className="fl-pic"><Image src={to.photo} alt="" sizes="(max-width: 1000px) 1px, 25vw" /></div> : null}
            <ul className="fl-shops">
              {shops.map((s) => (
                <li key={s.slug} id={firsts.has(s.slug) ? `shop-${s.letter}` : undefined}>
                  <a href={s.url}>
                    <b>{s.name}</b>
                    {s.sells ? <span className="fl-sells">{s.sells}</span> : null}
                    <span className="fl-from" style={{ gridColumnStart: s.sells ? undefined : 2 }}>{s.from}</span>
                    {s.count ? <span className="fl-count" aria-label={t('market.listings', { count: s.count })}>{s.count}</span> : null}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 20, justifyItems: 'start', padding: '28px 0', borderTop: '1px solid var(--uk-color-ink)' }}>
            <p style={{ margin: 0 }}>{t('market.no_sellers')}</p>
            {sell_label && to.sell ? <a className="uk-button uk-button--primary" href={to.sell}>{sell_label}</a> : null}
          </div>
        )}
        {own && all > open.length ? <p style={{ margin: '20px 0 0', color: 'var(--uk-color-text-muted)' }}>{t('market.shops_shown', { shown: open.length, count: all })}</p> : null}
      </Container>
    </section>
  );
}
