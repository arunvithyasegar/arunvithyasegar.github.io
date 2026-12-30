import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  discussionUrl,
  loadHackerNews,
  parseSnapshot,
  safeArticleUrl,
  storyPreviewUrl,
} from '../hackerNews';

afterEach(() => vi.unstubAllGlobals());

const snapshot = {
  fetchedAt: '2026-12-30T15:00:00Z',
  feeds: { topstories: [42], showstories: [42], askstories: [42] },
  stories: [{ id: 42, title: 'A story', lastSeen: '2026-12-30T15:00:00Z' }],
};

describe('GitHub-backed news', () => {
  it('uses a single cached public snapshot across lenses', async () => {
    const request = vi
      .fn()
      .mockResolvedValue({ ok: true, json: async () => snapshot });
    vi.stubGlobal('fetch', request);
    await expect(loadHackerNews(new AbortController().signal)).resolves.toEqual(
      snapshot,
    );
    expect(request).toHaveBeenCalledTimes(1);
    expect(request.mock.calls[0][0]).toContain(
      '/news-data/data/hacker-news.json',
    );
  });
  it('rejects incorrect feed references and unsafe article URLs', () => {
    expect(() =>
      parseSnapshot({
        ...snapshot,
        feeds: { ...snapshot.feeds, askstories: [99] },
      }),
    ).toThrow('Invalid news feed');
    expect(safeArticleUrl('javascript:alert(1)')).toBeUndefined();
    expect(safeArticleUrl('https://user:secret@example.com/a')).toBeUndefined();
    expect(safeArticleUrl('https://example.com/article')).toBe(
      'https://example.com/article',
    );
    expect(discussionUrl(42)).toBe('https://news.ycombinator.com/item?id=42');
    expect(storyPreviewUrl(42)).toBe('?hn=42#hacker-news-insights');
  });
});
