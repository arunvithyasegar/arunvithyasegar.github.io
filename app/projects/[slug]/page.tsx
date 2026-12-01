import { notFound } from 'next/navigation';
import { SchemaGraph } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import { datasets } from '@/data/datasets';
import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbNode, webPageNode } from '@/lib/schema';
import { SITE_URL } from '@/lib/utils';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return datasets.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = datasets.find((entry) => entry.slug === slug);
  return item
    ? createPageMetadata({
        title: item.title,
        description: item.question,
        path: `/projects/${slug}/`,
      })
    : {};
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const item = datasets.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return (
    <PageWrapper>
      <SchemaGraph
        nodes={[
          webPageNode({
            url: `${SITE_URL}/projects/${slug}/`,
            name: item.title,
            description: item.question,
            hasBreadcrumb: true,
          }),
          breadcrumbNode(`${SITE_URL}/projects/${slug}/`, [
            { name: 'Home', url: `${SITE_URL}/` },
            { name: 'Public projects', url: `${SITE_URL}/projects/` },
            { name: item.title, url: `${SITE_URL}/projects/${slug}/` },
          ]),
        ]}
      />
      <article className="consulting-page">
        <p className="eyebrow">
          Public analytical project · saved notebook evidence
        </p>
        <h1 className="page-title">{item.title}</h1>
        {[
          ['Question', item.question],
          ['Data source', item.source],
          ['Method', item.method],
          ['Saved observations', item.findings],
          ['What I learned', item.learned],
          ['Limitations', item.limitations],
        ].map(([heading, body]) => (
          <section className="consulting-section" key={heading}>
            <h2>{heading}</h2>
            <p>{body}</p>
          </section>
        ))}
        <h2>Code link</h2>
        <a href={item.code}>View source code</a>
        <h2>Dashboard link</h2>
        <a href={item.dashboard}>Open dashboard</a>
        <h2>Data freshness</h2>
        <p>{item.updated}</p>
      </article>
    </PageWrapper>
  );
}
