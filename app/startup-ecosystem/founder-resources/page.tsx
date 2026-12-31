import Link from 'next/link';
import AiSkillTree from '@/components/Founders/AiSkillTree';
import HackerNewsInsights from '@/components/Founders/HackerNewsInsights';
import ResourceExplorer from '@/components/Founders/ResourceExplorer';
import { SchemaGraph } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import { founderNoteCount, founderTopics } from '@/data/founder-resources';
import { feeds } from '@/data/hackerNews';
import { createPageMetadata } from '@/lib/metadata';
import { breadcrumbNode, webPageNode } from '@/lib/schema';
import { AUTHOR_NAME, SITE_URL } from '@/lib/utils';

const path = '/startup-ecosystem/founder-resources/';
const title = 'Founder resource library: startup strategy and execution';
const description =
  'Find YC Startup School notes, Stanford lectures, an AI skill tree and practical founder guides for incubator applications, pilots and startup KPIs.';
const notesUrl =
  'https://app.notion.com/p/YC-Startup-School-Notes-60c4d4e32c5f415c90c6f35e6d6f51ee?source=copy_link';
const playlistUrl =
  'https://youtube.com/playlist?list=PLoROMvodv4rNpMrTeeh-627Lajh6uSUgY&si=dSwB0FmvpVrtgo9m';

export const metadata = createPageMetadata({ title, description, path });

export default function FounderResourcesPage() {
  const url = `${SITE_URL}${path}`;
  return (
    <PageWrapper trail={`/startup-ecosystem/founder-resources/`}>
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
            Score your incubation application, compare programmes and plan a B2B
            pilot that a buyer might pay for.
          </p>
          <p>
            Start with a practical tool. Use the learning library when you need
            context for your next decision.
          </p>
        </header>
        <section
          className="consulting-section"
          aria-labelledby="founder-tool-title"
        >
          <h2 id="founder-tool-title">Choose your next decision</h2>
          <div className="service-grid">
            <Link
              className="service-card"
              href="/startup-ecosystem/incubator-application-readiness/"
            >
              <h3>Score your incubation application</h3>
              <p>
                Test the strength of your evidence before a committee review.
              </p>
            </Link>
            <Link
              className="service-card"
              href="/startup-ecosystem/india-incubator-checklist/"
            >
              <h3>Compare incubators</h3>
              <p>Assess programme fit, terms and support.</p>
            </Link>
            <Link
              className="service-card"
              href="/startup-ecosystem/pilot-to-purchase/"
            >
              <h3>Plan a B2B pilot</h3>
              <p>Define success, scope and the buying decision.</p>
            </Link>
          </div>
          <nav
            className="expertise-jumps"
            aria-label="Learning and supporting tools"
          >
            <Link href="/writing/a-board-ready-arr-and-kpi-dashboard/">
              Track startup KPIs
            </Link>
            <a href="#strategy-library">Strategy notes</a>
            <a href="#ai-skill-tree">AI skill tree</a>
            <a href="#hacker-news-insights">Explore technology news</a>
          </nav>
          <p>
            {founderNoteCount} learning notes across {founderTopics.length}{' '}
            strategy topics support these decisions.
          </p>
        </section>
        <ResourceExplorer />
        <AiSkillTree />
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
              <Link href="/writing/yc-startup-school-notes/">
                Open the interactive YC lecture course
              </Link>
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
              <Link href="/startup-ecosystem/incubator-application-readiness/">
                Score your incubation application and pitch readiness
              </Link>
            </li>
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
        <section
          className="consulting-section"
          id="hacker-news-insights"
          aria-labelledby="hn-insights-title"
        >
          <p className="eyebrow">Optional discovery · Hacker News</p>
          <h2 id="hn-insights-title">Explore technology news</h2>
          <p>
            Browse broader technology discussions, products and questions from
            the{' '}
            <a href="https://news.ycombinator.com/">Hacker News community</a>.
            Engagement is a reading signal, not evidence of market size or
            investment performance.
          </p>
          <HackerNewsInsights feeds={feeds} />
          <p>
            Source:{' '}
            <a href="https://github.com/HackerNews/API">
              official Hacker News API
            </a>
            . GitHub imports metadata hourly and preserves successful snapshots
            in version history. The recent archive holds up to 300 stories from
            14 days. Previews link to original sources rather than reproducing
            articles.
          </p>
        </section>
      </div>
    </PageWrapper>
  );
}
