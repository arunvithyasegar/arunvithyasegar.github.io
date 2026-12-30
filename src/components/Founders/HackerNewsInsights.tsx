'use client';

import { useEffect, useRef, useState } from 'react';
import {
  type Feed,
  type Story,
  discussionUrl,
  feeds,
  loadHackerNews,
} from '@/lib/hackerNews';

type Snapshot = { feed: Feed; stories: Story[]; loaded: string };

export default function HackerNewsInsights() {
  const [feed, setFeed] = useState<Feed>('topstories');
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const active = useRef<AbortController | null>(null);

  useEffect(() => () => active.current?.abort(), []);

  async function refresh() {
    if (active.current) return;
    const controller = new AbortController();
    active.current = controller;
    setBusy(true);
    setFailed(false);
    const timeout = setTimeout(() => controller.abort(), 10000);
    try {
      const stories = await loadHackerNews(feed, controller.signal);
      setSnapshot({ feed, stories, loaded: new Date().toISOString() });
    } catch {
      setFailed(true);
    } finally {
      clearTimeout(timeout);
      active.current = null;
      setBusy(false);
    }
  }

  return (
    <section
      className="consulting-section"
      id="hacker-news-insights"
      aria-labelledby="hn-insights-title"
    >
      <p className="eyebrow">Community intelligence · Hacker News</p>
      <h2 id="hn-insights-title">Startup and technology signals</h2>
      <p>
        Discover products, technical discussions and questions from the
        <a href="https://news.ycombinator.com/"> Hacker News community</a>.
        Use engagement as a reading signal, not evidence of market size,
        product quality or investment performance.
      </p>
      <div className="founder-search">
        <div>
          <label htmlFor="hn-feed">Insight lens</label>
          <select
            id="hn-feed"
            value={feed}
            disabled={busy}
            onChange={(event) => setFeed(event.target.value as Feed)}
          >
            {Object.entries(feeds).map(([key, item]) => (
              <option key={key} value={key}>{item.label}</option>
            ))}
          </select>
        </div>
        <button
          className="button button-secondary"
          type="button"
          disabled={busy}
          onClick={refresh}
        >
          {busy ? 'Loading…' : 'Load latest insights'}
        </button>
      </div>
      <p>{feeds[feed].prompt}</p>
      <p role="status">
        {busy
          ? 'Fetching community stories…'
          : failed
            ? snapshot
              ? 'Could not refresh. Showing the last successful results.'
              : 'Could not load Hacker News. Try again or open the source.'
            : snapshot
              ? `Loaded ${snapshot.stories.length} stories.`
              : 'Load the latest sample to begin.'}
      </p>
      {snapshot && (
        <>
          <p className="eyebrow">
            {feeds[snapshot.feed].label} · fetched{' '}
            <time dateTime={snapshot.loaded}>{snapshot.loaded.slice(0, 16).replace('T', ' ')} UTC</time>
          </p>
          {snapshot.stories.length > 0 ? (
            <ul className="advisory-list">
              {snapshot.stories.map((story) => (
                <li key={story.id}>
                  <h3>
                    <a href={discussionUrl(story.id)} target="_blank" rel="noopener noreferrer">
                      {story.title} <span aria-hidden="true">↗</span>
                    </a>
                  </h3>
                  <p>
                    {story.score ?? '—'} points · {story.comments ?? '—'} comments
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p>No available stories in this sample.</p>
          )}
        </>
      )}
      <p>
        Source: <a href="https://github.com/HackerNews/API">official Hacker News API</a>.
        Samples up to 12 items from the selected feed and displays up to six
        available stories in feed order. Requests are made only when you load
        the feed; no API credentials, account or background polling are needed.
      </p>
    </section>
  );
}
