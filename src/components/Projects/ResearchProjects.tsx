import Link from 'next/link';
import ProjectPreview from '@/components/Home/ProjectPreview';
import { datasets } from '@/data/datasets';
import { shipped } from '@/data/projects';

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
            <nav className="work-links" aria-label={dataset.title}>
              <Link href={`/projects/${dataset.slug}/`}>
                Method and findings
              </Link>
              <a href={dataset.code}>GitHub</a>
              {dataset.dashboard && <a href={dataset.dashboard}>Dashboard</a>}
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
