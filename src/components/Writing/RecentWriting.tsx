import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';
import { smartQuotes } from '@/lib/typography';
import { getWritingItems } from '@/lib/writing';

const topics: Record<string, string> = {
  '/perspectives/creator-economics/': 'Consumer brands',
  '/writing/a-board-ready-arr-and-kpi-dashboard/': 'Growth & governance',
  '/writing/investment-and-impact-assessment-framework/': 'Investment & impact',
  '/writing/a-pitch-deck-is-a-chain-of-evidence/': 'Investor readiness',
  '/writing/retention-starts-with-a-clear-customer-action/':
    'Customer retention',
};

export default function RecentWriting() {
  const items = getWritingItems()
    .filter((item) => item.date)
    .slice(0, 3);
  const readingTimes = new Map(
    getAllPosts().map((post) => [
      `/writing/${post.slug}/`,
      Math.max(1, Math.ceil(post.content.trim().split(/\s+/).length / 200)),
    ]),
  );
  if (!items.length) return null;
  return (
    <section
      id="latest-writing"
      className="p-section"
      aria-labelledby="home-writing-title"
    >
      <div className="section-header">
        <h2 className="section-heading" id="home-writing-title">
          Notes &amp; frameworks
        </h2>
        <Link className="p-section-action" href="/writing/">
          All articles <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="p-reading">
        {items.map((item) => {
          const minutes = readingTimes.get(item.url);
          const standalone = item.url.startsWith('/perspectives/');
          const content = (
            <>
              <div className="p-note-meta">
                <span className="p-tag">
                  {topics[item.url] ?? 'Strategy & data'}
                </span>
                <span>{minutes ? `${minutes} min read` : item.source}</span>
              </div>
              <h3>{smartQuotes(item.title)}</h3>
              <p>{smartQuotes(item.description)}</p>
              <span className="p-note-link">
                {standalone ? 'Explore the model' : 'Read the note'}{' '}
                <span aria-hidden="true">→</span>
              </span>
            </>
          );
          return (
            <article key={item.url} className="p-note">
              {item.isExternal ? (
                <a
                  className="p-note-content"
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {content}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : standalone ? (
                <a className="p-note-content" href={item.url}>
                  {content}
                </a>
              ) : (
                <Link className="p-note-content" href={item.url}>
                  {content}
                </Link>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
