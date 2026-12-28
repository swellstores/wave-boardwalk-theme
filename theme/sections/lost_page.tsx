import type { Translate } from 'ui-kit';
import { Container, Heading, safeUrl, sectionColours } from 'ui-kit';

// Page not found. On a marketplace that is mostly a listing that sold or a shop that closed, so it says that and sends
// people to what is for sale; the search box is in the header above it.
export const schema = {
  label: 'Page not found',
  fields: [
    { id: 'text', type: 'textarea', label: 'Text', default: 'It may have sold, or its shop may be away or closed. Everything for sale now is one search away.' },
    { id: 'link_label', type: 'text', label: 'Button label', default: 'Shop everything' },
    { id: 'link_href', type: 'url', label: 'Button link', default: '/products' },
    { id: 'second_label', type: 'text', label: 'Second button label', default: 'See all sellers' },
    { id: 'second_href', type: 'url', label: 'Second button link', default: '/categories/sellers' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

type Props = {
  t: Translate; text?: string; link_label?: string; link_href?: string; second_label?: string; second_href?: string;
  background_colour?: string; text_colour?: string;
};

export default function LostPage({ t, text, link_label, link_href, second_label, second_href, ...colours }: Props) {
  const to = { first: safeUrl(link_href), second: safeUrl(second_href) };
  return (
    <section style={{ padding: 'var(--uk-section-sm) 0', ...sectionColours(colours) }}>
      <Container>
        <Heading level={1} size="xl">{t('not_found.title')}</Heading>
        {text ? <p style={{ maxWidth: '58ch', margin: '12px 0 0', fontSize: 'var(--uk-text-lg)' }}>{text}</p> : null}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
          {link_label && to.first ? <a className="uk-button uk-button--primary" href={to.first}>{link_label}</a> : null}
          {second_label && to.second ? <a className="uk-button uk-button--secondary" href={to.second}>{second_label}</a> : null}
        </div>
      </Container>
    </section>
  );
}
