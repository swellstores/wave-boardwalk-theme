import type { SiteInfo } from 'ui-kit';
import { Container, safeUrl, sectionColours } from 'ui-kit';

// The one line above the seller area: whose marketplace this is, and the way back to it. The area below is Seller
// Desk's own, as wide as the window; the store's header and footer stay away so sellers can work.
export const schema = {
  label: 'Seller area line',
  fields: [
    { id: 'label', type: 'text', label: 'Label', default: 'Seller area' },
    { id: 'link_label', type: 'text', label: 'Link', default: 'Back to the store' },
    { id: 'link_href', type: 'url', label: 'Link address', default: '/' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
& .fl-desk { border-bottom: 1px solid var(--uk-color-line); }
& .fl-desk > div > div { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 48px; }
& .fl-desk div > div > div { display: flex; align-items: center; gap: 12px; min-width: 0; font: 500 19px/1.1 var(--uk-font-heading); letter-spacing: .045em; text-transform: uppercase; }
& .fl-desk h1 { margin: 0; font: 400 15px/1.3 var(--uk-font-body); letter-spacing: 0; text-transform: none; color: var(--uk-color-text-muted); }
& .fl-desk a { display: inline-flex; align-items: center; gap: 6px; flex: none; min-height: 32px; font-size: 15px; color: inherit; text-underline-offset: 4px; }
`;

type Props = { site?: SiteInfo; label?: string; link_label?: string; link_href?: string; background_colour?: string; text_colour?: string };

export default function DeskBar({ site, label, link_label, link_href, ...colours }: Props) {
  const name = site?.store.name ?? '';
  const to = { back: safeUrl(link_href) };
  return (
    <>
      <header className="fl-desk" style={{ ...sectionColours(colours) }}>
        <Container width="wide">
          <div>
            <div>{name}{label ? <h1>{label}</h1> : null}</div>
            {link_label && to.back ? <a href={to.back}>{link_label}</a> : null}
          </div>
        </Container>
      </header>
      <span id="main-content" tabIndex={-1} />
    </>
  );
}
