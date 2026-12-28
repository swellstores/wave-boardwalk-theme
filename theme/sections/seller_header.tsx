import type { ReactNode } from 'react';
import type { CollectionData, SiteInfo, Translate } from 'ui-kit';
import { Breadcrumbs, Container, Heading, Image, safeUrl, sectionColours } from 'ui-kit';

// The top of a seller's own page: their photo when they have one, their flag hanging from the page's top line, their
// name, and what a buyer wants to know before trusting a stranger: where they ship from, how soon, how often on time,
// since when. Facts come from Seller Desk's "seller" data and only show when the app has them; on-time stays out until
// the shop has shipped enough for it to mean something. An away shop says until when, above everything.
export const schema = {
  label: 'Seller header',
  fields: [
    { id: 'collection', type: 'collection', label: 'Shop page', default: 'current' },
    { id: 'seller', type: 'app_data', label: 'Shop', app: 'seller_desk', source: 'seller' },
    { id: 'directory_href', type: 'url', label: 'All sellers page', default: '/categories/sellers' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
& .fl-flag { border: 1px solid var(--uk-color-ink); border-top: 0; }
& .fl-shop { background: var(--uk-color-muted-bg); margin-bottom: 32px; }
& .fl-photo { height: clamp(150px, 21vw, 320px); overflow: hidden; background: var(--uk-color-tile); }
& .fl-photo > img { width: 100%; height: 100%; object-fit: cover; }
& .fl-lay { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 0 36px; align-items: start; }
& .fl-name { padding: 18px 0 30px; }
& .fl-name .uk-heading { margin: 12px 0 0; }
& .fl-name p { margin: 12px 0 0; max-width: 620px; white-space: pre-line; }
& .fl-facts { display: grid; align-self: center; min-width: 270px; margin: 20px 0; font-size: 16px; line-height: 1.3; }
& .fl-facts > div { display: flex; justify-content: space-between; gap: 24px; padding: 8px 0; border-top: 1px solid var(--uk-color-line-strong); }
& .fl-facts > div:first-child { border-top: 0; }
& .fl-facts dt { color: var(--uk-color-text-muted); }
& .fl-facts dd { margin: 0; font-weight: 600; text-align: end; }
& .fl-away { background: var(--uk-color-highlight); color: var(--uk-color-ink); }
& .fl-away p { margin: 0; padding: 12px 0; font-weight: 600; }
@media (max-width: 1000px) {
  & .fl-lay { grid-template-columns: auto minmax(0, 1fr); gap: 0 24px; }
  & .fl-facts { grid-column: 1 / -1; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); min-width: 0; margin: 0; padding: 14px 0 18px; gap: 12px 20px; border-top: 1px solid var(--uk-color-line-strong); }
  & .fl-facts > div { display: block; padding: 0; border: 0; }
  & .fl-facts dd { text-align: start; }
}
@media (max-width: 600px) {
  & .fl-lay { gap: 0 16px; }
  & .fl-lay > .fl-flag { width: 76px; height: 76px !important; }
  & .fl-facts { grid-template-columns: 1fr 1fr; }
  & .fl-name { padding: 14px 0 20px; }
  & .fl-shop { margin-bottom: 24px; }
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
  name?: string; ships_from?: string | null; handling_days?: number | null; since?: string | null; away?: { until?: string | null; message?: string | null } | null;
  banner?: string | null; about?: string | null; shipped?: number | null; on_time?: number | null;
};
type Props = { t: Translate; site?: SiteInfo; collection?: CollectionData | null; seller?: { status: string; value: unknown } | null; directory_href?: string; background_colour?: string; text_colour?: string };

function dateOf(iso: string | null | undefined, locale: string | undefined, o: Intl.DateTimeFormatOptions) {
  const at = new Date(iso ?? '');
  if (Number.isNaN(at.getTime())) return '';
  try {
    return new Intl.DateTimeFormat(locale || 'en-US', { ...o, timeZone: 'UTC' }).format(at);
  } catch {
    return '';
  }
}

export default function SellerHeader({ t, site, collection, seller, directory_href, ...colours }: Props) {
  const page = collection && typeof collection === 'object' ? collection : null;
  const shop = seller?.status === 'ok' ? ((seller.value as { seller?: Shop | null } | null)?.seller ?? null) : null;
  const name = shop?.name || page?.name || '';
  if (!name) return null;
  const to = { all: safeUrl(directory_href) };
  const days = shop?.handling_days;
  const until = dateOf(shop?.away?.until, site?.locale, { month: 'long', day: 'numeric' });
  // the page shows the start of a long story; the whole of it is under the products (Seller's story)
  const about = (shop?.about ?? '').trim();
  const lead = about.split(/\n+/)[0];
  const facts: [string, ReactNode][] = [
    [t('market.ships_from_label'), shop?.ships_from],
    [t('market.handling'), typeof days === 'number' ? (days > 0 ? t('market.within_days', { count: days }) : t('market.same_day')) : ''],
    [t('market.on_time'), typeof shop?.on_time === 'number' ? t('market.on_time_of', { percent: shop.on_time, count: shop.shipped ?? 0 }) : ''],
    [t('market.since'), dateOf(shop?.since, site?.locale, { month: 'long', year: 'numeric' })],
  ];
  const known = facts.filter(([, value]) => value);
  return (
    <section className="fl-shop" style={{ padding: 0, ...sectionColours(colours) }}>
      {shop?.away ? (
        <div className="fl-away">
          <Container><p role="status">{until ? t('market.away_until', { seller: name, date: until }) : t('market.away', { seller: name })}{shop.away.message ? <span style={{ fontWeight: 400 }}>{` ${shop.away.message}`}</span> : null}</p></Container>
        </div>
      ) : null}
      {shop?.banner ? <div className="fl-photo"><Image src={shop.banner} alt="" sizes="100vw" priority /></div> : null}
      <Container>
        <div className="fl-lay">
          <Flag name={name} size={148} />
          <div className="fl-name">
            <Breadcrumbs items={[t('navigation.home') ? { name: t('navigation.home'), url: '/' } : null, to.all ? { name: t('market.sellers'), url: to.all } : null, { name, url: page?.url }]} label={t('navigation.breadcrumb')} />
            <Heading level={1} size="xl">{name}</Heading>
            {lead ? <p>{lead}</p> : null}
          </div>
          {known.length ? <dl className="fl-facts">{known.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl> : null}
        </div>
      </Container>
    </section>
  );
}
