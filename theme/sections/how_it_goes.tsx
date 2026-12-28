import { Container, Heading, sectionColours } from 'ui-kit';

// What happens, one step after another, as a ruled row. For the selling page (apply, set up, list, ship) and for
// telling shoppers how buying from several sellers goes.
export const schema = {
  label: 'Steps',
  fields: [
    { id: 'heading', type: 'text', label: 'Heading', default: 'How it goes' },
    {
      id: 'steps', type: 'list', label: 'Steps', max: 6,
      item: [{ id: 'title', type: 'text', label: 'Title' }, { id: 'text', type: 'textarea', label: 'Text' }],
      default: [
        { title: 'Pay once', text: 'Put anything from any seller in one cart. There is one checkout and one payment.' },
        { title: 'Each seller ships', text: 'An order from three sellers is three parcels, each with its own tracking.' },
        { title: 'Ask a person', text: 'Every listing says who sells it. Ask them anything before you buy, or after.' },
      ],
    },
    { id: 'numbers', type: 'select', label: 'Numbers', options: ['show', 'hide'], default: 'show' },
    { id: 'background_colour', type: 'color', label: 'Background color' },
    { id: 'text_colour', type: 'color', label: 'Text color' },
  ],
} as const;

export const styles = `
& .fl-steps { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); margin: 0; padding: 0; list-style: none; border-top: 2px solid var(--uk-color-ink); }
& .fl-steps > li { padding: 18px 28px 4px 0; }
& .fl-steps > li + li { padding-inline-start: 28px; border-inline-start: 1px solid var(--uk-color-line-strong); }
& .fl-steps b { display: block; font: 800 44px/1 var(--uk-font-heading); }
& .fl-steps .uk-heading { margin: 10px 0 6px; }
& .fl-steps p { margin: 0; max-width: 380px; white-space: pre-line; }
@media (max-width: 860px) {
  & .fl-steps { grid-template-columns: minmax(0, 1fr); }
  & .fl-steps > li, & .fl-steps > li + li { display: grid; grid-template-columns: 44px minmax(0, 1fr); padding: 16px 0; border: 0; border-bottom: 1px solid var(--uk-color-line-strong); }
  & .fl-steps b { grid-row: span 2; font-size: 34px; }
  & .fl-steps .uk-heading { margin: 4px 0; }
  & .fl-steps:not(:has(b)) > li { grid-template-columns: minmax(0, 1fr); }
}
`;

type Props = { heading?: string; steps?: { title?: string; text?: string }[]; numbers?: string; background_colour?: string; text_colour?: string };

export default function HowItGoes({ heading, steps, numbers, ...colours }: Props) {
  const list = (Array.isArray(steps) ? steps : []).filter((s) => s?.title || s?.text);
  if (!list.length) return null;
  return (
    <section style={{ padding: 'var(--uk-section-md) 0', ...sectionColours(colours) }}>
      <Container>
        {heading ? <Heading level={2} size="lg">{heading}</Heading> : null}
        <ol className="fl-steps" style={{ '--n': list.length } as Record<string, number>}>
          {list.map((s, i) => (
            <li key={i}>
              {numbers !== 'hide' ? <b aria-hidden="true">{i + 1}</b> : null}
              {s.title ? <Heading level={heading ? 3 : 2} size="sm">{s.title}</Heading> : null}
              {s.text ? <p>{s.text}</p> : null}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
