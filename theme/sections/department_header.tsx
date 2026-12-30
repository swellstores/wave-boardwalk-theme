import type { CollectionData, SiteInfo, Translate } from 'ui-kit';
import { Breadcrumbs, Container, Heading, RichText, sectionColours } from 'ui-kit';

// A department's name, what it holds and the departments inside it, in as little height as they need: people come here
// for the list under it. No photo: the products are the pictures.
export const schema = {
  label: 'Department header',
  fields: [
    { id: 'collection', type: 'collection', label: 'Department', default: 'current' },
    { id: 'description', type: 'select', label: 'Description', options: ['show', 'hide'], default: 'show' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
& .fl-dept { padding: 24px 0 44px; }
& .fl-dept .uk-heading { margin: 28px 0 0; font-weight: 300; letter-spacing: -.035em; }
& .fl-dept ul { display: flex; flex-wrap: wrap; gap: 4px 26px; margin: 18px 0 0; padding: 0; list-style: none; }
& .fl-dept ul a { display: inline-block; padding: 6px 0 2px; border-bottom: 1px solid transparent; text-decoration: none; }
& .fl-dept ul a:hover { border-color: currentColor; }
@media (max-width: 700px) { & .fl-dept { padding: 16px 0 28px; } & .fl-dept .uk-heading { margin-top: 20px; } & .fl-dept ul { flex-wrap: nowrap; overflow-x: auto; margin-inline: calc(-1 * var(--uk-gutter)); padding: 0 var(--uk-gutter); scrollbar-width: none; } & .fl-dept li { flex: none; } }
`;

type Props = { t: Translate; site?: SiteInfo; collection?: CollectionData | null; description?: string; background_colour?: string; text_colour?: string };

export default function DepartmentHeader({ t, site, collection, description, ...colours }: Props) {
  const it = collection && typeof collection === 'object' ? collection : null;
  if (!it) return null;
  const own = site?.page.kind === 'collection';
  const home = t('navigation.home');
  return (
    <section className="fl-dept" style={{ ...sectionColours(colours) }}>
      <Container>
        <Breadcrumbs items={[home ? { name: home, url: '/' } : null, it.parent, { name: it.name, url: it.url }]} label={t('navigation.breadcrumb')} />
        <Heading level={own ? 1 : 2} size="xl">{it.name}</Heading>
        {description !== 'hide' && it.description.length ? <div style={{ maxWidth: '52ch', marginTop: 14 }}><RichText value={it.description} /></div> : null}
        {it.children.length && it.count !== 0 ? <nav aria-label={t('collection.subcategories')}><ul>{it.children.map((c) => <li key={c.url}><a href={c.url}>{c.name}</a></li>)}</ul></nav> : null}
      </Container>
    </section>
  );
}
