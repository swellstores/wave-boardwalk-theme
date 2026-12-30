import type { SiteInfo, Translate } from 'ui-kit';
import { Container, Heading, safeUrl, sectionColours } from 'ui-kit';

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
    { id: 'page_href', type: 'url', label: 'Selling page', help: 'Where the band\'s button goes.', default: '/pages/sell' },
    { id: 'terms_heading', type: 'text', label: 'Terms heading', default: 'What it costs' },
    { id: 'note', type: 'textarea', label: 'Note under the terms' },
    { id: 'sell', type: 'app_data', label: 'Terms', app: 'seller_desk', source: 'sell' },
    { id: 'sale', type: 'select', label: 'Price in the example', options: ['100', '20', '50', '400', '1000'], default: '100' },
    { id: 'layout', type: 'select', label: 'Layout', help: 'The band is a short version for other pages.', options: ['page', 'band'], default: 'page' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
& .fl-sell { padding: clamp(56px, 6.1vw, 104px) 0; background: var(--uk-color-muted-bg); }
& .fl-lay { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 28px 16px; align-items: start; }
& .fl-lay .uk-heading { margin: 0; max-width: 10em; font-size: clamp(34px, 3.2vw, 56px); font-weight: 300; letter-spacing: -.03em; }
& .fl-lay > .uk-heading { grid-column: 1 / 3; }
& .fl-lay h1.uk-heading { font-size: clamp(42px, 5.3vw, 92px); line-height: 1; letter-spacing: -.04em; }
& .fl-say p { margin: 0 0 22px; max-width: 34ch; white-space: pre-line; }
& .fl-go { display: grid; gap: 18px; justify-items: start; }
& .fl-go .uk-button { font-weight: 500; }
& .fl-link { padding-bottom: 2px; border-bottom: 1px solid; text-decoration: none; }
& .fl-link:hover { border-color: transparent; }
& .fl-bill h2, & .fl-bill h3 { margin: 0 0 10px; font: 500 15px/1.5 var(--uk-font-body); letter-spacing: 0; max-width: none; }
& .fl-bill table { width: 100%; border-collapse: collapse; }
& .fl-bill th, & .fl-bill td { padding: 12px 0; border-top: 1px solid var(--uk-color-line-strong); font-weight: 400; text-align: start; }
& .fl-bill td { text-align: end; font-variant-numeric: tabular-nums; white-space: nowrap; }
& .fl-bill tr:last-child > * { border-color: var(--uk-color-ink); font-weight: 500; }
& .fl-bill ul { display: grid; gap: 6px; margin: 12px 0 0; padding: 0; list-style: none; color: var(--uk-color-text-muted); }
@media (max-width: 900px) { & .fl-lay { grid-template-columns: minmax(0, 1fr); } & .fl-lay > .uk-heading { grid-column: auto; } }
`;

type Terms = { open?: boolean; commission?: number; fixed_fee?: number; currency?: string; pay_when?: string; hold_days?: number; review?: boolean; terms_url?: string | null };
type Props = {
  t: Translate; site?: SiteInfo; heading?: string; text?: string; button_label?: string; link_label?: string; area_href?: string; page_href?: string; terms_heading?: string; note?: string;
  sell?: { status: string; value: unknown } | null; sale?: string; layout?: string; background_colour?: string; text_colour?: string;
};

export default function SellTerms(p: Props) {
  const { t, site } = p;
  const terms = p.sell?.status === 'ok' && p.sell.value && typeof p.sell.value === 'object' ? p.sell.value as Terms : null;
  const closed = terms?.open === false;
  const here = p.sell?.status !== 'missing_app';
  const band = p.layout === 'band';
  // a short invitation is no use where nobody can apply
  if (band && (closed || !here)) return null;
  const to = { area: safeUrl(p.area_href), page: safeUrl(p.page_href) || safeUrl(p.area_href), terms: safeUrl(terms?.terms_url ?? undefined) };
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
  const sale = Number(p.sale) || 100;
  const kept = rate === null ? 0 : (sale * rate) / 100;
  const days = terms?.hold_days ?? 0;
  const paid = terms?.pay_when === 'paid' ? t('market.paid_after_payment', { count: days }) : t('market.paid_after_shipping', { count: days });
  return (
    <section className="fl-sell" style={{ marginTop: band ? 'var(--uk-section-lg)' : undefined, ...sectionColours(p) }}>
      <Container>
        <div className="fl-lay">
          {p.heading ? <Heading level={band ? 2 : 1} size="xl">{p.heading}</Heading> : null}
          <div className="fl-say">
            {p.text ? <p>{p.text}</p> : null}
            {closed ? <p style={{ fontWeight: 500 }}>{t('market.closed')}</p> : null}
            {to.area && here ? (
              <div className="fl-go">
                {p.button_label && !closed ? <a className={band ? 'fl-link' : 'uk-button uk-button--primary'} href={band ? to.page : to.area}>{p.button_label}</a> : null}
                {p.link_label ? <a className="fl-link" href={to.area}>{p.link_label}</a> : null}
              </div>
            ) : null}
          </div>
          {rate !== null ? (
            <div className="fl-bill">
              {p.terms_heading ? band ? <h3>{p.terms_heading}</h3> : <h2>{p.terms_heading}</h2> : null}
              <table>
                <caption className="uk-visually-hidden">{t('market.example')}</caption>
                <tbody>
                  <tr><th scope="row">{t('market.example_sale')}</th><td>{money(sale)}</td></tr>
                  <tr><th scope="row">{t('market.commission', { percent: rate })}</th><td>{money(kept)}</td></tr>
                  {fee > 0 ? <tr><th scope="row">{t('market.fixed_fee')}</th><td>{money(fee)}</td></tr> : null}
                  <tr><th scope="row">{t('market.you_get')}</th><td>{money(Math.max(0, sale - kept - fee))}</td></tr>
                </tbody>
              </table>
              {band ? null : <ul>
                <li>{paid}</li>
                {terms?.review ? <li>{t('market.reviewed')}</li> : null}
                {p.note ? <li>{p.note}</li> : null}
                {to.terms ? <li><a href={to.terms}>{t('market.terms')}</a></li> : null}
              </ul>}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
