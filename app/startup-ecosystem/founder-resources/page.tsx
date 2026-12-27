import Link from 'next/link';
import ResourceExplorer from '@/components/Founders/ResourceExplorer';
import { SchemaGraph } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import { founderNoteCount, founderTopics } from '@/data/founder-resources';
import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbNode, webPageNode } from '@/lib/schema';
import { AUTHOR_NAME, SITE_URL } from '@/lib/utils';

const path = '/startup-ecosystem/founder-resources/';
const title = 'Founder resource library: startup strategy and execution';
const description =
  'Arun Vithyasegar’s topic-wise founder resources: YC Startup School notes, Stanford First 100 Days lectures and practical startup strategy exercises for India and beyond.';
const notesUrl =
  'https://app.notion.com/p/YC-Startup-School-Notes-60c4d4e32c5f415c90c6f35e6d6f51ee?source=copy_link';
const playlistUrl =
  'https://youtube.com/playlist?list=PLoROMvodv4rNpMrTeeh-627Lajh6uSUgY&si=dSwB0FmvpVrtgo9m';

export const metadata = createPageMetadata({ title, description, path });

export default function FounderResourcesPage() {
  const url = `${SITE_URL}${path}`;
  return (
    <PageWrapper>
      <SchemaGraph
        nodes={[
          webPageNode({ url, name: title, description, hasBreadcrumb: true }),
          breadcrumbNode(url, [
            { name: 'Home', url: `${SITE_URL}/` },
            {
              name: 'Startup ecosystem',
              url: `${SITE_URL}/startup-ecosystem/`,
            },
            { name: 'Founder resources', url },
          ]),
        ]}
      />
      <div className="consulting-page">
        <header className="consulting-intro">
          <p className="eyebrow">
            Founder resources · curated by {AUTHOR_NAME}
          </p>
          <h1 className="page-title">Founder resource library</h1>
          <p className="page-subtitle">
            {founderTopics.length} strategic topics, {founderNoteCount} linked
            notes, a Stanford lecture playlist and concrete exercises.
          </p>
          <p>
            Start with the decision you need to make this week, explore the
            original material, and produce one piece of evidence you can discuss
            with your team or incubator.
          </p>
          <div className="expertise-actions">
            <a className="button" href="#strategy-library">
              Find a strategy topic →
            </a>
            <Link
              className="button button-secondary"
              href="/startup-ecosystem/"
            >
              Back to founder hub
            </Link>
          </div>
        </header>
        <section
          className="consulting-section"
          aria-labelledby="venture-capital-ai"
        >
          <p className="eyebrow">Market intelligence · external reading</p>
          <h2 id="venture-capital-ai">Venture capital &amp; AI</h2>
          <ul className="service-grid founder-source-grid">
            <li className="service-card">
              <h3>
                <a
                  href="https://tinyurl.com/AVCJAnuvratJain"
                  target="_blank"
                  rel="noreferrer"
                >
                  AI consumes Asia’s VC industry
                  <span aria-hidden="true"> ↗</span>
                </a>
              </h3>
              <p>
                AVCJ · 16 December 2026 · External PDF via Google Drive.
                Access may require sign-in or permission from the file owner.
              </p>
              <p>
                Founder prompt: What evidence of durable customer demand,
                defensibility and unit economics would strengthen your next
                investor conversation?
              </p>
              <a href="#capital">
                Explore capital strategy &amp; investor readiness
              </a>
            </li>
          </ul>
        </section>
        <ResourceExplorer />
        <section
          className="consulting-section"
          aria-labelledby="original-sources"
        >
          <h2 id="original-sources">Original learning collections</h2>
          <ul className="service-grid founder-source-grid">
            <li className="service-card">
              <h3>
                <a href={notesUrl}>YC Startup School Notes</a>
              </h3>
              <p>
                My published Notion collection, with lecture notes, articles and
                interviews. The library above organises its entries by decision
                rather than by the original order.
              </p>
            </li>
            <li className="service-card">
              <h3>
                <a href={playlistUrl}>Startup School: The First 100 Days</a>
              </h3>
              <p>
                Stanford CS183F, Spring 2017. Watch the original lecture
                playlist on YouTube and use the exercises in the library to
                connect what you learn to your own startup.
              </p>
              <a href="https://legacy.cs.stanford.edu/courses/schedules/2016-2017.spring.php">
                Stanford course schedule
              </a>
            </li>
            <li className="service-card">
              <h3>
                <a href="https://www.startupschool.org/curriculum">
                  Official YC Startup School curriculum
                </a>
              </h3>
              <p>
                Explore the current curriculum and{' '}
                <a href="https://www.ycombinator.com/library">
                  YC Startup Library
                </a>{' '}
                for original material.
              </p>
            </li>
          </ul>
        </section>
        <section className="consulting-section" aria-labelledby="local-next">
          <h2 id="local-next">
            Apply these ideas in the Indian startup ecosystem
          </h2>
          <p>
            For teams in Chennai and across Tamil Nadu, connect your evidence to
            local incubation opportunities and measurable progress.
          </p>
          <ul>
            <li>
              <Link href="/startup-ecosystem/india-incubator-checklist/">
                Compare Indian startup incubators
              </Link>
            </li>
            <li>
              <Link href="/startup-ecosystem/pilot-to-purchase/">
                Prepare an industrial B2B pilot
              </Link>
            </li>
            <li>
              <Link href="/writing/a-board-ready-arr-and-kpi-dashboard/">
                Design a useful KPI dashboard
              </Link>
            </li>
            <li>
              <Link href="/startup-ecosystem/#tamil-nadu-founders">
                Explore Tamil Nadu founder resources
              </Link>
            </li>
          </ul>
          <p>
            This independent resource index links to the original materials. The
            suggested exercises are a personal learning guide, not official YC
            or Stanford coursework, admissions or endorsement.
          </p>
          <Link href="/startup-ecosystem/">
            Back to the startup ecosystem →
          </Link>
        </section>
      </div>
    </PageWrapper>
  );
}
