import Link from 'next/link';
import { CaseStudyList } from '@/components/Projects/VentureWork';
import { PageTrail } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import { caseStudies } from '@/data/caseStudies';
import { datasets } from '@/data/datasets';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Case studies',
  description:
    'How I track startup applications at Anna Incubator and my earlier supply-chain analysis at payAgri.',
  path: '/case-studies/',
});

export default function Page() {
  return (
    <PageWrapper trail="/case-studies/">
      <PageTrail path="/case-studies/" />
      <div className="projects-page">
        <header className="work-intro">
          <h1 className="page-title">Case studies</h1>
          <p className="page-prose">
            How I decide which applications to follow up, where supply chains
            slow down and what an impact report can claim.
          </p>
        </header>
        <section className="work-section">
          <header className="section-header">
            <h2 className="section-heading">Operations and research</h2>
            <Link href="/projects/">All work →</Link>
          </header>
          <CaseStudyList studies={caseStudies} />
        </section>
        <section className="work-section">
          <header className="section-header">
            <h2 className="section-heading">Public project examples</h2>
            <Link href="/projects/#projects-selected">See the charts →</Link>
          </header>
          {datasets.map((project) => (
            <p key={project.slug}>
              <Link href={`/projects/${project.slug}/`}>
                {project.question}
              </Link>{' '}
              · <a href={project.code}>Code</a>
              {project.dashboard && (
                <>
                  {' '}
                  · <a href={project.dashboard}>Dashboard</a>
                </>
              )}
            </p>
          ))}
        </section>
      </div>
    </PageWrapper>
  );
}
