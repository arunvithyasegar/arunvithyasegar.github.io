import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import lectures from '@/data/startupSchool.json';
import StartupSchool from './StartupSchool';

it('loads one video on demand and seeks to chapter and custom times', () => {
  const { container } = render(<StartupSchool lectures={lectures} />);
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

it('keeps completion across visits and finds topics in chapter titles', () => {
  const first = render(<StartupSchool lectures={lectures} />);
  fireEvent.click(
    first.container.querySelector('input[type=checkbox]') as HTMLInputElement,
  );
  first.unmount();
  const second = render(<StartupSchool lectures={lectures} />);
  expect(screen.getByText('1 of 19 completed')).toBeTruthy();
  fireEvent.change(screen.getByRole('searchbox'), {
    target: { value: 'Wufoo' },
  });
  expect(second.container.querySelectorAll('details')).toHaveLength(1);
  fireEvent.click(screen.getByText('Clear search'));
  expect(second.container.querySelectorAll('details')).toHaveLength(19);
  localStorage.removeItem('yc-completed-v1');
});
