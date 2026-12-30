import Link from 'next/link';
import { topicPath, topics } from '@/data/topics';
import { getAllPosts } from '@/lib/posts';

export function TopicLinks({ items = topics }: { items?: typeof topics }) {
  return (
    <ul>
      {items.map((t) => (
        <li key={t.slug}>
          <Link href={topicPath(t.slug)}>{t.title}</Link>
        </li>
      ))}
    </ul>
  );
}
export function NoteLinks({ slugs }: { slugs: string[] }) {
  const posts = getAllPosts();
  return (
    <ul>
      {slugs.map((slug) => {
        const post = posts.find((p) => p.slug === slug);
        return post ? (
          <li key={slug}>
            <Link href={`/writing/${slug}/`}>{post.title}</Link>
          </li>
        ) : null;
      })}
    </ul>
  );
}
export function Related({
  slug,
  kind,
}: {
  slug: string;
  kind: 'writing' | 'case-studies' | 'projects';
}) {
  const items = topics.filter((t) =>
    kind === 'projects'
      ? t.slug ===
        (slug === 'un-trade' ? 'investment-assessment' : 'idea-validation')
      : kind === 'writing'
        ? t.notes.includes(slug)
        : t.cases.includes(slug),
  );
  const score = (s: string) => items.filter((t) => t.notes.includes(s)).length;
  const notes = [...new Set(items.flatMap((t) => t.notes))]
    .filter((s) => s !== slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 3);
  if (!items.length) return null;
  return (
    <section className="consulting-section">
      <h2>Related notes</h2>
      <NoteLinks slugs={notes} />
      <h2>Explore by topic</h2>
      <TopicLinks items={items} />
    </section>
  );
}
