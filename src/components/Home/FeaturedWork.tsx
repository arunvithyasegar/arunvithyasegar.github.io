import Link from 'next/link';
import { shipped } from '@/data/projects';
import ProjectPreview from './ProjectPreview';

const titles = [
  'What can headline sentiment tell us about media coverage?',
  'Which markets drive electrical machinery exports?',
];
const meanings = [
  'Explore positive, neutral and negative headline patterns in a small sample; review the text and model limits before drawing conclusions.',
  'Compare export concentration and volatility across markets rather than relying only on totals.',
];
export default function FeaturedWork() {
  return (
    <section
      id="public-projects"
      className="p-section"
      aria-labelledby="public-work"
    >
      <div className="section-header">
        <h2 className="section-heading" id="public-work">
          Public data projects
        </h2>
        <Link className="p-section-action" href="/projects/">
          All projects <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="p-projects">
        {shipped.slice(0, 2).map((project, index) => (
          <article key={project.title} className="p-project">
            <ProjectPreview trade={index === 1} />
            <div className="p-project-body">
              <span className="p-tag">
                Public project ·{' '}
                {index === 0 ? 'Language & perception' : 'Markets & trade'}
              </span>
              <h3>{titles[index]}</h3>
              <p>{meanings[index]}</p>
              <ul className="p-tools" aria-label="Tools used">
                {project.tech?.slice(0, 3).map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
              <Link
                className="p-project-detail"
                href={`/projects/${project.slug}/`}
              >
                Explore method and findings <span aria-hidden="true">→</span>
              </Link>
              <div className="p-project-actions">
                <a
                  href={project.dashboard}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} dashboard (opens in a new tab)`}
                >
                  Open dashboard <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} code (opens in a new tab)`}
                >
                  View code <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
