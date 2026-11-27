import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import Field from './Field.jsx';

describe('Field', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders a red star when required is true', () => {
    render(
      <Field label="Person Name" required>
        <input type="text" />
      </Field>
    );

    const star = screen.getByText('*');
    expect(star).toBeTruthy();
    expect(star.className).toContain('text-[var(--color-danger)]');
  });

  it('does not render a star when required is false', () => {
    render(
      <Field label="Alternate Mobile">
        <input type="text" />
      </Field>
    );

    expect(screen.queryByText('*')).toBeNull();
  });
});
