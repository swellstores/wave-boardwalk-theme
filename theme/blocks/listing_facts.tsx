import type { SectionContext } from 'ui-kit';
import { sectionProduct } from 'ui-kit';

// What the listing says about the product (its attributes) a line each. The
// seller is not repeated here: the buy box says who that is.
export const schema = { label: 'Facts', icon: 'list', fields: [{ id: 'heading', type: 'text', label: 'Heading', default: 'Details' }] } as const;

type Props = { section?: SectionContext; heading?: string };

export default function ListingFacts({ section, heading }: Props) {
  const facts = (sectionProduct(section)?.attributes ?? []).filter((a) => a.id !== 'sold_by' && a.values.length);
  if (!facts.length) return null;
  return (
    <div>
      {heading ? <h2 style={{ margin: 0, font: '500 15px/1.5 var(--uk-font-body)', letterSpacing: 0 }}>{heading}</h2> : null}
      <dl style={{ margin: 0 }}>
        {facts.map((a) => (
          <div key={a.id} style={{ display: 'flex', flexWrap: 'wrap', gap: '0 6px' }}>
            <dt style={{ color: 'var(--uk-color-text-muted)' }}>{a.name}</dt>
            <dd style={{ margin: 0, overflowWrap: 'anywhere' }}>{a.values.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
