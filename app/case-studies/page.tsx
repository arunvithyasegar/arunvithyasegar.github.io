import Link from 'next/link';
import { CaseStudyList } from '@/components/Projects/VentureWork';
import PageWrapper from '@/components/Template/PageWrapper';
import { caseStudies } from '@/data/caseStudies';
import { datasets } from '@/data/datasets';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Case studies',
  description:
    'How I track applications, research companies and check evidence for startup programmes at Anna Incubator.',
  path: '/case-studies/',
});

export default function Page() {
  return (
    <PageWrapper>
      <div className="projects-page">
        <header className="work-intro">
          <h1 className="page-title">Case studies</h1>
          <p className="page-prose">
            I use these questions to decide which records to check, which
            founders to follow up with and what a report can claim.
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
              </Link>
            </p>
          ))}
        </section>
      </div>
    </PageWrapper>
  );
}
