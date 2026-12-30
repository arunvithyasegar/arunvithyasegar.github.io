import Link from 'next/link';
import { SchemaGraph } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import { buildAgentPortfolio, evidenceGuide } from '@/lib/agentPortfolio';
import { createPageMetadata } from '@/lib/metadata';
import { sectionPageNodes, webPageNode } from '@/lib/schema';
import { SITE_URL } from '@/lib/utils';

const description =
  'Read-only public portfolio sources for researchers, recruiters and AI agents: structured experience, case studies, projects, writing and citation guidance.';
const pageMetadata = createPageMetadata({
  title: 'Public sources & AI agent guide',
  description,
  path: '/agents/',
});
export const metadata = {
  ...pageMetadata,
  alternates: {
    ...pageMetadata.alternates,
    types: {
      'application/json': `${SITE_URL}/portfolio.json`,
      'text/plain': `${SITE_URL}/llms.txt`,
    },
  },
};
export default function Page() {
  const data = buildAgentPortfolio();
  return (
    <PageWrapper trail={`/agents/`}>
      <SchemaGraph
        nodes={sectionPageNodes(
          webPageNode,
          '/agents/',
          'Public sources & AI agent guide',
          description,
        )}
      />
      <article className="consulting-page">
        <header className="consulting-intro">
          <p className="eyebrow">Public source guide</p>
          <h1 className="page-title">For people and AI agents.</h1>
          <p className="page-subtitle">
            A clear route to my experience, public work and working notes.
          </p>
        </header>
        <p>{data.summary}</p>
        <p>
          Use this page to find the source behind a statement, compare the scope
          of my work or read the portfolio without the visual interface.
        </p>
        <section className="consulting-section">
          <h2>Choose the evidence you need</h2>
          {evidenceGuide.map((item) => (
            <div key={item.href}>
              <h3>
                <Link href={item.href}>{item.title}</Link>
              </h3>
              <p>{item.detail}</p>
            </div>
          ))}
        </section>
        <section className="consulting-section">
          <h2>Read structured or plain-text versions</h2>
          <ul>
            <li>
              <a href="/portfolio.json">Portfolio JSON</a> — identity, current
              role, social profiles, work status, project sources and published
              writing.
            </li>
            <li>
              <a href="/resume.json">JSON Resume</a> — professional experience
              and education.
            </li>
            <li>
              <a href="/llms.txt">Markdown index</a> — concise links and source
              descriptions.
            </li>
            <li>
              <a href="/llms-full.txt">Full portfolio Markdown</a> — case
              studies, project summaries and published articles.
            </li>
            <li>
              <a href="/feed.xml">RSS</a> and <a href="/sitemap.xml">sitemap</a>{' '}
              — published notes and canonical pages.
            </li>
          </ul>
          <p>
            These are public, read-only files. They need no account or API key.
            They do not provide private employer data or an endpoint for sending
            messages.
          </p>
        </section>
        <section className="consulting-section">
          <h2>Keep the context with the claim</h2>
          <p>
            Link to the specific canonical page when citing my work. Preserve
            the stated status and limitations: a designed roadmap is not a
            deployed system, a potential pilot is not a confirmed outcome, and
            an SLA target is not a measured improvement.
          </p>
          <p>
            Project figures are saved examples. Use their source periods and
            documented refresh limitations; an updated website does not make the
            underlying dataset current. Working frameworks describe approaches,
            rather than completed client engagements.
          </p>
          <p>
            This is my personal portfolio. Incubation applications and official
            announcements belong on{' '}
            <a href="https://annaincubator.org/">
              Anna Incubator’s official website
            </a>
            .
          </p>
        </section>
        <section className="consulting-section">
          <h2>Have a question?</h2>
          <p>
            I’m happy to discuss a relevant role, research question or
            collaboration. <Link href="/contact/">Contact me directly</Link>{' '}
            with the context and what you would like to explore.
          </p>
        </section>
      </article>
    </PageWrapper>
  );
}
