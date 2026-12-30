import type { CollectionData, ProductList, SiteInfo, Translate } from 'ui-kit';
import { Breadcrumbs, Container, Heading, Image, safeUrl, sectionColours } from 'ui-kit';

// The top of a shop's own page: its wide photo (its own, else the newest of its products that has one), its name in
// large type, what it says about itself, and what a buyer wants to know before trusting a stranger: where parcels leave
// from and how soon, how often on time, what happens with returns. Facts come from Seller Desk's "seller" data and only
// show when the app has them; on-time stays out until the shop has shipped enough for it to mean something. An away
// shop says until when, above everything.
export const schema = {
  label: 'Seller header',
  fields: [
    { id: 'collection', type: 'collection', label: 'Shop page', default: 'current' },
    { id: 'seller', type: 'app_data', label: 'Shop', app: 'seller_desk', source: 'seller' },
    { id: 'products', type: 'product_list', label: 'Its products', help: 'One of their photos stands in for a shop without a wide one.', max: 12, default: { from: 'collection', collection: 'current', sort: 'newest', limit: 12 } },
    { id: 'directory_href', type: 'url', label: 'All sellers page', default: '/categories/sellers' },
    { id: 'ask_label', type: 'text', label: 'Link to ask a question', help: 'Goes to the question under the products.', default: 'Ask a question' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
& .fl-photo { position: relative; height: clamp(400px, 41.7vw, 760px); background: var(--uk-color-tile); overflow: hidden; }
& .fl-photo > img { width: 100%; height: 100%; object-fit: cover; background: none; }
& .fl-lay { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px 16px; padding-top: 28px; }
& .fl-name { grid-column: 1 / 3; }
& .fl-name .uk-heading { margin: 0; font-size: var(--uk-heading-display); font-weight: 300; line-height: 1; letter-spacing: -.04em; overflow-wrap: anywhere; }
& .fl-name nav { margin-bottom: 18px; }
& .fl-tell { max-width: 34ch; margin: 0; white-space: pre-line; }
& .fl-facts { display: grid; gap: 18px; align-content: start; justify-items: start; }
& .fl-facts p { margin: 0; }
& .fl-facts span { display: block; }
& .fl-facts a { padding-bottom: 2px; border-bottom: 1px solid; text-decoration: none; }
& .fl-facts a:hover { border-color: transparent; }
& .fl-away { background: var(--uk-color-ink); color: var(--uk-color-bg); }
& .fl-away p { margin: 0; padding: 12px 0; }
@media (max-width: 900px) {
  & .fl-photo { height: min(115vw, 560px); }
  & .fl-lay { grid-template-columns: minmax(0, 1fr); gap: 22px; padding-top: 20px; }
  & .fl-name { grid-column: auto; }
}
`;

type Shop = {
  name?: string; ships_from?: string | null; handling_days?: number | null; since?: string | null; away?: { until?: string | null; message?: string | null } | null;
  banner?: string | null; about?: string | null; returns_policy?: string | null; shipped?: number | null; on_time?: number | null;
};
type Props = { t: Translate; site?: SiteInfo; collection?: CollectionData | null; seller?: { status: string; value: unknown } | null; products?: ProductList | null; directory_href?: string; ask_label?: string; background_colour?: string; text_colour?: string };

function dateOf(iso: string | null | undefined, locale: string | undefined, o: Intl.DateTimeFormatOptions) {
  const at = new Date(iso ?? '');
  if (Number.isNaN(at.getTime())) return '';
  try {
    return new Intl.DateTimeFormat(locale || 'en-US', { ...o, timeZone: 'UTC' }).format(at);
  } catch {
    return '';
  }
}

export default function SellerHeader({ t, site, collection, seller, products, directory_href, ask_label, ...colours }: Props) {
  const page = collection && typeof collection === 'object' ? collection : null;
  const shop = seller?.status === 'ok' ? ((seller.value as { seller?: Shop | null } | null)?.seller ?? null) : null;
  const name = shop?.name || page?.name || '';
  if (!name) return null;
  const to = { all: safeUrl(directory_href) };
  const days = shop?.handling_days;
  const until = dateOf(shop?.away?.until, site?.locale, { month: 'long', day: 'numeric' });
  // the page shows the start of a long story; the rest is under the products (Seller's story)
  const about = (shop?.about ?? '').trim();
  const lead = about.split(/\n+/)[0];
  const from = shop?.ships_from ?? '';
  const leaves = typeof days !== 'number' ? (from ? t('market.ships_from', { place: from }) : '')
    : from ? (days > 0 ? t('market.leaves_place', { place: from, count: days }) : t('market.leaves_place_today', { place: from })) : (days > 0 ? t('market.leaves', { count: days }) : t('market.leaves_today'));
  const lines = [leaves, typeof shop?.on_time === 'number' ? t('market.on_time_of', { percent: shop.on_time, count: shop.shipped ?? 0 }) : '', shop?.returns_policy?.trim().split(/\n+/)[0] ?? ''].filter(Boolean);
  const stand = shop?.banner ? null : (Array.isArray(products?.items) ? products.items : []).map((p) => p.images?.[1] ?? p.image).find(Boolean) ?? null;
  const asks = !!shop && !!ask_label && site?.store.accounts !== 'disabled';
  return (
    <section style={{ padding: 0, ...sectionColours(colours) }}>
      {shop?.away ? (
        <div className="fl-away">
          <Container><p role="status">{until ? t('market.away_until', { seller: name, date: until }) : t('market.away', { seller: name })}{shop.away.message ? ` ${shop.away.message}` : null}</p></Container>
        </div>
      ) : null}
      {shop?.banner ? <div className="fl-photo"><Image src={shop.banner} alt="" sizes="100vw" priority /></div> : stand ? <div className="fl-photo"><Image image={stand} alt="" sizes="100vw" priority /></div> : null}
      <Container>
        <div className="fl-lay">
          <div className="fl-name">
            {shop?.banner || stand ? null : <Breadcrumbs items={[t('navigation.home') ? { name: t('navigation.home'), url: '/' } : null, to.all ? { name: t('market.sellers'), url: to.all } : null, { name, url: page?.url }]} label={t('navigation.breadcrumb')} />}
            <Heading level={1} size="xl">{name}</Heading>
          </div>
          {lead ? <p className="fl-tell">{lead}</p> : null}
          {lines.length || asks ? (
            <div className="fl-facts">
              {lines.length ? <p>{lines.map((l) => <span key={l}>{l}</span>)}</p> : null}
              {asks ? <a href="#ask">{ask_label}</a> : null}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
