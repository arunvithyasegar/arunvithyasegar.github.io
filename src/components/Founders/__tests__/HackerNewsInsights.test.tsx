import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import HackerNewsInsights from '../HackerNewsInsights';

afterEach(() => vi.unstubAllGlobals());

describe('Hacker News insight lens', () => {
  it('loads only on request and links public discussions', async () => {
    const request = vi
      .fn()
      .mockResolvedValueOnce({ ok: true, json: async () => [42] })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          id: 42,
          type: 'story',
          title: 'A startup demo',
          score: 0,
          descendants: 3,
        }),
      });
    vi.stubGlobal('fetch', request);
    render(<HackerNewsInsights />);
    expect(request).not.toHaveBeenCalled();
    fireEvent.change(screen.getByRole('combobox', { name: 'Insight lens' }), {
      target: { value: 'showstories' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Load latest insights' }));
    const story = await screen.findByRole('link', { name: 'A startup demo' });
    expect(story).toHaveAttribute('href', 'https://news.ycombinator.com/item?id=42');
    expect(story).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.getByText('0 points · 3 comments')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Loaded 1 stories.');
    expect(request.mock.calls[0][0]).toContain('/showstories.json');
    request.mockRejectedValueOnce(new Error('Offline'));
    fireEvent.click(screen.getByRole('button', { name: 'Load latest insights' }));
    await screen.findByText(
      'Could not refresh. Showing the last successful results.',
    );
    expect(story).toBeInTheDocument();
  });

  it('shows a retryable empty state when the source fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Offline')));
    render(<HackerNewsInsights />);
    fireEvent.click(screen.getByRole('button', { name: 'Load latest insights' }));
    await screen.findByText(
      'Could not load Hacker News. Try again or open the source.',
    );
    expect(screen.getByRole('button', { name: 'Load latest insights' })).toBeEnabled();
  });
});
