import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import AiSkillTree from '../AiSkillTree';

afterEach(() => {
  vi.restoreAllMocks();
  window.localStorage.clear();
});
function toggleBrief() {
  fireEvent.click(
    screen.getByText(/Write a safe AI brief/, { selector: 'summary' }),
  );
  fireEvent.click(screen.getByRole('checkbox', { name: /safe AI brief/ }));
}
it('restores completed skills after remount and allows undo', () => {
  const { unmount } = render(<AiSkillTree />);
  toggleBrief();
  expect(screen.getByText('1 of 10 complete')).toBeTruthy();
  unmount();
  render(<AiSkillTree />);
  expect(screen.getByText('1 of 10 complete')).toBeTruthy();
  toggleBrief();
  expect(screen.getByText('0 of 10 complete')).toBeTruthy();
});
it('keeps exercises usable with storage blocked', () => {
  vi.spyOn(window.localStorage, 'setItem').mockImplementation(() => {
    throw new Error('blocked');
  });
  render(<AiSkillTree />);
  toggleBrief();
  expect(screen.getByText(/Storage unavailable/)).toBeTruthy();
  expect(screen.getByText('1 of 10 complete')).toBeTruthy();
});
