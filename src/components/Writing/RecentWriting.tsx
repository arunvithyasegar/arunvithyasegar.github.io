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
        {items.map(({ url, title, date, isExternal }) => (
          <Link href={url} key={url}>
            <time dateTime={date}>{formatMonthYear(date)}</time>
            {smartQuotes(title)}
            <span
              className={isExternal ? 'diagonal-arrow' : undefined}
              aria-hidden="true"
            >
              →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
