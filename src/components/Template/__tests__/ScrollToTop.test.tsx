import { cleanup, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ScrollToTop from '../ScrollToTop';

const state = vi.hoisted(() => ({ pathname: '/' }));
vi.mock('next/navigation', () => ({ usePathname: () => state.pathname }));

beforeEach(() => {
  state.pathname = '/startup-ecosystem/';
  window.history.replaceState({}, '', state.pathname);
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  window.history.replaceState({}, '', '/');
});

describe('site-wide route scrolling', () => {
  it('does not override initial visits to deep links', () => {
    state.pathname = '/startup-ecosystem/founder-resources/';
    window.history.replaceState({}, '', `${state.pathname}#growth`);
    render(<ScrollToTop />);
    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it('preserves anchor scrolling when switching pages with a destination fragment', () => {
    const { rerender } = render(<ScrollToTop />);
    state.pathname = '/startup-ecosystem/founder-resources/';
    window.history.replaceState({}, '', `${state.pathname}#growth`);
    rerender(<ScrollToTop />);
    expect(window.scrollTo).not.toHaveBeenCalled();

    state.pathname = '/writing/';
    window.history.replaceState({}, '', `${state.pathname}#reading-list`);
    rerender(<ScrollToTop />);
    expect(window.scrollTo).not.toHaveBeenCalled();
  });

  it('still starts ordinary page navigation at the top', () => {
    const { rerender } = render(<ScrollToTop />);
    state.pathname = '/writing/';
    window.history.replaceState({}, '', state.pathname);
    rerender(<ScrollToTop />);
    expect(window.scrollTo).toHaveBeenCalledOnce();
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 0,
      behavior: 'instant',
    });
  });
});
