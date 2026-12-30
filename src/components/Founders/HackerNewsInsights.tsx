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
  feeds: Record<Feed | 'archive', { label: string; prompt: string }>;
}) {
  const [feed, setFeed] = useState<Feed | 'archive'>('topstories');
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState(0);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const id = Number(new URLSearchParams(window.location.search).get('hn'));
    setSelected(Number.isSafeInteger(id) && id > 0 ? id : 0);
    let current = true;
    loadHackerNews(AbortSignal.timeout(15000)).then(
      (result) => {
        if (current) setSnapshot(result);
      },
      () => {
        if (current) setFailed(true);
      },
    );
    return () => {
      current = false;
    };
  }, []);

  const busy = !snapshot && !failed;

  const stories = snapshot?.stories ?? [];
  const preview = stories.find((story) => story.id === selected);
  const articleUrl = safeArticleUrl(preview?.url);
  const currentStories =
    feed === 'archive'
      ? stories.filter((story) =>
          story.title.toLowerCase().includes(query.trim().toLowerCase()),
        )
      : (snapshot?.feeds[feed] ?? []).flatMap((id) =>
          stories.filter((story) => story.id === id),
        );

  return (
    <>
      <div className="founder-search">
        <div>
          <label htmlFor="hn-feed">Insight lens</label>
          <select
            id="hn-feed"
            value={feed}
            onChange={(event) =>
              setFeed(event.target.value as Feed | 'archive')
            }
          >
            {Object.entries(feeds).map(([key, item]) => (
              <option key={key} value={key}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
        <a className="button button-secondary" href="?#hacker-news-insights">
          Check for updates
        </a>
      </div>
      <p>{feeds[feed].prompt}</p>
      <p role="status">
        {busy
          ? 'Loading saved news…'
          : failed
            ? 'News unavailable. Open the source or reload.'
            : `Source checked ${snapshot?.fetchedAt.slice(0, 16).replace('T', ' ')} UTC · ${stories.length} saved stories.`}
      </p>
      {snapshot &&
        Date.now() - Date.parse(snapshot.fetchedAt) > 2 * 3600000 && (
          <p>News refresh delayed.</p>
        )}
      {selected > 0 && (
        <article
          aria-labelledby="hn-preview-title"
          className="consulting-section"
        >
          <a href="?#hacker-news-insights">Back to news</a>
          <p className="eyebrow">Story preview</p>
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
              {busy ? 'Loading story…' : 'Story outside the archive'}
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
      {selected === 0 && feed === 'archive' && (
        <div>
          <label htmlFor="hn-search">Search saved headlines</label>
          <input
            id="hn-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <p>{currentStories.length} matching stories</p>
        </div>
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
    </>
  );
}
