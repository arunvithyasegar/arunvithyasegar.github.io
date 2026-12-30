import Link from 'next/link';
import { datasets } from '@/data/datasets';
import { shipped } from '@/data/projects';

const notes: Record<
  string,
  {
    source: string;
    question: string;
    method: string;
    finding: string;
    limitations: string;
    status: string;
  }
> = {
  'Agricultural Market Price Prediction': {
    source:
      'Historical price, weather and economic features; source datasets and geography are not published in this portfolio.',
    question:
      'How could historical features support an agricultural commodity price experiment?',
    method:
      'An experimental machine-learning approach using historical price, weather and economic features. Validation details are not public.',
    finding:
      'An exploratory model is described; evaluation metrics and reproducible outputs have not been published.',
    limitations:
      'Performance depends on data quality, geography, target market and validation period. This is not a production forecasting system.',
    status: 'Exploratory model',
  },
  'Farm Management Dashboard': {
    source:
      'Farm input, output and profitability concepts. No private farm records or public dataset are attached.',
    question:
      'How can inputs, outputs and profitability be organised into an operational view?',
    method:
      'Power BI dashboard framework using SQL, DAX and data modelling concepts.',
    finding:
      'A dashboard design approach for farm operational performance; a live private-farm deployment is not claimed.',
    limitations:
      'No public dashboard, model file or measured operating improvement is available here.',
    status: 'Designed framework',
  },
};
export default function ResearchProjects() {
  return (
    <section
      id="projects-selected"
      className="work-section"
      aria-labelledby="research-title"
    >
      <header className="work-section-head">
        <p className="eyebrow">Public methods &amp; analytical exploration</p>
        <h2 id="research-title">Data &amp; Research Projects</h2>
        <p>
          Two projects include public code and saved outputs. Two earlier
          analytical concepts are documented with their evidence gaps.
        </p>
      </header>
      <div className="research-work-grid">
        {shipped.map((project) => {
          const dataset = datasets.find((item) => item.slug === project.slug);
          const note = notes[project.title];
          const status = dataset
            ? 'Public notebook & saved output'
            : note.status;
          return (
            <article className="research-work-card" key={project.title}>
              <header>
                <span className="work-status">{status}</span>
                <p className="work-period">
                  {project.yearOnly
                    ? project.date.slice(0, 4)
                    : 'Project year not documented'}
                </p>
                <h3>{project.title}</h3>
                <p>{project.whyItMatters ?? project.desc}</p>
              </header>
              {dataset && (
                <figure className="research-output">
                  {/* biome-ignore lint/performance/noImgElement: Real local notebook output, lazy-loaded without image runtime. */}
                  <img
                    src={
                      dataset.slug === 'un-trade'
                        ? '/images/projects/trade-export-output.webp'
                        : '/images/projects/news-sentiment-output.webp'
                    }
                    width={1200}
                    height={650}
                    loading="lazy"
                    decoding="async"
                    alt={
                      dataset.slug === 'un-trade'
                        ? 'India’s electrical machinery exports dipped in 2020 before rising to nearly USD 40 billion in 2024, above Armenia and Bosnia Herzegovina.'
                        : 'Saved sentiment classification: 14 neutral, 4 negative and 2 positive headlines.'
                    }
                  />
                  <figcaption>
                    Saved notebook output · historical example
                  </figcaption>
                </figure>
              )}
              {dataset && (
                <div className="research-links">
                  <Link href={`/projects/${dataset.slug}/`}>
                    Methodology and source notes →
                  </Link>
                  <a
                    href={project.dashboard}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Dashboard demo ↗
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source code ↗
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              )}
              <details className="work-detail">
                <summary>Question, findings and limitations</summary>
                <dl>
                  <dt>Research question</dt>
                  <dd>{project.question ?? note.question}</dd>
                  <dt>Data source</dt>
                  <dd>{dataset?.source ?? note.source}</dd>
                  <dt>Method</dt>
                  <dd>{dataset?.method ?? note.method}</dd>
                  <dt>Key finding / output</dt>
                  <dd>{dataset?.findings ?? note.finding}</dd>
                  <dt>Limitations</dt>
                  <dd>{dataset?.limitations ?? note.limitations}</dd>
                  <dt>Tools</dt>
                  <dd>{project.tech?.join(' · ')}</dd>
                  <dt>Evidence</dt>
                  <dd>
                    {dataset
                      ? dataset.updated
                      : 'Public artefact not published. The method above is a descriptive summary, not independent evidence of model performance or deployment.'}
                  </dd>
                </dl>
              </details>
            </article>
          );
        })}
      </div>
    </section>
  );
}
