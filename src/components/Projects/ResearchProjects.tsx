import Link from 'next/link';
import { datasets } from '@/data/datasets';
import { shipped } from '@/data/projects';

/** Real figures re-rendered from the public notebooks' saved Plotly data. */
function ProjectPreview({ trade = false }: { trade?: boolean }) {
  const image = trade
    ? '/images/projects/trade-export-output.webp'
    : '/images/projects/news-sentiment-output.webp';
  const notebook = trade
    ? 'https://github.com/arunvithyasegar/UN_Trade/blob/26ab95a863fac9a0dc50128d83f6410616c702ad/Trade_Data_Analysis_Global_Exports_of_Electrical_Machinery_(HS_Code_85).ipynb'
    : 'https://github.com/arunvithyasegar/News_sentiment_Analysis/blob/ca44b2e65cf2dfabf3269c2d2c0b9d0481df21a6/News_Sentiment_analysis.ipynb';
  return (
    <figure>
      <a
        href={image}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View full ${trade ? 'trade analysis' : 'news sentiment'} figure (opens in a new tab)`}
      >
        {/* biome-ignore lint/performance/noImgElement: Static export uses optimised local WebP without the next/image runtime. */}
        <img
          src={image}
          width={1200}
          height={650}
          loading="lazy"
          decoding="async"
          alt={
            trade
              ? 'India’s electrical machinery exports dipped in 2020 before rising to nearly USD 40 billion in 2024, above Armenia and Bosnia and Herzegovina.'
              : 'Saved news sentiment analysis: 14 neutral headlines, 4 negative, and 2 positive in this sample.'
          }
        />
      </a>
      <figcaption>
        Saved notebook output{' '}
        <a href={notebook} target="_blank" rel="noopener noreferrer">
          Source notebook <span aria-hidden="true">→</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  );
}

export default function ResearchProjects() {
  return (
    <section
      id="projects-selected"
      className="work-section"
      aria-labelledby="research-title"
    >
      <header className="section-header">
        <h2 className="section-heading" id="research-title">
          Public data projects
        </h2>
        <span className="section-header-meta">Saved notebook figures</span>
      </header>
      <div className="research-work-grid">
        {datasets.map((dataset) => (
          <article key={dataset.slug}>
            <ProjectPreview trade={dataset.slug === 'un-trade'} />
            <h3>
              <Link href={`/projects/${dataset.slug}/`}>
                {dataset.question}
              </Link>
            </h3>
            <p>{dataset.findings}</p>
            <details className="work-detail">
              <summary>Sources, methods and limitations</summary>
              <div>
                <p>{dataset.source}</p>
                <p>{dataset.method}</p>
                <p>{dataset.limitations}</p>
                <p>{dataset.updated}</p>
              </div>
            </details>
            <nav className="work-links" aria-label={dataset.title}>
              <Link href={`/projects/${dataset.slug}/`}>
                Method and findings
              </Link>
              <a href={dataset.code} target="_blank" rel="noopener noreferrer">
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
              {dataset.dashboard && (
                <a
                  href={dataset.dashboard}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Dashboard demo
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </nav>
          </article>
        ))}
      </div>

      <header className="section-header">
        <h2 className="section-heading">Agricultural concepts</h2>
        <span className="section-header-meta">2024</span>
      </header>
      <p className="projects-group-note">
        These early designs have no public files or validation metrics.
      </p>
      {shipped
        .filter((item) => !item.slug)
        .map((item) => (
          <details className="work-detail" key={item.title}>
            <summary>{item.title}</summary>
            <div>
              <p>{item.desc}</p>
              <p className="work-caption">{item.tech?.join(' · ')}</p>
            </div>
          </details>
        ))}
    </section>
  );
}
