export const NEWS_DATA_URL =
  'https://raw.githubusercontent.com/arunvithyasegar/arunvithyasegar.github.io/news-data/data/hacker-news.json';

export const feeds = {
  topstories: {
    label: 'Top discussions',
    prompt:
      'Which recurring problem or emerging technology deserves further research?',
  },
  showstories: {
    label: 'Show HN · Products and demos',
    prompt:
      'What problem is the builder solving, and how could you test a similar idea?',
  },
  askstories: {
    label: 'Ask HN · Community questions',
    prompt:
      'What unmet need appears here, and what customer interview could test it?',
  },
} as const;

export type Feed = keyof typeof feeds;
export type Story = {
  id: number;
  title: string;
  score?: number;
  comments?: number;
  publishedAt?: string;
  lastSeen: string;
  url?: string;
};
export type Snapshot = {
  fetchedAt: string;
  feeds: Record<Feed, number[]>;
  stories: Story[];
};

export function isStoryId(id: unknown): id is number {
  return typeof id === 'number' && Number.isSafeInteger(id) && id > 0;
}

export function safeArticleUrl(value: unknown): string | undefined {
  if (typeof value !== 'string' || value.length > 1000) return undefined;
  try {
    const url = new URL(value);
    if (
      !['https:', 'http:'].includes(url.protocol) ||
      url.username ||
      url.password
    ) {
      return undefined;
    }
    return url.href;
  } catch {
    return undefined;
  }
}

function validDate(value: unknown): value is string {
  return typeof value === 'string' && Number.isFinite(Date.parse(value));
}

export function parseSnapshot(value: unknown): Snapshot {
  const data = value as Snapshot | null;
  if (
    !data ||
    !validDate(data.fetchedAt) ||
    !data.feeds ||
    !Array.isArray(data.stories) ||
    data.stories.length > 300
  ) {
    throw new Error('Invalid news snapshot');
  }
  const stories = data.stories
    .filter(
      (story) =>
        story &&
        isStoryId(story.id) &&
        typeof story.title === 'string' &&
        story.title.length <= 200 &&
        validDate(story.lastSeen),
    )
    .map((story) => ({
      id: story.id,
      title: story.title,
      lastSeen: story.lastSeen,
      ...(Number.isSafeInteger(story.score) && (story.score ?? -1) >= 0
        ? { score: story.score }
        : {}),
      ...(Number.isSafeInteger(story.comments) && (story.comments ?? -1) >= 0
        ? { comments: story.comments }
        : {}),
      ...(validDate(story.publishedAt)
        ? { publishedAt: story.publishedAt }
        : {}),
      ...(safeArticleUrl(story.url) ? { url: safeArticleUrl(story.url) } : {}),
    }));
  const ids = new Set(stories.map((story) => story.id));
  for (const feed of Object.keys(feeds) as Feed[]) {
    if (
      !Array.isArray(data.feeds[feed]) ||
      data.feeds[feed].length > 6 ||
      !data.feeds[feed].every((id) => ids.has(id))
    ) {
      throw new Error('Invalid news feed');
    }
  }
  return { fetchedAt: data.fetchedAt, feeds: data.feeds, stories };
}

export async function loadHackerNews(signal: AbortSignal): Promise<Snapshot> {
  const response = await fetch(NEWS_DATA_URL, {
    signal,
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
  });
  if (!response.ok) throw new Error('News snapshot unavailable');
  return parseSnapshot(await response.json());
}

export function discussionUrl(id: number) {
  return `https://news.ycombinator.com/item?id=${id}`;
}

export function storyPreviewUrl(id: number) {
  return `?hn=${id}#hacker-news-insights`;
}
