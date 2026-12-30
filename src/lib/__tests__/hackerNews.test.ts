import { afterEach, describe, expect, it, vi } from 'vitest';
import { discussionUrl, loadHackerNews } from '../hackerNews';

afterEach(() => vi.unstubAllGlobals());

const json = (value: unknown) => ({
  ok: true,
  json: async () => value,
});

describe('Hacker News source', () => {
  it('bounds requests and skips invalid or non-story data', async () => {
    const ids = Array.from({ length: 20 }, (_, i) => i + 1);
    const request = vi.fn(async (url: string) => {
      if (url.endsWith('topstories.json')) {
        return json([0, '1', -5, 1, 1, ...ids]);
      }
      const id = Number(url.match(/item\/(\d+)\.json$/)?.[1]);
      if (id === 1) return json({ id, type: 'job', title: 'Job' });
      if (id === 2) return json({ id, type: 'story', dead: true });
      if (id === 3) throw new Error('Unavailable item');
      return json({
        id,
        type: 'story',
        title: `Story ${id}`,
        score: 0,
        descendants: 2,
        url: 'javascript:alert(1)',
      });
    });
    vi.stubGlobal('fetch', request);
    const signal = new AbortController().signal;
    const stories = await loadHackerNews('topstories', signal);
    expect(stories.map((story) => story.id)).toEqual([4, 5, 6, 7, 8, 9]);
    expect(stories[0]).toEqual({
      id: 4,
      title: 'Story 4',
      score: 0,
      comments: 2,
    });
    expect(request).toHaveBeenCalledTimes(13);
    expect(request).toHaveBeenNthCalledWith(
      1,
      'https://hacker-news.firebaseio.com/v0/topstories.json',
      { signal, credentials: 'omit', referrerPolicy: 'no-referrer' },
    );
    expect(discussionUrl(4)).toBe('https://news.ycombinator.com/item?id=4');
  });

  it('rejects malformed list data instead of inventing stories', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(json(null)));
    await expect(
      loadHackerNews('showstories', new AbortController().signal),
    ).rejects.toThrow('Unexpected Hacker News response');
  });
});
