import type { SiteInfo } from 'ui-kit';
import { safeUrl, sectionColours } from 'ui-kit';

// What the store is, in one large sentence, with a few words and a link beside it. The page's title on the home page.
export const schema = {
  label: 'Opening line',
  fields: [
    { id: 'heading', type: 'textarea', label: 'Heading', default: 'Independent shops, one bag.' },
    { id: 'text', type: 'textarea', label: 'Text', default: 'Each shop makes, packs and sends its own pieces. You pay once.' },
    { id: 'link_label', type: 'text', label: 'Link label', default: 'See every shop' },
    { id: 'link_href', type: 'url', label: 'Link', default: '/categories/sellers' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
& .fl-line { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px 16px; align-items: end; padding: clamp(64px, 7.8vw, 128px) var(--uk-gutter) 0; }
& .fl-line h1, & .fl-line h2 { grid-column: 1 / 4; max-width: 15.5em; margin: 0; font-size: clamp(38px, 4.3vw, 76px); font-weight: 300; line-height: 1.04; letter-spacing: -.032em; white-space: pre-line; }
& .fl-line p { max-width: 30ch; margin: 0 0 14px; white-space: pre-line; }
& .fl-line a { padding-bottom: 2px; border-bottom: 1px solid; text-decoration: none; }
& .fl-line a:hover { border-color: transparent; }
@media (max-width: 900px) { & .fl-line { grid-template-columns: minmax(0, 1fr); } & .fl-line h1, & .fl-line h2 { grid-column: auto; } }
`;

type Props = { site?: SiteInfo; heading?: string; text?: string; link_label?: string; link_href?: string; background_colour?: string; text_colour?: string };

export default function OpeningLine({ site, heading, text, link_label, link_href, ...colours }: Props) {
  const to = { link: safeUrl(link_href) };
  const home = site?.page.kind === 'home';
  const words = heading || (home ? site?.store.name : '');
  if (!words && !text) return null;
  return (
    <section style={{ padding: 0, ...sectionColours(colours) }}>
      <div className="fl-line">
        {words ? home ? <h1 className="uk-heading">{words}</h1> : <h2 className="uk-heading">{words}</h2> : null}
        <div>
          {text ? <p>{text}</p> : null}
          {link_label && to.link ? <a href={to.link}>{link_label}</a> : null}
        </div>
      </div>
    </section>
  );
}
