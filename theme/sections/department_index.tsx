import type { CollectionData, SiteInfo, Translate } from 'ui-kit';
import { Container, Heading, Image, sectionColours } from 'ui-kit';

// The departments as an index: each with its photo, when it has one, and the departments inside it. Real categories of
// the store, picked here or its top ones; the page that lists the sellers is never a department.
export const schema = {
  label: 'Departments',
  fields: [
    { id: 'heading', type: 'text', label: 'Heading', default: 'Departments' },
    { id: 'collections', type: 'collection_list', label: 'Departments', max: 16, default: { from: 'top', limit: 8 } },
    { id: 'sellers_slug', type: 'text', label: 'Sellers page', help: 'The category that lists the sellers, left out here.', default: 'sellers' },
    { id: 'columns', type: 'select', label: 'Columns', options: ['4', '3', '5'], default: '4' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
& .fl-index { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); margin: 0; padding: 0; list-style: none; gap: 1px; }
& .fl-index > li { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) 104px; gap: 12px; min-height: 104px; background: var(--uk-color-bg); outline: 1px solid var(--uk-color-line-strong); }
& .fl-index > li:not(:has(i)) { grid-template-columns: minmax(0, 1fr); }
& .fl-index > li:hover { background: var(--uk-color-muted-bg); }
& .fl-index > li > div { padding: 14px 0 14px 16px; align-self: center; }
& .fl-dept { margin: 0; font: 700 22px/1.12 var(--uk-font-heading); }
& .fl-index a { color: inherit; text-decoration: none; }
& .fl-dept a::after { content: ""; position: absolute; inset: 0; }
& .fl-index a:hover { text-decoration: underline; text-underline-offset: 4px; }
& .fl-dept a:focus-visible { outline: 0; }
& .fl-dept a:focus-visible::after { outline: 3px solid var(--uk-color-ink); outline-offset: -3px; }
& .fl-index ul { margin: 5px 0 0; padding: 0; list-style: none; font-size: 15px; line-height: 1.5; color: var(--uk-color-text-muted); }
& .fl-index ul li { display: inline; }
& .fl-index ul li:not(:last-child)::after { content: ", "; }
& .fl-index ul a { position: relative; z-index: 1; padding: 4px 0; }
& .fl-index i { position: relative; display: block; min-height: 100%; background: var(--uk-color-tile); overflow: hidden; }
& .fl-index img { width: 100%; height: 100%; position: absolute; inset: 0; object-fit: cover; background: none; mix-blend-mode: multiply; }
@media (max-width: 1100px) { & .fl-index { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 600px) {
  & .fl-index { margin: 0 calc(-1 * var(--uk-gutter)); }
  & .fl-index > li { grid-template-columns: minmax(0, 1fr) 64px; gap: 8px; min-height: 68px; }
  & .fl-index > li > div { padding: 10px 0 10px 12px; }
  & .fl-dept { font-size: 19px; }
  & .fl-index ul { display: none; }
}
`;

type Props = { t: Translate; site?: SiteInfo; heading?: string; collections?: CollectionData[] | null; sellers_slug?: string; columns?: string; background_colour?: string; text_colour?: string };

export default function DepartmentIndex({ t, site, heading, collections, sellers_slug = 'sellers', columns, ...colours }: Props) {
  const list = (Array.isArray(collections) ? collections : []).filter((c) => c?.name && c.slug !== sellers_slug);
  if (!list.length) return null;
  const own = site?.page.path === '/categories';
  return (
    <section style={{ padding: 'var(--uk-section-sm) 0', ...sectionColours(colours) }} aria-label={heading ? undefined : t('market.departments')}>
      <Container>
        {heading ? <div style={{ marginBottom: 18 }}><Heading level={own ? 1 : 2} size={own ? 'xl' : 'lg'}>{heading}</Heading></div> : null}
        <ul className="fl-index" style={{ '--n': Number(columns) || 4 } as Record<string, number>}>
          {list.map((c) => (
            <li key={c.slug}>
              <div>
                {own ? <h2 className="fl-dept"><a href={c.url}>{c.name}</a></h2> : <h3 className="fl-dept"><a href={c.url}>{c.name}</a></h3>}
                {c.children.length ? <ul>{c.children.slice(0, 4).map((x) => <li key={x.url}><a href={x.url}>{x.name}</a></li>)}</ul> : null}
              </div>
              {c.image ? <i><Image image={c.image} alt="" sizes="130px" /></i> : null}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
