import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import profile from '@/data/profile.json';
import CopyEmail from '../CopyEmail';

describe('CopyEmail', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it.each([
    { result: 'success', message: 'Copied!' },
    { result: 'denial', message: 'Select the address to copy it' },
  ])(
    'reports clipboard $result and restores the action',
    async ({ result, message }) => {
      vi.useFakeTimers();
      const writeText = vi.fn<Clipboard['writeText']>();
      if (result === 'success') {
        writeText.mockResolvedValue(undefined);
      } else {
        writeText.mockRejectedValue(
          new DOMException('Denied', 'NotAllowedError'),
        );
      }
      vi.stubGlobal('navigator', { clipboard: { writeText } });

      render(<CopyEmail />);
      const button = screen.getByRole('button', { name: 'Copy email' });
      await act(async () => {
        fireEvent.click(button);
      });

      expect(writeText).toHaveBeenCalledExactlyOnceWith(profile.email);
      expect(button).toHaveAccessibleName(message);

      act(() => {
        vi.advanceTimersByTime(3500);
      });
      expect(button).toHaveAccessibleName('Copy email');
    },
  );
});
