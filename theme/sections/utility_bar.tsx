import type { SiteInfo, Translate } from 'ui-kit';
import { Container, Icon, LocalizationMenu, safeUrl, sectionColours } from 'ui-kit';

// The line above the header: the store's announcement (theme settings, else this section's own words), then where to
// sell, the account and the language and currency. It scrolls away; the header under it stays.
export const schema = {
  label: 'Top line',
  fields: [
    { id: 'text', type: 'text', label: 'Text', help: 'Shown while the store has no announcement in its theme settings.', default: 'Independent sellers, one checkout' },
    { id: 'sell_label', type: 'text', label: 'Selling link', default: 'Sell with us' },
    { id: 'sell_href', type: 'url', label: 'Selling link address', default: '/pages/sell' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
&:has(.uk-localization[open]) { position: relative; z-index: 51; }
& .fl-util { background: var(--uk-color-accent-strong); color: var(--uk-color-on-accent); font-size: 14px; line-height: 1.3; }
& .fl-util-row { display: flex; align-items: center; justify-content: space-between; gap: 4px 24px; min-height: 38px; }
& .fl-util p { margin: 0; padding: 8px 0; min-width: 0; text-wrap: pretty; }
& .fl-util a { color: inherit; }
& .fl-util-row > ul { display: flex; align-items: center; gap: 0 22px; flex: none; margin: 0; padding: 0; list-style: none; }
& .fl-util-row > ul > li > a { display: inline-flex; align-items: center; gap: 6px; min-height: 38px; text-decoration: none; }
& .fl-util-row > ul > li > a:hover { text-decoration: underline; text-underline-offset: 4px; }
& .fl-util .uk-localization > summary { min-height: 30px; padding: 0 8px; border-color: transparent; font-size: 14px; }
& .fl-util .uk-localization > summary:hover { border-color: var(--uk-color-on-accent-muted); }
& .fl-util :focus-visible { outline-color: var(--uk-color-on-accent); }
& .fl-util .uk-localization-panel :focus-visible { outline-color: var(--uk-color-ink); }
@media (max-width: 900px) { & .fl-util-row > ul > li:not(.fl-util-sell) { display: none; } & .fl-util { font-size: 13px; } }
`;

type Props = { t: Translate; site?: SiteInfo; text?: string; sell_label?: string; sell_href?: string; background_colour?: string; text_colour?: string };

export default function UtilityBar({ t, site, text, sell_label, sell_href, ...colours }: Props) {
  const note = site?.brand.announcement ?? null;
  const to = { note: safeUrl(note?.link_url ?? undefined), sell: safeUrl(sell_href) };
  const words = note?.text || text || '';
  const account = site?.store.accounts !== 'disabled';
  if (!words && !(sell_label && to.sell) && !account) return null;
  return (
    <aside className="fl-util" aria-label={site?.store.name || undefined} style={{ ...sectionColours(colours) }}>
      <Container>
        <div className="fl-util-row">
          <p>
            {words}
            {note?.text && note.link_label && to.note ? <>{' '}<a href={to.note}>{note.link_label}</a></> : null}
          </p>
          <ul>
            {sell_label && to.sell ? <li className="fl-util-sell"><a href={to.sell}>{sell_label}</a></li> : null}
            {account ? <li><a href="/account"><Icon name="user" size={16} />{t('account.title')}</a></li> : null}
            <li><LocalizationMenu site={site} align="end" labels={{ language: t('footer.language'), currency: t('footer.currency'), label: t('footer.localization') }} /></li>
          </ul>
        </div>
      </Container>
    </aside>
  );
}
