import { notFound } from 'next/navigation';
import CaseStudy from '@/components/Projects/CaseStudy';
import { SchemaGraph } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import { Related } from '@/components/Writing/TopicLinks';
import { caseStudies } from '@/data/caseStudies';
import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbNode, webPageNode } from '@/lib/schema';
import { SITE_URL } from '@/lib/utils';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  return study
    ? createPageMetadata({
        title: study.title,
        description: study.summary,
        path: `/case-studies/${slug}/`,
      })
    : {};
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();
  return (
    <PageWrapper trail={`/case-studies/${slug}/`} label={study.label}>
      <SchemaGraph
        nodes={[
          {
            '@type': 'Article',
            headline: study.title,
            description: study.summary,
            about: study.label,
            keywords: study.skills,
            author: { '@id': SITE_URL + '/#person' },
            mainEntityOfPage: SITE_URL + '/case-studies/' + slug + '/',
          },
          webPageNode({
            url: `${SITE_URL}/case-studies/${slug}/`,
            name: study.title,
            description: study.summary,
            hasBreadcrumb: true,
          }),
          breadcrumbNode(`${SITE_URL}/case-studies/${slug}/`, [
            { name: 'Home', url: `${SITE_URL}/` },
            { name: 'Case studies', url: `${SITE_URL}/case-studies/` },
            { name: study.title, url: `${SITE_URL}/case-studies/${slug}/` },
          ]),
        ]}
      />
      <CaseStudy study={study} />
      <Related slug={slug} kind="case-studies" />
    </PageWrapper>
  );
}
