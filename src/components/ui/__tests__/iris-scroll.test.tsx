import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { IrisScroll } from '../iris-scroll';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});
const example = (
  <IrisScroll
    text="My professional background"
    labelId="background-title"
    image={{ src: '/images/arun.webp', alt: 'Arun Vithyasegar' }}
  >
    <p>Background details</p>
    <a href="/about/">Read my background</a>
  </IrisScroll>
);
const media = (reduced: boolean) =>
  vi.fn((query: string) => ({
    matches: reduced && query.includes('reduced-motion'),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));

it('keeps the real content and portrait accessible with reduced motion', () => {
  vi.stubGlobal('matchMedia', media(true));
  const raf = vi.spyOn(window, 'requestAnimationFrame');
  render(example);
  expect(
    screen.getByRole('heading', { name: 'My professional background' }),
  ).toBeVisible();
  expect(screen.getByRole('img', { name: 'Arun Vithyasegar' })).toBeVisible();
  expect(
    screen.getByRole('link', { name: 'Read my background' }),
  ).toBeVisible();
  expect(
    screen.queryByRole('button', { name: 'Use static view' }),
  ).not.toBeInTheDocument();
  expect(raf).not.toHaveBeenCalled();
});

it('does not pin or hide content on small screens', () => {
  vi.stubGlobal('innerWidth', 390);
  vi.stubGlobal('matchMedia', media(false));
  render(example);
  expect(
    screen.getByRole('link', { name: 'Read my background' }),
  ).toBeVisible();
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});

function enhancedSetup() {
  let top = 400;
  let now = performance.now();
  let sequence = 0;
  const queued = new Map<number, FrameRequestCallback>();
  vi.stubGlobal('innerWidth', 1200);
  vi.stubGlobal('innerHeight', 800);
  vi.stubGlobal('matchMedia', media(false));
  vi.stubGlobal('CSS', { supports: () => true });
  vi.stubGlobal(
    'requestAnimationFrame',
    vi.fn((callback: FrameRequestCallback) => {
      const id = ++sequence;
      queued.set(id, callback);
      return id;
    }),
  );
  vi.stubGlobal(
    'cancelAnimationFrame',
    vi.fn((id: number) => queued.delete(id)),
  );
  const disconnect = vi.fn();
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(private callback: IntersectionObserverCallback) {}
      observe() {
        this.callback(
          [{ isIntersecting: true } as IntersectionObserverEntry],
          this as unknown as IntersectionObserver,
        );
      }
      disconnect = disconnect;
    },
  );
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect = disconnect;
    },
  );
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
    function (this: HTMLElement) {
      const box =
        this.tagName === 'SECTION'
          ? { top, left: 0, width: 1100, height: 1300 }
          : this.tagName === 'SPAN'
            ? { top: 340, left: 360, width: 40, height: 40 }
            : { top: 64, left: 0, width: 1100, height: 736 };
      return {
        ...box,
        bottom: box.top + box.height,
        right: box.left + box.width,
        x: box.left,
        y: box.top,
        toJSON: () => box,
      };
    },
  );
  return {
    disconnect,
    queued,
    scrollTo(value: number) {
      top = value;
      fireEvent.scroll(window);
    },
    flush() {
      for (let i = 0; i < 120 && queued.size; i++) {
        const callbacks = [...queued.values()];
        queued.clear();
        now += 16;
        callbacks.forEach((callback) => callback(now));
      }
    },
  };
}

it('makes revealed links available and offers an immediate static bypass', () => {
  const animation = enhancedSetup();
  const view = render(example);
  animation.flush();
  expect(
    screen.queryByRole('link', { name: 'Read my background' }),
  ).not.toBeInTheDocument();
  animation.scrollTo(-1400);
  // Render mutations from the animation do not queue React transitions.
  animation.flush();
  expect(
    screen.getByRole('link', { name: 'Read my background' }),
  ).toBeVisible();
  expect(animation.queued.size).toBe(0);
  fireEvent.click(screen.getByRole('button', { name: 'Use static view' }));
  expect(
    screen.getByRole('link', { name: 'Read my background' }),
  ).toBeVisible();
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: 'My professional background' }),
  ).toHaveFocus();
  view.unmount();
  expect(animation.disconnect).toHaveBeenCalled();
  expect(animation.queued.size).toBe(0);
});
