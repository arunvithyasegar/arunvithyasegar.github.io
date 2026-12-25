import Link from 'next/link';
import { SchemaGraph } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import { founderTopics } from '@/data/founder-resources';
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
  const noteCount = founderTopics.reduce(
    (total, topic) => total + topic.notes.length,
    0,
  );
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
          <h1 className="page-title">{title}</h1>
          <p className="page-subtitle">
            Seven strategic topics, {noteCount} linked notes, a Stanford lecture
            playlist and concrete exercises.
          </p>
          <p>
            Start with the decision you need to make this week, explore the
            original material, and produce one piece of evidence you can discuss
            with your team or incubator.
          </p>
        </header>
        <section
          className="consulting-section"
          aria-labelledby="original-sources"
        >
          <h2 id="original-sources">Original learning collections</h2>
          <ul className="advisory-list">
            <li>
              <h3>
                <a href={notesUrl}>YC Startup School Notes</a>
              </h3>
              <p>
                My published Notion collection, with lecture notes, articles and
                interviews. The links below organise its entries by decision
                rather than by the original order.
              </p>
            </li>
            <li>
              <h3>
                <a href={playlistUrl}>Startup School: The First 100 Days</a>
              </h3>
              <p>
                Stanford CS183F, Spring 2017. Watch the original lecture
                playlist on YouTube and use the exercises below to connect what
                you learn to your own startup.
              </p>
              <a href="https://legacy.cs.stanford.edu/courses/schedules/2016-2017.spring.php">
                Stanford course schedule
              </a>
            </li>
            <li>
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
        <nav className="expertise-jumps" aria-label="Founder strategy topics">
          {founderTopics.map((topic) => (
            <a key={topic.id} href={`#${topic.id}`}>
              {topic.title}
            </a>
          ))}
        </nav>
        {founderTopics.map((topic) => (
          <section
            key={topic.id}
            id={topic.id}
            className="consulting-section"
            aria-labelledby={`${topic.id}-title`}
          >
            <p className="eyebrow">{topic.notes.length} linked notes</p>
            <h2 id={`${topic.id}-title`}>{topic.title}</h2>
            <p>{topic.description}</p>
            <ul>
              {topic.notes.map((note) => (
                <li key={note.url}>
                  <a href={note.url}>{note.title}</a>
                </li>
              ))}
            </ul>
            <h3>Put it into practice</h3>
            <p>{topic.exercise}</p>
          </section>
        ))}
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
