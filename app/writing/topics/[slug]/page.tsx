import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SchemaGraph } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import { NoteLinks } from '@/components/Writing/TopicLinks';
import { caseStudies } from '@/data/caseStudies';
import { snippets } from '@/data/search';
import { topicPath, topics } from '@/data/topics';
import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbNode, collectionPageNode } from '@/lib/schema';
import { SITE_URL } from '@/lib/utils';

export const dynamicParams = false;
export const generateStaticParams = () => topics.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };
async function topicFor({ params }: Props) {
  const { slug } = await params;
  return topics.find((t) => t.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const { slug, title, intro } = await topicFor(props);
  return createPageMetadata({
    title,
    description: intro,
    path: topicPath(slug),
  });
}
export default async function Topic(props: Props) {
  const { slug, title, intro, notes, cases, guide } = await topicFor(props);
  const url = SITE_URL + topicPath(slug);
  return (
    <PageWrapper trail={topicPath(slug)} label={title}>
      <SchemaGraph
        nodes={[
          collectionPageNode({
            url,
            name: title,
            description: intro,
            hasBreadcrumb: true,
          }),
          breadcrumbNode(url, [
            { name: 'Home', url: SITE_URL + '/' },
            { name: 'Writing', url: SITE_URL + '/writing/' },
            { name: title, url },
          ]),
        ]}
      />
      <article className="consulting-page">
        <h1 className="page-title">{title}</h1>
        <p className="page-subtitle">{intro}</p>
        <Link href={guide}>{snippets[guide].title}</Link>
        <section className="consulting-section">
          <h2>Related notes</h2>
          <NoteLinks slugs={notes} />
        </section>
        <section className="consulting-section">
          <h2>Case studies</h2>
          <ul>
            {caseStudies
              .filter((c) => cases.includes(c.slug))
              .map((c) => (
                <li key={c.slug}>
                  <Link href={`/case-studies/${c.slug}/`}>{c.title}</Link> —{' '}
                  {c.summary}
                </li>
              ))}
          </ul>
        </section>
        <p>
          <Link href="/contact/">Contact Arun about {title}</Link>
        </p>
      </article>
    </PageWrapper>
  );
}
