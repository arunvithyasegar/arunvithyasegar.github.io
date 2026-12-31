import { appendFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const API = 'https://hacker-news.firebaseio.com/v0';
const RAW =
  'https://raw.githubusercontent.com/arunvithyasegar/arunvithyasegar.github.io/news-data/data/hacker-news.json';
const FEEDS = ['topstories', 'showstories', 'askstories'];
const MAX_ARCHIVE = 300;
// Far below the owner's 100 MB data ceiling and the Actions output limit.
export const MAX_SNAPSHOT_BYTES = 500_000;

export function pruneSnapshot(snapshot, maxBytes = MAX_SNAPSHOT_BYTES) {
  const currentIds = new Set(Object.values(snapshot.feeds).flat());
  const stories = [...snapshot.stories];
  const result = { ...snapshot, stories };
  const serializedSize = () =>
    Buffer.byteLength(`${JSON.stringify(result, null, 2)}\n`);
  while (serializedSize() > maxBytes) {
    // Stories are in current-first, newest-to-oldest archive order.
    const index = stories.findLastIndex((story) => !currentIds.has(story.id));
    if (index < 0) throw new Error('Current feeds exceed snapshot size limit');
    stories.splice(index, 1);
  }
  return result;
}

const idOk = (id) => Number.isSafeInteger(id) && id > 0;
const count = (value) =>
  Number.isSafeInteger(value) && value >= 0 ? value : undefined;
function articleUrl(value) {
  if (typeof value !== 'string' || value.length > 1000) return undefined;
  try {
    const url = new URL(value);
    if (
      ['https:', 'http:'].includes(url.protocol) &&
      !url.username &&
      !url.password
    )
      return url.href;
  } catch {}
  return undefined;
}

async function read(fetcher, url, { missing = false } = {}) {
  const response = await fetcher(url, {
    signal: AbortSignal.timeout(10000),
    redirect: 'error',
  });
  if (missing && response.status === 404) return null;
  if (!response.ok) throw new Error('News source unavailable');
  return response.json();
}

export async function collectNews(fetcher = fetch, now = new Date()) {
  const previous = await read(fetcher, RAW, { missing: true });
  if (previous && !Array.isArray(previous.stories))
    throw new Error('Invalid previous archive');
  const lists = await Promise.all(
    FEEDS.map(async (feed) => {
      const ids = await read(fetcher, `${API}/${feed}.json`);
      if (!Array.isArray(ids)) throw new Error('Invalid feed');
      return [...new Set(ids.filter(idOk))].slice(0, 12);
    }),
  );
  const unique = [...new Set(lists.flat())];
  const items = new Map();
  for (let offset = 0; offset < unique.length; offset += 6) {
    const batch = unique.slice(offset, offset + 6);
    const results = await Promise.all(
      batch.map(async (id) => {
        const item = await read(fetcher, `${API}/item/${id}.json`);
        if (
          !item ||
          item.id !== id ||
          item.type !== 'story' ||
          item.dead ||
          item.deleted ||
          typeof item.title !== 'string' ||
          !item.title.trim()
        )
          return null;
        return {
          id,
          title: item.title.trim().slice(0, 200),
          score: count(item.score),
          comments: count(item.descendants),
          url: articleUrl(item.url),
          publishedAt:
            idOk(item.time) && item.time <= now.getTime() / 1000
              ? new Date(item.time * 1000).toISOString()
              : undefined,
          lastSeen: now.toISOString(),
        };
      }),
    );
    for (const item of results) if (item) items.set(item.id, item);
  }
  const feeds = Object.fromEntries(
    FEEDS.map((feed, index) => [
      feed,
      lists[index].filter((id) => items.has(id)).slice(0, 6),
    ]),
  );
  if (Object.values(feeds).some((ids) => ids.length === 0))
    throw new Error('Empty feed; retaining prior snapshot');
  const cutoff = now.getTime() - 14 * 24 * 3600 * 1000;
  // Current items come first. Keep only public metadata, unique IDs and bounded history.
  const archive = [...(previous?.stories ?? [])].sort(
    (a, b) => (Date.parse(b?.lastSeen) || 0) - (Date.parse(a?.lastSeen) || 0),
  );
  for (const old of archive) {
    if (
      old &&
      idOk(old.id) &&
      !unique.includes(old.id) &&
      !items.has(old.id) &&
      typeof old.title === 'string' &&
      Date.parse(old.lastSeen) >= cutoff
    ) {
      items.set(old.id, {
        id: old.id,
        title: old.title.slice(0, 200),
        score: count(old.score),
        comments: count(old.comments),
        url: articleUrl(old.url),
        publishedAt:
          typeof old.publishedAt === 'string' ? old.publishedAt : undefined,
        lastSeen: old.lastSeen,
      });
    }
  }
  return pruneSnapshot({
    fetchedAt: now.toISOString(),
    feeds,
    stories: [...items.values()].slice(0, MAX_ARCHIVE),
  });
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const snapshot = await collectNews();
  const encoded = Buffer.from(JSON.stringify(snapshot)).toString('base64');
  if (encoded.length > 750000) throw new Error('Snapshot exceeds output limit');
  if (process.env.GITHUB_OUTPUT)
    appendFileSync(process.env.GITHUB_OUTPUT, `snapshot=${encoded}\n`);
  else process.stdout.write(`${JSON.stringify(snapshot, null, 2)}\n`);
}
