import Link from 'next/link';
import { datasets } from '@/data/datasets';
import ProjectPreview from './ProjectPreview';

const projects = {
  'news-sentiment': {
    title: 'Reading the tone of news coverage',
    observation:
      'TextBlob labelled 14 of 20 headlines neutral. I’d read the six outliers first to check what the model picked up.',
  },
  'un-trade': {
    title: 'Comparing electrical machinery exports',
    observation:
      'India’s exports rose sharply after 2020. I used UN trade data to compare that trend with Armenia and Bosnia and Herzegovina.',
  },
};

export default function FeaturedWork() {
  return (
    <section
      id="public-projects"
      className="home-section"
      aria-labelledby="public-work"
    >
      <div className="home-heading">
        <h2 id="public-work">Public data projects</h2>
      </div>
      <div className="home-projects">
        {datasets.map(({ slug, title, dashboard, code }) => {
          if (slug !== 'news-sentiment' && slug !== 'un-trade') return null;
          const story = projects[slug];
          return (
            <article key={slug}>
              <ProjectPreview trade={slug === 'un-trade'} />
              <h3>
                <Link href={`/projects/${slug}/`}>{story.title}</Link>
              </h3>
              <p>{story.observation}</p>
              <div className="home-links">
                <Link href={`/projects/${slug}/`}>
                  Analysis <span aria-hidden="true">→</span>
                </Link>
                <a
                  href={dashboard}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${title} dashboard (opens in a new tab)`}
                >
                  Dashboard{' '}
                  <span className="diagonal-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
                <a
                  href={code}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${title} code (opens in a new tab)`}
                >
                  Code{' '}
                  <span className="diagonal-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
