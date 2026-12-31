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
it('links to the independent external roadmap without replacing local exercises', () => {
  render(<AiSkillTree />);
  expect(
    screen.getByRole('link', { name: 'AI Skill Tree 2027' }).getAttribute('href'),
  ).toBe('https://aiskilltree.xyz/');
  expect(screen.getByText(/External learning resource/)).toBeTruthy();
  expect(screen.getByText('0 of 10 complete')).toBeTruthy();
  expect(screen.getAllByRole('checkbox', { hidden: true })).toHaveLength(10);
});
it('restores completed skills after remount and allows undo', () => {
  const { unmount } = render(<AiSkillTree />);
  toggleBrief();
  expect(screen.getByText('1 of 10 complete')).toBeTruthy();
  expect(window.localStorage.getItem('founder-ai-skills-v1')).toBe('["brief"]');
  unmount();
  render(<AiSkillTree />);
  expect(screen.getByText('1 of 10 complete')).toBeTruthy();
  toggleBrief();
  expect(screen.getByText('0 of 10 complete')).toBeTruthy();
});
it('keeps exercises usable with storage blocked', () => {
  // Replace the window accessor, rather than mocking methods on jsdom's
  // Storage proxy (which can leave own properties behind across tests).
  const original = Object.getOwnPropertyDescriptor(window, 'localStorage');
  if (!original) throw new Error('localStorage accessor not found');
  Object.defineProperty(window, 'localStorage', {
    configurable: true,
    value: {
      getItem: () => null,
      setItem: () => {
        throw new Error('blocked');
      },
    },
  });
  try {
    render(<AiSkillTree />);
    toggleBrief();
    expect(screen.getByText(/Storage unavailable/)).toBeTruthy();
    expect(screen.getByText('1 of 10 complete')).toBeTruthy();
  } finally {
    Object.defineProperty(window, 'localStorage', original);
  }
});
