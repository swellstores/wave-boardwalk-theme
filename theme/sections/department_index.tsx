import type { CollectionData, SiteInfo, Translate } from 'ui-kit';
import { Container, Heading, Image, sectionColours } from 'ui-kit';

// The departments as photos with their names under them. Real categories of the store, picked here or its top ones; the
// page that lists the sellers is never a department. When none has a photo, they are names on ruled lines.
export const schema = {
  label: 'Departments',
  fields: [
    { id: 'heading', type: 'text', label: 'Heading', default: 'Departments' },
    { id: 'collections', type: 'collection_list', label: 'Departments', max: 16, default: { from: 'top', limit: 5 } },
    { id: 'sellers_slug', type: 'text', label: 'Sellers page', help: 'The category that lists the sellers, left out here.', default: 'sellers' },
    { id: 'columns', type: 'select', label: 'Columns', options: ['5', '4', '3'], default: '5' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
& .fl-index { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 40px 16px; margin: 0; padding: 0; list-style: none; }
& .fl-index > li { position: relative; }
& .fl-pic { position: relative; aspect-ratio: 3 / 4; margin-bottom: 12px; background: var(--uk-color-tile); overflow: hidden; }
& .fl-pic > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; background: none; }
& .fl-dept { margin: 0; font: 500 15px/1.5 var(--uk-font-body); letter-spacing: 0; }
& .fl-index a { color: inherit; text-decoration: none; }
& .fl-dept a::after { content: ""; position: absolute; inset: 0; }
& .fl-index a:hover, & .fl-index > li:hover .fl-dept a { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; }
& .fl-dept a:focus-visible { outline: 0; }
& .fl-dept a:focus-visible::after { outline: 2px solid var(--uk-color-ink); outline-offset: 2px; }
& .fl-index ul { margin: 0; padding: 0; list-style: none; color: var(--uk-color-text-muted); }
& .fl-index ul a { position: relative; z-index: 1; }
& .fl-names { display: block; border-top: 1px solid var(--uk-color-ink); }
& .fl-names > li { padding: 9px 0 10px; border-bottom: 1px solid var(--uk-color-line); }
& .fl-names .fl-dept { font: 400 29px/1.2 var(--uk-font-heading); letter-spacing: -.022em; }
@media (max-width: 900px) {
  & .fl-index:not(.fl-names) { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 8px; }
  & .fl-index:not(.fl-names) > li:first-child:nth-last-child(odd) { grid-column: 1 / -1; }
  & .fl-index > li:first-child:nth-last-child(odd) .fl-pic { aspect-ratio: 5 / 4; }
}
`;

type Props = { t: Translate; site?: SiteInfo; heading?: string; collections?: CollectionData[] | null; sellers_slug?: string; columns?: string; background_colour?: string; text_colour?: string };

export default function DepartmentIndex({ t, site, heading, collections, sellers_slug = 'sellers', columns, ...colours }: Props) {
  const list = (Array.isArray(collections) ? collections : []).filter((c) => c?.name && c.slug !== sellers_slug);
  if (!list.length) return null;
  const own = site?.page.path === '/categories';
  const pics = list.some((c) => c.image);
  // a row that isn't full widens its photos instead of leaving a hole
  const n = Math.min(Number(columns) || 5, Math.max(2, list.length));
  return (
    <section style={{ padding: own ? '56px 0 var(--uk-section-md)' : 'var(--uk-section-lg) 0 0', ...sectionColours(colours) }} aria-label={heading ? undefined : t('market.departments')}>
      <Container>
        {heading ? <div style={{ marginBottom: 24 }}><Heading level={own ? 1 : 2} size={own ? 'xl' : 'lg'}>{heading}</Heading></div> : null}
        <ul className={pics ? 'fl-index' : 'fl-index fl-names'} style={{ '--n': n } as Record<string, number>}>
          {list.map((c) => {
            const name = <a href={c.url}>{c.name}</a>;
            return (
              <li key={c.slug}>
                {pics ? <div className="fl-pic">{c.image ? <Image image={c.image} alt="" sizes={`(max-width: 900px) 50vw, ${Math.round(100 / n)}vw`} /> : null}</div> : null}
                {own || !heading ? <h2 className="fl-dept">{name}</h2> : <h3 className="fl-dept">{name}</h3>}
                {own && c.children.length ? <ul>{c.children.map((x) => <li key={x.url}><a href={x.url}>{x.name}</a></li>)}</ul> : null}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
