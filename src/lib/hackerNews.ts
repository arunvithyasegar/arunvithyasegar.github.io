const API = 'https://hacker-news.firebaseio.com/v0';
const MAX_ITEMS = 12;
const DISPLAY_ITEMS = 6;

export const feeds = {
  topstories: {
    label: 'Top discussions',
    prompt: 'Which recurring problem or emerging technology deserves further research?',
  },
  showstories: {
    label: 'Show HN · Products and demos',
    prompt: 'What problem is the builder solving, and how could you test a similar idea?',
  },
  askstories: {
    label: 'Ask HN · Community questions',
    prompt: 'What unmet need appears here, and what customer interview could test it?',
  },
} as const;

export type Feed = keyof typeof feeds;
export type Story = {
  id: number;
  title: string;
  score?: number;
  comments?: number;
};

function count(value: unknown): number | undefined {
  return typeof value === 'number' &&
    Number.isSafeInteger(value) &&
    value >= 0
    ? value
    : undefined;
}

function readStory(value: unknown, id: number): Story | null {
  if (!value || typeof value !== 'object') return null;
  const item = value as Record<string, unknown>;
  if (
    item.id !== id ||
    item.type !== 'story' ||
    item.deleted ||
    item.dead ||
    typeof item.title !== 'string' ||
    !item.title.trim()
  ) {
    return null;
  }
  return {
    id,
    title: item.title.trim().slice(0, 200),
    score: count(item.score),
    comments: count(item.descendants),
  };
}

async function getJson(path: string, signal: AbortSignal): Promise<unknown> {
  const response = await fetch(`${API}/${path}.json`, {
    signal,
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
  });
  if (!response.ok) throw new Error('Hacker News request failed');
  return response.json();
}

export async function loadHackerNews(
  feed: Feed,
  signal: AbortSignal,
): Promise<Story[]> {
  const list = await getJson(feed, signal);
  if (!Array.isArray(list)) throw new Error('Unexpected Hacker News response');
  const ids = [...new Set(list.filter((id): id is number =>
    typeof id === 'number' && Number.isSafeInteger(id) && id > 0,
  ))].slice(0, MAX_ITEMS);

  const results = await Promise.allSettled(
    ids.map(async (id) => readStory(await getJson(`item/${id}`, signal), id)),
  );
  if (signal.aborted || (ids.length && results.every((r) => r.status === 'rejected'))) {
    throw new Error('Hacker News stories unavailable');
  }
  return results
    .flatMap((r) => (r.status === 'fulfilled' && r.value ? [r.value] : []))
    .slice(0, DISPLAY_ITEMS);
}

export function discussionUrl(id: number) {
  return `https://news.ycombinator.com/item?id=${id}`;
}
