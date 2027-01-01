import type { Metadata } from 'next';
import Link from 'next/link';
import { SchemaGraph } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import PublicationLink from '@/components/Writing/PublicationLink';
import { TopicLinks } from '@/components/Writing/TopicLinks';
import { readingGroups } from '@/data/reading';
import { createPageMetadata } from '@/lib/metadata';
import {
  blogNode,
  collectionPageNode,
  sectionPageNodes,
  WRITING_DESCRIPTION,
} from '@/lib/schema';
import { smartQuotes } from '@/lib/typography';
import { formatDate } from '@/lib/utils';
import { getWritingItems, type WritingItem as Item } from '@/lib/writing';

const writingMetadata = createPageMetadata({
  title: 'Writing',
  description: WRITING_DESCRIPTION,
  path: '/writing/',
});

export const metadata: Metadata = {
  ...writingMetadata,
  // Spread rather than replace: `alternates` also carries the canonical, and
  // overwriting the whole object dropped it from this page.
  alternates: {
    ...writingMetadata.alternates,
    types: {
      'application/rss+xml': '/feed.xml',
    },
  },
};

/**
 * One row of the writing register: the same row as /projects and /speaking,
 * with the date and source in the gutter and the title in the reading face.
 */
function WritingItem({ item }: { item: Item }) {
  const content = (
    <>
      <div className="project-entry-meta">
        {item.date && (
          <time className="project-dates" dateTime={item.date}>
            {formatDate(item.date)}
          </time>
        )}
        {item.isExternal && (
          <span className="project-entry-role">{item.source}</span>
        )}
      </div>
      <div className="project-entry-body">
        <h3 className="project-entry-title">
          {smartQuotes(item.title)}
          {item.isExternal && (
            <span className="project-entry-external" aria-hidden="true">
              ↗
            </span>
          )}
        </h3>
        <p className="project-entry-desc">{smartQuotes(item.description)}</p>
        {item.isExternal && (
          // The arrow is decorative, so the warning has to be spoken.
          <span className="sr-only"> (opens in a new tab)</span>
        )}
      </div>
    </>
  );

  if (item.url.startsWith('/perspectives/')) {
    return (
      <a href={item.url} className="project-entry">
        {content}
      </a>
    );
  }

  if (item.isExternal) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className="project-entry"
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={item.url} className="project-entry">
      {content}
    </Link>
  );
}

export default function WritingPage() {
  const allItems = getWritingItems();
  const latestDatedItem = allItems.find((item) => item.date);
  const [page, breadcrumb] = sectionPageNodes(
    collectionPageNode,
    '/writing/',
    'Writing',
    WRITING_DESCRIPTION,
  );
  const sections = [
    {
      id: 'writing-here',
      label: 'Essays on this site',
      items: allItems.filter((item) => !item.isExternal),
    },
    {
      id: 'writing-elsewhere',
      label: 'Selected writing elsewhere',
      items: allItems.filter((item) => item.isExternal && item.date),
    },
    {
      id: 'writing-guides',
      label: 'Guides',
      items: allItems.filter((item) => item.isExternal && !item.date),
    },
  ];

  return (
    <PageWrapper trail={`/writing/`}>
      <SchemaGraph
        nodes={[page, blogNode(latestDatedItem?.date), breadcrumb]}
      />
      <article className="writing-page">
        <header className="page-header">
          <h1 className="page-title">Writing</h1>
          <a
            href="/feed.xml"
            className="button button-secondary button-compact writing-rss-link"
          >
            RSS
          </a>
        </header>

        <p className="page-prose">
          Original analysis and tools for businesses, markets and founder
          decisions. <a href="#reading-list">Supplementary reading →</a>
        </p>
        <p>
          <a
            className="button button-secondary"
            href="/perspectives/creator-economics/#model"
          >
            Try the creator campaign calculator →
          </a>
        </p>
        {sections
          .filter(({ items }) => items.length > 0)
          .map(({ id, label, items }) => (
            <section className="projects-group" aria-labelledby={id} key={id}>
              <div className="section-header">
                <h2 id={id} className="section-heading">
                  {label}
                </h2>
              </div>
              <ol className="projects-register">
                {items.map((item) => (
                  <li key={item.url}>
                    <WritingItem item={item} />
                  </li>
                ))}
              </ol>
            </section>
          ))}
        <section
          id="reading-list"
          className="consulting-section founder-guide"
          aria-labelledby="reading-list-title"
        >
          <h2 id="reading-list-title">Supplementary reading</h2>
          <details>
            <summary>Explore the book shortlist</summary>
            <p>
              A shortlist for exploring business quality, capital allocation,
              uncertainty and market behaviour alongside my work in startup
              analytics and incubation. Selected for reading; completion status
              is not tracked here.
            </p>
            <nav className="expertise-jumps" aria-label="Reading list topics">
              {readingGroups.map((group) => (
                <a key={group.id} href={`#${group.id}`}>
                  {group.title}
                </a>
              ))}
            </nav>
            {readingGroups.map((group) => (
              <section
                id={group.id}
                key={group.id}
                className="consulting-section"
              >
                <h3>{group.title}</h3>
                <ol className="advisory-list advisory-list--ordered">
                  {group.books.map((book) => (
                    <li key={book.title}>
                      <h4>{book.title}</h4>
                      <p>{book.author}</p>
                      <p>{book.note}</p>
                      <p>
                        <a
                          href={`https://openlibrary.org/search?q=${encodeURIComponent(`${book.title} ${book.author}`)}`}
                        >
                          Find {book.title} on Open Library
                        </a>
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
            <h3>How I plan to use the list</h3>
            <p>
              For each book, I want to capture one useful idea, the assumptions
              behind it and a question it raises for a real business decision.
              Historical examples are starting points for inquiry, not rules
              that transfer unchanged to every startup or market.
            </p>
            <h3>Source and attribution</h3>
            <p>
              The twelve titles come from The Intellectual Edge’s article “The
              Goldman Sachs Recommended Reading List”, in the excerpt shared
              with me on 10 December 2026. The grouping and short notes here are
              original. I have not verified the historical list against a
              current Goldman Sachs publication; this is my personal shortlist,
              without institutional endorsement. Book links open catalogue
              searches, where editions and availability may vary.
            </p>
          </details>
        </section>
        <PublicationLink />
        <section className="consulting-section">
          <h2>Explore by topic</h2>
          <TopicLinks />
        </section>
      </article>
    </PageWrapper>
  );
}
