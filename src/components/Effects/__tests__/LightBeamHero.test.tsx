import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import LightBeamHero from '../LightBeamHero';

const { animate, controls } = vi.hoisted(() => ({
  animate: vi.fn(),
  controls: [] as {
    stop: ReturnType<typeof vi.fn>;
    pause: ReturnType<typeof vi.fn>;
    play: ReturnType<typeof vi.fn>;
    state: string;
  }[],
}));
vi.mock('motion/react', () => ({
  useAnimateMini: () => [useRef(null), animate],
}));
const nativeAnimate = Object.getOwnPropertyDescriptor(
  Element.prototype,
  'animate',
);
beforeEach(() => {
  Object.defineProperty(Element.prototype, 'animate', {
    configurable: true,
    value: vi.fn(),
  });
  controls.length = 0;
  animate.mockReset().mockImplementation(() => {
    const control = {
      stop: vi.fn(),
      pause: vi.fn(),
      play: vi.fn(),
      state: 'running',
    };
    controls.push(control);
    return control;
  });
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  if (nativeAnimate)
    Object.defineProperty(Element.prototype, 'animate', nativeAnimate);
  else Reflect.deleteProperty(Element.prototype, 'animate');
});
const hero = (
  <LightBeamHero labelId="title" aside={<p>Actual work scope</p>}>
    <h1 id="title">Portfolio headline</h1>
    <a href="/projects/">Work</a>
  </LightBeamHero>
);

it('opens over 1.2 seconds and uses only opacity and transform keyframes', () => {
  render(hero);
  expect(animate).toHaveBeenCalledWith(
    '[data-beam-part="cone"]',
    { transform: 'scaleY(1)' },
    expect.objectContaining({ duration: 1.2 }),
  );
  for (const [, frames] of animate.mock.calls)
    expect(
      Object.keys(frames).every((key) =>
        ['opacity', 'transform'].includes(key),
      ),
    ).toBe(true);
  expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute(
    'href',
    '/projects/',
  );
});
it('interrupts rapid retargets instead of accumulating active openings', () => {
  render(hero);
  const first = controls[0];
  fireEvent.click(screen.getByRole('button', { name: 'Narrow light' }));
  expect(first.stop).toHaveBeenCalled();
  const second = controls.at(-1)!;
  fireEvent.click(screen.getByRole('button', { name: 'Open light' }));
  expect(second.stop).toHaveBeenCalled();
  expect(animate.mock.calls.at(-1)?.[1]).toEqual({ transform: 'scaleY(1)' });
  fireEvent.click(screen.getByRole('button', { name: 'Pause glow' }));
  expect(controls[4].pause).toHaveBeenCalled();
});
it('renders static readable content and no motion controls with reduced motion', () => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
  render(hero);
  expect(animate).not.toHaveBeenCalled();
  expect(
    screen.getByRole('heading', { name: 'Portfolio headline' }),
  ).toBeVisible();
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});

it('falls back without hiding content when the native animation API is missing', () => {
  Reflect.deleteProperty(Element.prototype, 'animate');
  render(hero);
  expect(animate).not.toHaveBeenCalled();
  expect(
    screen.getByRole('heading', { name: 'Portfolio headline' }),
  ).toBeVisible();
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});
it('keeps a paused glow paused after tab visibility changes', () => {
  const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(false);
  render(hero);
  fireEvent.click(screen.getByRole('button', { name: 'Pause glow' }));
  const glow = controls[4];
  glow.play.mockClear();
  const completedCopy = controls[1];
  completedCopy.state = 'finished';
  completedCopy.play.mockClear();
  hidden.mockReturnValue(true);
  fireEvent(document, new Event('visibilitychange'));
  hidden.mockReturnValue(false);
  fireEvent(document, new Event('visibilitychange'));
  expect(glow.play).not.toHaveBeenCalled();
  expect(completedCopy.play).not.toHaveBeenCalled();
});
