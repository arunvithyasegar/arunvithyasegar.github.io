import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { feeds } from '@/data/hackerNews';
import HackerNewsInsights from '../HackerNewsInsights';

afterEach(() => {
  vi.unstubAllGlobals();
  window.history.replaceState(null, '', '/');
});

const snapshot = {
  fetchedAt: '2026-12-30T15:00:00Z',
  feeds: { topstories: [41], showstories: [42], askstories: [41] },
  stories: [
    { id: 41, title: 'Top discussion', lastSeen: '2026-12-30T15:00:00Z' },
    {
      id: 42,
      title: 'Startup demo',
      lastSeen: '2026-12-30T15:00:00Z',
      score: 0,
      comments: 3,
      url: 'https://example.com/demo',
    },
  ],
};

describe('Hacker News insight lens', () => {
  it('loads one snapshot, changes lenses locally, and opens individual story previews', async () => {
    const request = vi
      .fn()
      .mockResolvedValue({ ok: true, json: async () => snapshot });
    vi.stubGlobal('fetch', request);
    render(<HackerNewsInsights feeds={feeds} />);
    await screen.findByRole('link', { name: 'Top discussion' });
    fireEvent.change(screen.getByRole('combobox', { name: 'Insight lens' }), {
      target: { value: 'showstories' },
    });
    const story = await screen.findByRole('link', { name: 'Startup demo' });
    expect(story).toHaveAttribute('href', '?hn=42#hacker-news-insights');
    fireEvent.change(screen.getByRole('combobox', { name: 'Insight lens' }), {
      target: { value: 'archive' },
    });
    fireEvent.change(
      screen.getByRole('searchbox', { name: 'Search saved headlines' }),
      { target: { value: 'demo' } },
    );
    expect(
      screen.getByRole('link', { name: 'Startup demo' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: 'Top discussion' }),
    ).not.toBeInTheDocument();
    expect(request).toHaveBeenCalledTimes(1);
  });
  it('loads an individual story preview from its shareable URL', async () => {
    window.history.replaceState(null, '', '/?hn=42#hacker-news-insights');
    const request = vi
      .fn()
      .mockResolvedValue({ ok: true, json: async () => snapshot });
    vi.stubGlobal('fetch', request);
    render(<HackerNewsInsights feeds={feeds} />);
    expect(
      await screen.findByRole('article', { name: 'Startup demo' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Read original article/ }),
    ).toHaveAttribute('href', 'https://example.com/demo');
    expect(request).toHaveBeenCalledTimes(1);
  });
  it('keeps the source link when a snapshot fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Offline')));
    render(<HackerNewsInsights feeds={feeds} />);
    await screen.findByText('News unavailable. Open the source or reload.');
    expect(
      screen.getByRole('link', { name: 'Check for updates' }),
    ).toHaveAttribute('href', '?#hacker-news-insights');
  });
});
