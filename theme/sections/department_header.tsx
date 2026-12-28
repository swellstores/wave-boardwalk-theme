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
& .fl-dept { padding: 16px 0 26px; }
& .fl-dept .uk-heading { margin: 10px 0 0; }
& .fl-dept ul { display: flex; flex-wrap: wrap; gap: 8px; margin: 18px 0 0; padding: 0; list-style: none; }
& .fl-dept ul a { display: inline-flex; align-items: center; min-height: 38px; padding: 4px 14px; border: 1px solid var(--uk-color-outline); font-weight: 600; font-size: 16px; text-decoration: none; }
& .fl-dept ul a:hover { background: var(--uk-color-ink); border-color: var(--uk-color-ink); color: var(--uk-color-bg); }
@media (max-width: 600px) { & .fl-dept ul { flex-wrap: nowrap; overflow-x: auto; margin-inline: calc(-1 * var(--uk-gutter)); padding: 3px var(--uk-gutter); scrollbar-width: none; } & .fl-dept li { flex: none; } }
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
        {description !== 'hide' && it.description.length ? <div style={{ maxWidth: 720, marginTop: 10, color: 'var(--uk-color-text-muted)' }}><RichText value={it.description} /></div> : null}
        {it.children.length && it.count !== 0 ? <nav aria-label={t('collection.subcategories')}><ul>{it.children.map((c) => <li key={c.url}><a href={c.url}>{c.name}</a></li>)}</ul></nav> : null}
      </Container>
    </section>
  );
}
