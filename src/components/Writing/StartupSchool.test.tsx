import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import StartupSchool from './StartupSchool';

it('loads one video on demand and seeks to chapter and custom times', () => {
  const { container } = render(<StartupSchool />);
  const sessions = container.querySelectorAll('details');
  expect(sessions).toHaveLength(19);
  expect(container.querySelector('iframe')).toBeNull();
  fireEvent.click(screen.getByText('01:25'));
  expect(container.querySelector('iframe')?.src).toContain(
    'DOtCl5PU8F0?start=85&',
  );
  const form = container.querySelectorAll('form').item(1);
  fireEvent.change(form.elements.namedItem('time') as HTMLInputElement, {
    target: { value: '04:30' },
  });
  fireEvent.submit(form);
  expect(container.querySelectorAll('iframe')).toHaveLength(1);
  expect(container.querySelector('iframe')?.src).toContain(
    '9NhEBVPlJs4?start=270&',
  );
});
