import type { SectionContext } from 'ui-kit';
import { sectionProduct } from 'ui-kit';

// What the listing says about the product (its attributes) as a ruled table, easy to run an eye down and compare. The
// seller is not repeated here: the buy box says who that is.
export const schema = { label: 'Facts', icon: 'list', fields: [{ id: 'heading', type: 'text', label: 'Heading', default: 'Details' }] } as const;

type Props = { section?: SectionContext; heading?: string };

export default function ListingFacts({ section, heading }: Props) {
  const facts = (sectionProduct(section)?.attributes ?? []).filter((a) => a.id !== 'sold_by' && a.values.length);
  if (!facts.length) return null;
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', borderBottom: '1px solid var(--uk-color-line)', fontSize: 16, lineHeight: 1.35 }}>
      {heading ? <caption style={{ paddingBottom: 8, textAlign: 'start', fontFamily: 'var(--uk-font-heading)', fontSize: 21, fontWeight: 700 }}>{heading}</caption> : null}
      <tbody>
        {facts.map((a) => (
          <tr key={a.id}>
            <th scope="row" style={{ width: '38%', padding: '9px 16px 9px 0', borderTop: '1px solid var(--uk-color-line)', textAlign: 'start', verticalAlign: 'top', fontWeight: 400, color: 'var(--uk-color-text-muted)' }}>{a.name}</th>
            <td style={{ padding: '9px 0', borderTop: '1px solid var(--uk-color-line)', verticalAlign: 'top', fontWeight: 600, overflowWrap: 'anywhere' }}>{a.values.join(', ')}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
