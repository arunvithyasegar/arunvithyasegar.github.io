import type { Metadata } from 'next';

import AboutContent from '@/components/About/Sections';
import { SchemaGraph } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import { aboutMarkdown } from '@/data/about';
import profile from '@/data/profile.json';
import { createPageMetadata } from '@/lib/metadata';
import { profilePageNode, sectionPageNodes } from '@/lib/schema';
import { AUTHOR_NAME } from '@/lib/utils';

const ABOUT_DESCRIPTION = `Learn about ${AUTHOR_NAME} - ${profile.role} at ${profile.employer} in Chennai, working on startup pipeline analytics, evaluation workflows, impact reporting and digital process design.`;

export const metadata: Metadata = createPageMetadata({
  title: 'About | Incubation Operations & Startup Analytics',
  description: ABOUT_DESCRIPTION,
  path: '/about/',
});

export default function AboutPage() {
  return (
    <PageWrapper trail={`/about/`}>
      <SchemaGraph
        nodes={sectionPageNodes(
          profilePageNode,
          '/about/',
          `About ${AUTHOR_NAME}`,
          ABOUT_DESCRIPTION,
        )}
      />
      <section className="about-page">
        <header className="about-header">
          <h1 className="page-title">About {AUTHOR_NAME}</h1>
        </header>
        <AboutContent markdown={aboutMarkdown} />
      </section>
    </PageWrapper>
  );
}
