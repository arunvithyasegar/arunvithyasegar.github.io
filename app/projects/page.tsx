import type { Metadata } from 'next';
import Link from 'next/link';
import Entry from '@/components/Projects/Entry';
import ResearchProjects from '@/components/Projects/ResearchProjects';
import VentureWork from '@/components/Projects/VentureWork';
import { SchemaGraph } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import { featuredCaseStudies } from '@/data/caseStudies';
import { datasets } from '@/data/datasets';
import { archive } from '@/data/projects';
import { createPageMetadata } from '@/lib/metadata';
import { collectionPageNode, sectionPageNodes } from '@/lib/schema';
import { AUTHOR_NAME } from '@/lib/utils';

const description =
  'Selected non-confidential work in startup evaluation, incubation operations, portfolio systems, impact reporting and public-data research.';
const baseMetadata = createPageMetadata({
  title: 'Selected Work',
  description,
  path: '/projects/',
});
export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    title: `Selected Work — ${AUTHOR_NAME}`,
    description:
      'Startup pipeline systems, evaluation support, reporting and data-driven ecosystem research.',
  },
};
export default function ProjectsPage() {
  return (
    <PageWrapper trail={`/projects/`}>
      <SchemaGraph
        nodes={sectionPageNodes(
          collectionPageNode,
          '/projects/',
          'Selected Work',
          description,
        )}
      />
      <div className="projects-page selected-work-page">
        <header className="work-page-header">
          <p className="eyebrow">Venture ecosystem operations &amp; analysis</p>
          <h1 className="page-title">Selected Work</h1>
          <p className="work-page-lead">
            Operational systems, startup evaluation support, reporting and
            public-data research for startup ecosystems.
          </p>
          <p>
            Start with professional case summaries or explore public research
            projects with code and saved outputs.
          </p>
          <div className="work-actions">
            <Link className="button" href="/resume/">
              View resume
            </Link>
            <Link className="button button-secondary" href="/contact/">
              Contact me
            </Link>
          </div>
        </header>
        <nav className="work-jump-links" aria-label="Selected work sections">
          <a href="#selected-work">Ecosystem operations</a>
          <a href="#projects-selected">Data &amp; research</a>
          <a href="#projects-archive">Earlier explorations</a>
          <a href="#monthly-datasets">Research notes</a>
        </nav>
        <section className="work-section" aria-labelledby="work-case-heading">
          <h2 id="work-case-heading">Work examples</h2>
          <div className="service-grid">
            {featuredCaseStudies.map((study) => (
              <Link
                className="service-card"
                key={study.slug}
                href={`/case-studies/${study.slug}/`}
              >
                <h3>{study.title}</h3>
                <p>{study.summary}</p>
              </Link>
            ))}
          </div>
          <Link href="/case-studies/">See all case studies →</Link>
        </section>
        <VentureWork />
        <ResearchProjects />
        <section
          id="projects-archive"
          className="work-section work-archive"
          aria-labelledby="earlier-title"
        >
          <header className="work-section-head">
            <h2 id="earlier-title">Earlier Explorations</h2>
            <p>
              Agricultural data analysis and Kaggle notebooks from 2023. These
              are earlier learning projects, separate from professional
              incubation work.
            </p>
          </header>
          <ol className="projects-register">
            {archive.map((project) => (
              <li key={project.title}>
                <Entry data={project} />
              </li>
            ))}
          </ol>
        </section>
        <section
          id="monthly-datasets"
          className="work-section research-notes"
          aria-labelledby="notes-title"
        >
          <header className="work-section-head">
            <p className="work-status">Upcoming cadence</p>
            <h2 id="notes-title">Monthly Research Notes</h2>
            <p>
              A planned format: one documented data brief per month with a
              research question, source, method, findings, limitations and
              reproducible links. A regular monthly publication schedule has not
              started.
            </p>
          </header>
          <p>
            The existing project notes below are historical examples, not
            verified monthly releases. Their dataset refresh dates are not
            documented.
          </p>
          <ul>
            {datasets.map((item) => (
              <li key={item.slug}>
                <Link href={`/projects/${item.slug}/`}>{item.title}</Link> —
                existing methodology note
              </li>
            ))}
          </ul>
        </section>
        <section className="work-contact" aria-labelledby="work-contact-title">
          <h2 id="work-contact-title">Continue the conversation</h2>
          <p>
            Interested in venture operations, startup evaluation, data systems
            or ecosystem research?
          </p>
          <Link className="button" href="/contact/">
            Get in touch
          </Link>
        </section>
      </div>
    </PageWrapper>
  );
}
