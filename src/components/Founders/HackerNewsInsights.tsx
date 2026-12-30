'use client';

import { useEffect, useState } from 'react';
import {
  discussionUrl,
  type Feed,
  loadHackerNews,
  type Snapshot,
  safeArticleUrl,
  storyPreviewUrl,
} from '@/lib/hackerNews';

export default function HackerNewsInsights({
  feeds,
}: {
  feeds: Record<Feed, { label: string; prompt: string }>;
}) {
  const [feed, setFeed] = useState<Feed>('topstories');
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState(0);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const id = Number(new URLSearchParams(window.location.search).get('hn'));
    setSelected(Number.isSafeInteger(id) && id > 0 ? id : 0);
    const controller = new AbortController();
    let current = true;
    const timeout = setTimeout(() => controller.abort(), 15000);
    loadHackerNews(controller.signal)
      .then((result) => {
        if (current) setSnapshot(result);
      })
      .catch(() => {
        if (current) setFailed(true);
      })
      .finally(() => {
        clearTimeout(timeout);
      });
    return () => {
      current = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  const busy = !snapshot && !failed;

  const stories = snapshot?.stories ?? [];
  const preview = stories.find((story) => story.id === selected);
  const articleUrl = safeArticleUrl(preview?.url);
  const currentIds = snapshot?.feeds[feed] ?? [];
  const currentStories = currentIds.flatMap((id) =>
    stories.filter((story) => story.id === id),
  );
  const archive = stories.filter(
    (story) =>
      !currentIds.includes(story.id) &&
      story.title.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <div className="founder-search">
        <div>
          <label htmlFor="hn-feed">Insight lens</label>
          <select
            id="hn-feed"
            value={feed}
            onChange={(event) => setFeed(event.target.value as Feed)}
          >
            {Object.entries(feeds).map(([key, item]) => (
              <option key={key} value={key}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
        <button
          className="button button-secondary"
          type="button"
          disabled={busy}
          onClick={() => window.location.reload()}
        >
          {busy ? 'Loading…' : 'Check for updates'}
        </button>
      </div>
      <p>{feeds[feed].prompt}</p>
      <p role="status">
        {busy
          ? 'Loading saved news…'
          : failed
            ? 'Could not load the news snapshot. Try again or open Hacker News.'
            : snapshot
              ? `Source checked ${snapshot.fetchedAt.slice(0, 16).replace('T', ' ')} UTC · ${stories.length} saved stories.`
              : 'No news snapshot available.'}
      </p>
      {snapshot &&
        Date.now() - Date.parse(snapshot.fetchedAt) > 2 * 3600000 && (
          <p>News refresh delayed. Showing the last saved snapshot.</p>
        )}
      {selected > 0 && (
        <article
          aria-labelledby="hn-preview-title"
          className="consulting-section"
        >
          <a href="?#hacker-news-insights">Back to news</a>
          <p className="eyebrow">Story preview · public metadata</p>
          {preview ? (
            <>
              <h3 id="hn-preview-title">{preview.title}</h3>
              <p>
                {preview.score ?? '—'} points · {preview.comments ?? '—'}{' '}
                comments · Last seen {preview.lastSeen.slice(0, 10)} UTC
              </p>
              {preview.publishedAt && (
                <p>Published {preview.publishedAt.slice(0, 10)} UTC</p>
              )}
              <p>
                Founder question: What customer evidence would you validate?
              </p>
              {articleUrl && (
                <p>
                  <a
                    href={articleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read original article ↗
                  </a>
                </p>
              )}
            </>
          ) : (
            <h3 id="hn-preview-title">
              {busy ? 'Loading story…' : 'Story outside the current archive'}
            </h3>
          )}
          <p>
            <a
              href={discussionUrl(selected)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Hacker News discussion ↗
            </a>
          </p>
        </article>
      )}
      {selected === 0 && currentStories.length > 0 && (
        <ul className="advisory-list">
          {currentStories.map((story) => (
            <li key={story.id}>
              <h3>
                <a href={storyPreviewUrl(story.id)}>{story.title}</a>
              </h3>
              <p>
                {story.score ?? '—'} points · {story.comments ?? '—'} comments
              </p>
            </li>
          ))}
        </ul>
      )}
      {selected === 0 && stories.length > currentIds.length && (
        <details>
          <summary>Explore recent archive</summary>
          <label htmlFor="hn-search">Search saved headlines</label>
          <input
            id="hn-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <p>{archive.length} matching stories</p>
          <ul>
            {archive.map((story) => (
              <li key={story.id}>
                <a href={storyPreviewUrl(story.id)}>{story.title}</a>
              </li>
            ))}
          </ul>
        </details>
      )}
    </>
  );
}
