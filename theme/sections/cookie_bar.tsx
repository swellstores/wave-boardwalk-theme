import type { SiteInfo, Translate } from 'ui-kit';
import { ConsentBanner, consentLabels } from 'ui-kit';

// The cookie banner: one low bar along the bottom, in ink rather than signal red, so it never competes with the page's
// own button. What it asks and when it shows stay the platform's.
export const schema = { label: 'Cookie banner', fields: [] } as const;

export const styles = `
& .uk-consent { --uk-color-accent: var(--uk-color-ink); }
& .uk-consent-bar { width: 100%; justify-content: center; gap: 12px 40px; padding: 14px var(--uk-gutter); border: 0; border-top: 2px solid var(--uk-color-ink); border-radius: 0; box-shadow: none; }
& .uk-consent-copy { flex: 1 1 420px; max-width: 800px; }
& .uk-consent-title { margin: 0 0 2px; font-size: 19px; }
& .uk-consent-actions { gap: 8px; }
& .uk-consent-actions .uk-button { min-height: 44px; padding: 0 18px; font-size: 15px; }
& .uk-consent-actions [data-consent="edit"] { border-color: transparent; background: transparent; text-decoration: underline; text-underline-offset: 4px; }
@media (max-width: 599px) {
  & .uk-consent-bar { padding: 12px var(--uk-gutter) 8px; gap: 10px; }
  & .uk-consent-text { font-size: 14px; line-height: 1.4; }
  & .uk-consent-actions .uk-button { flex: 1 1 30%; padding: 0 8px; }
}
`;

export default function CookieBar({ site, t }: { site?: SiteInfo; t: Translate }) {
  return <ConsentBanner layout="bar" position="bottom" labels={consentLabels(t)} site={site} />;
}
