import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import SectionRail from '../SectionRail';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it('hands navigation over to the footer and restores it on return', () => {
  let notify: IntersectionObserverCallback = () => {};
  const disconnect = vi.fn();
  const observe = vi.fn();
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: IntersectionObserverCallback) {
        notify = callback;
      }
      observe = observe;
      disconnect = disconnect;
    },
  );
  const { unmount } = render(
    <>
      <SectionRail />
      <footer className="site-footer-new" />
    </>,
  );
  expect(
    screen.getByRole('navigation', { name: 'On this page' }),
  ).toBeVisible();
  expect(observe).toHaveBeenCalledWith(document.querySelector('footer'));
  act(() =>
    notify(
      [{ isIntersecting: true } as IntersectionObserverEntry],
      {} as IntersectionObserver,
    ),
  );
  expect(screen.queryByRole('navigation', { name: 'On this page' })).toBeNull();
  act(() =>
    notify(
      [{ isIntersecting: false } as IntersectionObserverEntry],
      {} as IntersectionObserver,
    ),
  );
  expect(
    screen.getByRole('navigation', { name: 'On this page' }),
  ).toBeVisible();
  unmount();
  expect(disconnect).toHaveBeenCalledOnce();
});
