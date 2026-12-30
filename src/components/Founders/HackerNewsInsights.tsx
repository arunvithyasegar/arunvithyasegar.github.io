'use client';

import { useEffect, useState } from 'react';
import {
  discussionUrl,
  type Feed,
  feeds,
  loadHackerNews,
  type Snapshot,
  safeArticleUrl,
  storyPreviewUrl,
} from '@/lib/hackerNews';

export default function HackerNewsInsights() {
  const [feed, setFeed] = useState<Feed>('topstories');
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [busy, setBusy] = useState(true);
  const [failed, setFailed] = useState(false);
  const [revision, setRevision] = useState(0);
  const [selected, setSelected] = useState(0);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const read = () => {
      const id = Number(new URLSearchParams(window.location.search).get('hn'));
      setSelected(Number.isSafeInteger(id) && id > 0 ? id : 0);
    };
    read();
    window.addEventListener('popstate', read);
    return () => window.removeEventListener('popstate', read);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let current = true;
    setBusy(true);
    setFailed(false);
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
        if (current) setBusy(false);
      });
    return () => {
      current = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [revision]);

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

  function selectStory(id: number) {
    setSelected(id);
    const url = new URL(window.location.href);
    if (id) url.searchParams.set('hn', String(id));
    else url.searchParams.delete('hn');
    url.hash = 'hacker-news-insights';
    window.history.pushState(null, '', url);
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
        Discover products, technical discussions and questions from the{' '}
        <a href="https://news.ycombinator.com/">Hacker News community</a>. Use
        engagement as a reading signal, not evidence of market size, product
        quality or investment performance.
      </p>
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
          onClick={() => setRevision((value) => value + 1)}
        >
          {busy ? 'Loading…' : 'Check for updates'}
        </button>
      </div>
      <p>{feeds[feed].prompt}</p>
      <p role="status">
        {busy
          ? 'Loading saved news…'
          : failed
            ? snapshot
              ? 'Could not refresh. Showing the last successful results.'
              : 'Could not load the news snapshot. Try again or open Hacker News.'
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
          <button
            type="button"
            className="button button-secondary"
            onClick={() => selectStory(0)}
          >
            Back to news
          </button>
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
                Founder question: What evidence about the problem or customer
                need would you validate before acting on this signal?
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
                <a
                  href={storyPreviewUrl(story.id)}
                  onClick={(event) => {
                    if (
                      !event.ctrlKey &&
                      !event.metaKey &&
                      !event.shiftKey &&
                      !event.altKey
                    ) {
                      event.preventDefault();
                      selectStory(story.id);
                    }
                  }}
                >
                  {story.title}
                </a>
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
      <p>
        Source:{' '}
        <a href="https://github.com/HackerNews/API">official Hacker News API</a>
        . GitHub imports public story metadata hourly; each successful import is
        saved in version history. The site reads the latest snapshot on visit.
        The recent archive holds up to 300 stories from the last 14 days.
        Previews link to original sources rather than reproducing articles.
      </p>
    </section>
  );
}
