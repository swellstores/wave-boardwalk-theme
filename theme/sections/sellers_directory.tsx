import type { CollectionData, SiteInfo, Translate } from 'ui-kit';
import { Breadcrumbs, Container, Heading, Icon, safeUrl, sectionColours } from 'ui-kit';

// Every open shop under its flag, by name: where it ships from and how much it has. Seller Desk's "sellers" data; no
// shop is picked or placed by hand. With more than two dozen, letters lead to their place in the list. Before the first
// shop opens it says so, and asks for sellers.
export const schema = {
  label: 'Sellers',
  fields: [
    { id: 'collection', type: 'collection', label: 'Sellers page', default: 'current' },
    { id: 'heading', type: 'text', label: 'Heading', help: 'Empty: the page\'s own name.' },
    { id: 'text', type: 'textarea', label: 'Text', default: 'Each flag is one independent shop. It packs and ships its own orders, and answers for them.' },
    { id: 'sellers', type: 'app_data', label: 'Open shops', app: 'seller_desk', source: 'sellers' },
    { id: 'order', type: 'select', label: 'Order', options: ['by name', 'newest first'], default: 'by name' },
    { id: 'sell_label', type: 'text', label: 'Selling link', default: 'Open a shop here' },
    { id: 'sell_href', type: 'url', label: 'Selling link address', default: '/pages/sell' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
& .fl-flag { outline: 1px solid var(--uk-color-ink); }
& .fl-intro { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px 40px; padding: 16px 0 28px; }
& .fl-intro .uk-heading { margin: 10px 0 0; }
& .fl-intro p { margin: 10px 0 0; max-width: 640px; color: var(--uk-color-text-muted); text-wrap: pretty; }
& .fl-letters { display: flex; flex-wrap: wrap; gap: 2px; margin: 0 0 18px; padding: 0; list-style: none; }
& .fl-letters a { display: grid; place-items: center; min-width: 36px; height: 36px; font: 700 19px/1 var(--uk-font-heading); text-decoration: none; }
& .fl-letters a:hover { background: var(--uk-color-ink); color: var(--uk-color-bg); }
& .fl-shops { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 330px), 1fr)); margin: 0; padding: 0; list-style: none; gap: 1px; }
& .fl-shops > li { outline: 1px solid var(--uk-color-line-strong); scroll-margin-top: calc(var(--uk-header-sticky, 0px) + 16px); }
& .fl-shops a { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 18px; align-items: center; height: 100%; padding: 20px; color: inherit; text-decoration: none; }
& .fl-shops a:hover { background: var(--uk-color-muted-bg); }
& .fl-shops a:hover b { text-decoration: underline; text-underline-offset: 4px; }
& .fl-shops a:focus-visible { outline: 3px solid var(--uk-color-ink); outline-offset: -3px; }
& .fl-shops b { display: block; margin-bottom: 4px; font: 700 23px/1.1 var(--uk-font-heading); overflow-wrap: anywhere; }
& .fl-shops span { display: block; font-size: 15px; line-height: 1.35; color: var(--uk-color-text-muted); }
@media (max-width: 600px) { & .fl-shops { margin: 0 calc(-1 * var(--uk-gutter)); } & .fl-shops a { padding: 14px 16px; gap: 14px; } & .fl-shops .fl-flag { width: 56px; height: 56px !important; } & .fl-shops b { font-size: 21px; } }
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

type Shop = { name: string; slug: string; ships_from?: string | null; listings?: number | null };
type Props = {
  t: Translate; site?: SiteInfo; collection?: CollectionData | null; heading?: string; text?: string; sellers?: { status: string; value: unknown } | null; order?: string; sell_label?: string; sell_href?: string;
  background_colour?: string; text_colour?: string;
};

const letterOf = (name: string) => name.normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').charAt(0).toUpperCase() || '#';

export default function SellersDirectory({ t, site, collection, heading, text, sellers, order, sell_label, sell_href, ...colours }: Props) {
  const page = collection && typeof collection === 'object' ? collection : null;
  const raw = sellers?.status === 'ok' ? (sellers.value as { sellers?: unknown } | null)?.sellers : null;
  const open = (Array.isArray(raw) ? raw as Shop[] : []).filter((s) => typeof s?.name === 'string' && typeof s.slug === 'string');
  // the app sends as many shops as fit; count is all of them
  const all = Number((sellers?.value as { count?: unknown } | null)?.count) || 0;
  const shops = (order === 'newest first' ? open : [...open].sort((a, b) => a.name.localeCompare(b.name, site?.locale || 'en'))).map((s) => ({ ...s, url: `/categories/${s.slug}`, letter: letterOf(s.name) }));
  const letters = order !== 'newest first' && shops.length > 24 ? [...new Set(shops.map((s) => s.letter))] : [];
  const firsts = new Set(letters.map((l) => shops.find((s) => s.letter === l)?.slug));
  const to = { sell: safeUrl(sell_href) };
  const title = heading || page?.name || t('market.sellers');
  const own = site?.page.kind === 'collection';
  return (
    <section style={{ padding: '0 0 var(--uk-section-md)', ...sectionColours(colours) }}>
      <Container>
        <div className="fl-intro">
          <div>
            {own ? <Breadcrumbs items={[t('navigation.home') ? { name: t('navigation.home'), url: '/' } : null, { name: title, url: page?.url }]} label={t('navigation.breadcrumb')} /> : null}
            <Heading level={own ? 1 : 2} size="xl">{title}</Heading>
            {text ? <p>{text}</p> : null}
          </div>
          {sell_label && to.sell && shops.length ? <a className="uk-button uk-button--secondary" href={to.sell}>{sell_label}<Icon name="arrow" size={18} /></a> : null}
        </div>
        {letters.length ? <nav aria-label={t('market.by_letter')}><ul className="fl-letters">{letters.map((l) => <li key={l}><a href={`#shop-${l}`}>{l}</a></li>)}</ul></nav> : null}
        {shops.length ? (
          <ul className="fl-shops">
            {shops.map((s) => (
              <li key={s.slug} id={firsts.has(s.slug) ? `shop-${s.letter}` : undefined}>
                <a href={s.url}>
                  <Flag name={s.name} size={76} />
                  <div>
                    <b>{s.name}</b>
                    {s.ships_from ? <span>{t('market.ships_from', { place: s.ships_from })}</span> : null}
                    {s.listings ? <span>{t('market.listings', { count: s.listings })}</span> : null}
                  </div>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div style={{ padding: '36px 0', borderBlock: '1px solid var(--uk-color-line-strong)' }}>
            <p style={{ margin: '0 0 16px', fontSize: 19 }}>{t('market.no_sellers')}</p>
            {sell_label && to.sell ? <a className="uk-button uk-button--primary" href={to.sell}>{sell_label}</a> : null}
          </div>
        )}
        {shops.length && all > open.length ? <p style={{ margin: '20px 0 0', color: 'var(--uk-color-text-muted)' }}>{t('market.shops_shown', { shown: open.length, count: all })}</p> : null}
      </Container>
    </section>
  );
}
