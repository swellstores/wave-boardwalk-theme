import type { MenuData, SiteInfo, Translate } from 'ui-kit';
import { ConsentSettingsLink, Icon, LocalizationMenu, PaymentIcons, paymentMarks, safeUrl, sectionColours } from 'ui-kit';

// The footer: the store's name, its footer menu in columns (an item with links under it heads a column; the rest share
// one), then the small print: the year and name, its policies, the social links from the theme settings, and the
// language and currency for a store with more than one.
export const schema = {
  label: 'Footer',
  fields: [
    { id: 'menu', type: 'menu', label: 'Menu', default: 'footer_menu' },
    { id: 'name_case', type: 'select', label: 'Store name', options: ['capitals', 'as written'], default: 'capitals' },
    { id: 'tagline', type: 'textarea', label: 'Text under the name' },
    { id: 'show_payments', type: 'select', label: 'Payment icons', options: ['show', 'hide'], default: 'hide' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
& .fl-foot { padding: 64px var(--uk-gutter) 28px; overflow-wrap: anywhere; }
& .fl-foot a { color: inherit; text-decoration: none; }
& .fl-foot a:hover { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 4px; }
& .fl-lay { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 40px 16px; }
& .fl-name { font-size: 24px; font-weight: 500; line-height: 1.1; }
& .fl-caps { letter-spacing: .045em; text-transform: uppercase; }
& .fl-lay p { max-width: 30ch; margin: 14px 0 0; white-space: pre-line; }
& .fl-lay nav { grid-column: 2 / -1; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px 16px; }
& .fl-lay h2 { margin: 0 0 8px; font: 500 15px/1.5 var(--uk-font-body); letter-spacing: 0; }
& .fl-foot ul { margin: 0; padding: 0; list-style: none; }
& .fl-lay li a { display: inline-block; padding: 3px 0; }
& .fl-small { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 26px; margin-top: 64px; font-size: 14px; color: var(--uk-color-text-muted); }
& .fl-small > div, & .fl-small ul { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 22px; }
& .fl-small .uk-localization > summary { min-height: 30px; padding: 0; border: 0; font-size: 14px; }
& .fl-social a { display: grid; place-items: center; width: 32px; height: 32px; }
@media (max-width: 700px) {
  & .fl-foot { padding-top: 56px; }
  & .fl-lay { grid-template-columns: minmax(0, 1fr); gap: 32px; }
  & .fl-lay nav { grid-column: auto; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px 16px; }
  & .fl-lay li a { padding: 5px 0; }
  & .fl-small { margin-top: 44px; }
}
`;

type Item = MenuData['items'][number];
type Props = { t: Translate; site?: SiteInfo; menu?: MenuData | null; name_case?: string; tagline?: string; show_payments?: string; background_colour?: string; text_colour?: string };

function link(item: Item) {
  const to = { url: safeUrl(item.url ?? undefined) };
  return to.url ? <a href={to.url} target={item.target === '_blank' ? '_blank' : undefined} rel={item.target === '_blank' ? 'noopener' : undefined} aria-current={item.current ? 'page' : undefined}>{item.name}</a> : item.name;
}

export default function MarketFooter({ t, site, menu, name_case, tagline, show_payments, ...colours }: Props) {
  const name = site?.store.name ?? '';
  const items = (menu?.items ?? []).filter((i) => typeof i?.name === 'string');
  const single = items.filter((i) => !i.items?.length);
  const social = (site?.brand.social ?? []).map((s) => ({ icon: s.network, url: safeUrl(s.url) })).filter((s) => s.url);
  const policies = (site?.store.policies ?? []).map((p) => ({ id: p.id, title: p.title, url: safeUrl(p.url) })).filter((p) => p.url);
  const credit = site?.theme_settings?.show_powered_by === false ? '' : t('footer.powered_by');
  const marks = show_payments === 'show' ? paymentMarks(site?.store.payment_methods) : [];
  return (
    <footer className="fl-foot" style={{ ...sectionColours(colours) }}>
      <div className="fl-lay">
        <div>
          {name ? <a href="/" className={name_case === 'as written' ? 'fl-name' : 'fl-name fl-caps'}>{name}</a> : null}
          {tagline ? <p>{tagline}</p> : null}
        </div>
        {items.length ? (
          <nav aria-label={menu?.name || undefined}>
            {single.length ? <ul>{single.map((i, n) => <li key={n}>{link(i)}</li>)}</ul> : null}
            {items.filter((i) => i.items?.length).map((i, n) => (
              <div key={n}>
                <h2>{link(i)}</h2>
                <ul>{i.items.map((c, k) => <li key={k}>{link(c)}</li>)}</ul>
              </div>
            ))}
          </nav>
        ) : null}
      </div>
      <div className="fl-small">
        <div>
          {name ? <span>{`© ${site?.year ?? ''} ${name}`}</span> : null}
          {policies.length ? <ul>{policies.map((p) => <li key={p.id}><a href={p.url}>{p.title}</a></li>)}</ul> : null}
          <ConsentSettingsLink label={t('consent.settings_link')} />
        </div>
        <div>
          {marks.length ? <PaymentIcons methods={site?.store.payment_methods} label={t('footer.payment_methods') || 'Payment methods'} /> : null}
          {social.length ? <ul className="fl-social">{social.map((s) => <li key={s.icon}><a href={s.url} aria-label={s.icon}><Icon name={s.icon as 'instagram'} size={18} /></a></li>)}</ul> : null}
          <LocalizationMenu site={site} up align="end" labels={{ language: t('footer.language'), currency: t('footer.currency'), label: t('footer.localization') }} />
          {credit ? <a href="https://www.swell.is">{credit}</a> : null}
        </div>
      </div>
    </footer>
  );
}
