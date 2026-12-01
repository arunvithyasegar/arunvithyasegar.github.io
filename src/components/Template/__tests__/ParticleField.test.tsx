import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import ParticleField from '../ParticleField';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function graphics() {
  const mocks = new Map<PropertyKey, ReturnType<typeof vi.fn>>();
  const gpu = new Proxy(
    {},
    {
      get: (_target, name) => {
        if (mocks.has(name)) return mocks.get(name);
        const save = (mock: ReturnType<typeof vi.fn>) => {
          mocks.set(name, mock);
          return mock;
        };
        if (
          [
            'createBuffer',
            'createProgram',
            'createShader',
            'getUniformLocation',
          ].includes(String(name))
        )
          return save(vi.fn(() => ({})));
        if (
          ['getShaderParameter', 'getProgramParameter'].includes(String(name))
        )
          return save(vi.fn(() => true));
        if (name === 'getAttribLocation') return save(vi.fn(() => 0));
        return save(vi.fn());
      },
    },
  ) as WebGLRenderingContext;
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(gpu);
  return gpu;
}

it('keeps the decoration hidden from assistive technology and falls back without WebGL', () => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  const { container } = render(<ParticleField />);
  expect(container.querySelector('canvas')).toHaveAttribute(
    'aria-hidden',
    'true',
  );
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});

it('renders a still field without starting animation when reduced motion is requested', () => {
  graphics();
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
  const frame = vi.spyOn(window, 'requestAnimationFrame');
  render(<ParticleField />);
  expect(frame).not.toHaveBeenCalled();
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});

it('pauses, resumes and releases GPU resources on unmount', () => {
  const gpu = graphics();
  const frame = vi.spyOn(window, 'requestAnimationFrame').mockReturnValue(42);
  const cancel = vi.spyOn(window, 'cancelAnimationFrame');
  const { unmount } = render(<ParticleField />);
  expect(frame).toHaveBeenCalled();
  fireEvent.click(
    screen.getByRole('button', { name: 'Pause background motion' }),
  );
  expect(
    screen.getByRole('button', { name: 'Resume background motion' }),
  ).toHaveAttribute('aria-pressed', 'true');
  expect(cancel).toHaveBeenCalledWith(42);
  frame.mockClear();
  fireEvent.click(
    screen.getByRole('button', { name: 'Resume background motion' }),
  );
  expect(frame).toHaveBeenCalled();
  unmount();
  expect(gpu.deleteBuffer).toHaveBeenCalled();
  expect(gpu.deleteProgram).toHaveBeenCalled();
  expect(gpu.deleteShader).toHaveBeenCalledTimes(2);
});
