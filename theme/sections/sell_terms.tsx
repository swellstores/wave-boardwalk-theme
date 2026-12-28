import type { SiteInfo, Translate } from 'ui-kit';
import { Container, Heading, Icon, safeUrl, sectionColours } from 'ui-kit';

// The top of "Sell with us": why, and what it costs, from the store's own settings in Seller Desk ("sell"), worked out
// on a round sale so nobody has to: what the store keeps, what the seller is paid, and when. Change the commission in
// the app and the page follows. Closed for applications: it says so and offers no form. Without the app: the words
// alone.
export const schema = {
  label: 'Selling terms',
  fields: [
    { id: 'heading', type: 'text', label: 'Heading', default: 'Open a shop here' },
    { id: 'text', type: 'textarea', label: 'Text', default: 'You make or pick the products and ship your own orders. We bring the shoppers, take the payment and pay you.' },
    { id: 'button_label', type: 'text', label: 'Button', default: 'Apply to sell' },
    { id: 'link_label', type: 'text', label: 'Second link', default: 'Already selling? Go to your shop' },
    { id: 'area_href', type: 'url', label: 'Seller area address', default: '/seller' },
    { id: 'terms_heading', type: 'text', label: 'Terms heading', default: 'What it costs' },
    { id: 'note', type: 'textarea', label: 'Note under the terms' },
    { id: 'sell', type: 'app_data', label: 'Terms', app: 'seller_desk', source: 'sell' },
    { id: 'sellers', type: 'app_data', label: 'Open shops', app: 'seller_desk', source: 'sellers' },
    { id: 'layout', type: 'select', label: 'Layout', help: 'The band is a short version for other pages.', options: ['page', 'band'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
& .fl-flag { outline: 1px solid var(--uk-color-ink); }
& .fl-sell { background: var(--uk-color-muted-bg); padding: clamp(36px, 5vw, 76px) 0; }
& .fl-lay { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 36px clamp(36px, 6vw, 96px); align-items: center; }
& .fl-lay h1 { font-size: clamp(46px, 5.6vw, 80px); line-height: .94; }
& .fl-say p { margin: 16px 0 0; max-width: 540px; font-size: 19px; line-height: 1.45; white-space: pre-line; }
& .fl-go { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 24px; margin-top: 26px; }
& .fl-go > a:last-child:not(:first-child) { font-weight: 600; text-underline-offset: 4px; }
& .fl-row { display: flex; flex-wrap: wrap; gap: 8px; margin: 32px 0 0; padding: 0; list-style: none; }
& .fl-bill { border: 2px solid var(--uk-color-ink); background: var(--uk-color-bg); color: var(--uk-color-ink); }
& .fl-bill > * { padding: 18px 24px; margin: 0; }
& .fl-bill h2 { padding-bottom: 0; }
& .fl-bill table { width: 100%; padding: 0; border-collapse: collapse; font-size: 17px; line-height: 1.35; }
& .fl-bill caption { padding: 4px 24px 12px; text-align: start; font-size: 16px; color: var(--uk-color-text-muted); }
& .fl-bill th, & .fl-bill td { padding: 11px 24px; border-top: 1px solid var(--uk-color-line-strong); font-weight: 400; text-align: start; }
& .fl-bill td { text-align: end; font: 700 23px/1.1 var(--uk-font-heading); font-variant-numeric: tabular-nums; white-space: nowrap; }
& .fl-bill tr:last-child > * { border-top: 2px solid var(--uk-color-ink); padding-block: 14px; font-weight: 700; }
& .fl-bill tr:last-child td { font-size: 38px; font-weight: 800; }
& .fl-bill ul { display: grid; gap: 6px; border-top: 1px solid var(--uk-color-line-strong); list-style: none; font-size: 16px; line-height: 1.4; }
@media (max-width: 860px) { & .fl-lay { grid-template-columns: minmax(0, 1fr); } }
@media (max-width: 480px) { & .fl-bill > *, & .fl-bill caption, & .fl-bill th, & .fl-bill td { padding-inline: 16px; } & .fl-bill table { padding: 0; } & .fl-go .uk-button { width: 100%; } }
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

type Terms = { open?: boolean; commission?: number; fixed_fee?: number; currency?: string; pay_when?: string; hold_days?: number; review?: boolean; terms_url?: string | null };
type Props = {
  t: Translate; site?: SiteInfo; heading?: string; text?: string; button_label?: string; link_label?: string; area_href?: string; terms_heading?: string; note?: string;
  sell?: { status: string; value: unknown } | null; sellers?: { status: string; value: unknown } | null; layout?: string; background_colour?: string; text_colour?: string;
};

export default function SellTerms(p: Props) {
  const { t, site } = p;
  const terms = p.sell?.status === 'ok' && p.sell.value && typeof p.sell.value === 'object' ? p.sell.value as Terms : null;
  const closed = terms?.open === false;
  const here = p.sell?.status !== 'missing_app';
  const band = p.layout === 'band';
  // a short invitation is no use where nobody can apply
  if (band && (closed || !here)) return null;
  const to = { area: safeUrl(p.area_href), terms: safeUrl(terms?.terms_url ?? undefined) };
  const currency = terms?.currency || site?.currency || 'USD';
  const money = (n: number) => {
    try {
      return new Intl.NumberFormat(site?.locale || 'en-US', { style: 'currency', currency }).format(n);
    } catch {
      return String(n);
    }
  };
  const rate = typeof terms?.commission === 'number' ? terms.commission : null;
  const fee = terms?.fixed_fee || 0;
  const sale = 100;
  const kept = rate === null ? 0 : (sale * rate) / 100;
  const days = terms?.hold_days ?? 0;
  const paid = terms?.pay_when === 'paid' ? t('market.paid_after_payment', { count: days }) : t('market.paid_after_shipping', { count: days });
  const raw = (p.sellers?.status === 'ok' ? (p.sellers.value as { sellers?: unknown } | null)?.sellers : null);
  const shops = (Array.isArray(raw) ? raw as { name?: unknown; slug?: unknown }[] : []).flatMap((s) => (typeof s?.name === 'string' && typeof s.slug === 'string' ? [{ name: s.name, url: `/categories/${s.slug}` }] : [])).slice(0, 12);
  return (
    <section className="fl-sell" style={{ ...sectionColours(p) }}>
      <Container>
        <div className="fl-lay">
          <div className="fl-say">
            {p.heading ? <Heading level={band ? 2 : 1} size={band ? 'xl' : undefined}>{p.heading}</Heading> : null}
            {p.text ? <p>{p.text}</p> : null}
            {closed ? <p style={{ fontWeight: 600 }}>{t('market.closed')}</p> : null}
            {to.area && here ? (
              <div className="fl-go">
                {p.button_label && !closed ? <a className="uk-button uk-button--primary" href={to.area}>{p.button_label}</a> : null}
                {p.link_label ? <a href={to.area}>{p.link_label}</a> : null}
              </div>
            ) : null}
            {!band && shops.length > 5 ? <ul className="fl-row" aria-label={t('market.sellers')}>{shops.map((s) => <li key={s.url}><a href={s.url} aria-label={s.name} title={s.name}><Flag name={s.name} size={44} /></a></li>)}</ul> : null}
          </div>
          {rate !== null ? (
            <div className="fl-bill">
              {p.terms_heading ? <Heading level={band ? 3 : 2} size="md">{p.terms_heading}</Heading> : null}
              <table>
                <caption>{t('market.example')}</caption>
                <tbody>
                  <tr><th scope="row">{t('market.example_sale')}</th><td>{money(sale)}</td></tr>
                  <tr><th scope="row">{t('market.commission', { percent: rate })}</th><td>{`−${money(kept)}`}</td></tr>
                  {fee > 0 ? <tr><th scope="row">{t('market.fixed_fee')}</th><td>{`−${money(fee)}`}</td></tr> : null}
                  <tr><th scope="row">{t('market.you_get')}</th><td>{money(Math.max(0, sale - kept - fee))}</td></tr>
                </tbody>
              </table>
              <ul>
                <li>{paid}</li>
                {terms?.review ? <li>{t('market.reviewed')}</li> : null}
                {p.note ? <li>{p.note}</li> : null}
                {to.terms ? <li><a href={to.terms}>{t('market.terms')}<Icon name="arrow" size={16} /></a></li> : null}
              </ul>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
