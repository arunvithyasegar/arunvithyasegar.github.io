import type { Metadata } from 'next';
import Link from 'next/link';
import Entry from '@/components/Projects/Entry';
import ResearchProjects from '@/components/Projects/ResearchProjects';
import VentureWork from '@/components/Projects/VentureWork';
import { SchemaGraph } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import { archive } from '@/data/projects';
import { createPageMetadata } from '@/lib/metadata';
import { collectionPageNode, sectionPageNodes } from '@/lib/schema';
import { AUTHOR_NAME } from '@/lib/utils';

const description =
  'Explore my startup application tracker, agricultural supply-chain analysis and programme reports, plus public notebooks on news sentiment and trade.';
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
    <PageWrapper trail="/projects/">
      <SchemaGraph
        nodes={sectionPageNodes(
          collectionPageNode,
          '/projects/',
          'Selected Work',
          description,
        )}
      />
      <div className="projects-page">
        <header className="work-intro">
          <h1 className="page-title">Selected work</h1>
          <p className="page-prose">
            I track applications and report on startup programmes at Anna
            Incubator in Chennai. Earlier, I analysed agricultural supply chains
            at payAgri.
          </p>
          <nav className="work-links" aria-label="Selected work sections">
            <a href="#selected-work">Case studies</a>
            <a href="#projects-selected">Public data projects</a>
            <a href="#projects-archive">Archive</a>
            <a href="#monthly-datasets">Research notes</a>
          </nav>
        </header>
        <VentureWork />
        <ResearchProjects />
        <section
          id="projects-archive"
          className="work-section"
          aria-labelledby="earlier-title"
        >
          <header className="section-header">
            <h2 className="section-heading" id="earlier-title">
              Earlier notebooks
            </h2>
            <span className="section-header-meta">Kaggle</span>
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
          className="work-section"
          aria-labelledby="notes-title"
        >
          <header className="section-header">
            <h2 className="section-heading" id="notes-title">
              Research notes
            </h2>
            <span className="section-header-meta">Planned</span>
          </header>
          <p className="page-prose">
            I’m planning a monthly research note on a single dataset, including
            the question, source, findings and limits. My current research plan
            looks at{' '}
            <Link href="/case-studies/agri-commodity-intelligence/">
              seasonal movements in commodity prices
            </Link>
            .
          </p>
        </section>
        <nav
          className="work-links"
          aria-label="Experience and contact"
          id="work-contact-title"
        >
          <Link href="/resume/">View resume</Link>
          <Link href="/services/">Explore my methods</Link>
          <Link href="/contact/">Get in touch</Link>
        </nav>
      </div>
    </PageWrapper>
  );
}
