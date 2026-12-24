import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { Field } from '@/components/ui';

const render = (props: { hint?: string; error?: string[] }) =>
  renderToStaticMarkup(
    Field({
      label: 'Maximum players',
      htmlFor: 'max',
      ...props,
      children: createElement('input', { id: 'max' }),
    }),
  );

describe('Field', () => {
  it('connects both the hint and the error to the control, and marks it invalid', () => {
    const html = render({ hint: 'Up to 99', error: ['Cannot be lower than the minimum'] });

    expect(html).toContain('aria-describedby="max-hint max-error"');
    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain('id="max-hint"');
    expect(html).toContain('id="max-error"');
  });

  it('connects a hint on its own without calling the control invalid', () => {
    const html = render({ hint: 'Up to 99' });

    expect(html).toContain('aria-describedby="max-hint"');
    expect(html).not.toContain('aria-invalid');
  });

  it('adds nothing when there is no hint and no error', () => {
    expect(render({ error: [] })).not.toContain('aria-');
  });
});
