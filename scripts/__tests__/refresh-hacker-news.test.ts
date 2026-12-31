import { describe, expect, it, vi } from 'vitest';
import {
  collectNews,
  MAX_SNAPSHOT_BYTES,
  pruneSnapshot,
} from '../refresh-hacker-news.mjs';

describe('news ingestion', () => {
  it('deduplicates feeds, excludes dead records, and retains recent archive', async () => {
    const now = new Date('2026-12-30T15:00:00Z');
    const fetcher = vi.fn<typeof fetch>(async (input) => {
      const url = String(input);
      if (url.includes('raw.githubusercontent'))
        return Response.json({
          stories: [
            {
              id: 9,
              title: 'Previous story',
              lastSeen: '2026-12-29T15:00:00Z',
            },
            {
              id: 11,
              title: 'Newer archive story',
              lastSeen: '2026-12-30T14:00:00Z',
            },
            {
              id: 10,
              title: 'Expired story',
              lastSeen: '2026-11-01T15:00:00Z',
            },
          ],
        });
      if (!url.includes('/item/')) return Response.json([1, 1, 2, 3]);
      const id = Number(url.match(/item\/(\d+)\.json/)?.[1]);
      return Response.json({
        id,
        title: `Story ${id}`,
        type: 'story',
        dead: id === 2,
        url: 'javascript:alert(1)',
      });
    });
    const data = await collectNews(fetcher, now);
    expect(data.feeds.topstories).toEqual([1, 3]);
    expect(data.stories.map((story: { id: number }) => story.id)).toEqual([
      1, 3, 11, 9,
    ]);
    expect(data.stories[0].url).toBeUndefined();
    expect(fetcher).toHaveBeenCalledTimes(7);
  });
  it('prunes oldest non-feed records by actual UTF-8 size', () => {
    const current = { id: 1, title: 'Current story' };
    const newer = { id: 2, title: 'Newer archive 🌱' };
    const older = { id: 3, title: 'Older archive' };
    const snapshot = {
      fetchedAt: '2026-12-30T15:00:00Z',
      feeds: { topstories: [1], showstories: [1], askstories: [1] },
      stories: [current, newer, older],
    };
    const expected = { ...snapshot, stories: [current, newer] };
    const cap = Buffer.byteLength(
      `${JSON.stringify(expected, null, 2)}\n`,
    );
    expect(pruneSnapshot(snapshot, cap)).toEqual(expected);
    expect(snapshot.stories).toHaveLength(3);
    expect(MAX_SNAPSHOT_BYTES).toBe(500_000);
    expect(() => pruneSnapshot(snapshot, 1)).toThrow('Current feeds exceed');
  });
  it('fails closed when a feed is unavailable', async () => {
    const fetcher = vi.fn<typeof fetch>(async (input) =>
      String(input).includes('raw.githubusercontent')
        ? new Response(null, { status: 404 })
        : new Response(null, { status: 503 }),
    );
    await expect(collectNews(fetcher)).rejects.toThrow(
      'News source unavailable',
    );
  });
});
