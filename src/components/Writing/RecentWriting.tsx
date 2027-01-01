import Link from 'next/link';
import { smartQuotes } from '@/lib/typography';
import { formatMonthYear } from '@/lib/utils';
import { getWritingItems } from '@/lib/writing';

export default function RecentWriting() {
  const items = getWritingItems()
    .filter((item) => item.date)
    .slice(0, 3);
  if (!items.length) return null;
  return (
    <section
      id="latest-writing"
      className="home-section"
      aria-labelledby="home-writing-title"
    >
      <div className="home-heading">
        <h2 id="home-writing-title">Recent writing</h2>
        <Link href="/writing/">
          All writing <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="home-notes">
        {items.map(({ url, title, date, isExternal }) => {
          const label = (
            <>
              <time dateTime={date}>{formatMonthYear(date)}</time>
              {smartQuotes(title)}
              <span
                className={isExternal ? 'diagonal-arrow' : undefined}
                aria-hidden="true"
              >
                →
              </span>
            </>
          );
          if (isExternal)
            return (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                {label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            );
          if (url.startsWith('/perspectives/'))
            return (
              <a key={url} href={url}>
                {label}
              </a>
            );
          return (
            <Link href={url} key={url}>
              {label}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
