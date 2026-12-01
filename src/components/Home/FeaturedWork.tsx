import Link from 'next/link';
import { shipped } from '@/data/projects';
import ProjectPreview from './ProjectPreview';

const titles = [
  'A sentiment dashboard for exploring media coverage',
  'Trade intelligence for comparing export concentration and volatility',
];
const meanings = [
  'Make patterns in coverage easier to question—not a substitute for interpreting the source.',
  'Look beyond an export total to understand how trade patterns differ across markets.',
];
export default function FeaturedWork() {
  return (
    <section
      id="public-projects"
      className="p-section"
      aria-labelledby="public-work"
    >
      <div className="p-section-head">
        <div>
          <p className="p-section-num">01 / Work</p>
          <h2 id="public-work">Public data projects</h2>
        </div>
        <p>
          Real questions. Open methods.
          <br />
          Something you can explore.{' '}
          <Link href="/projects/">All projects →</Link>
        </p>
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
              <p>{project.approach}</p>
              <p className="p-why">
                <strong>Decision supported:</strong> {meanings[index]}
              </p>
              <p className="p-why">
                <strong>Limitations:</strong>{' '}
                {index === 0
                  ? 'Automated sentiment is a screening signal, not evidence of customer intent.'
                  : 'Trade totals alone do not establish demand or investment returns.'}
              </p>
              <p>
                <Link href={`/projects/${project.slug}/`}>
                  Method, observations and limitations
                </Link>
              </p>
              <ul className="p-tools" aria-label="Tools used">
                {project.tech?.slice(0, 3).map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
              <div className="p-project-actions">
                <a
                  href={project.dashboard}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} dashboard (opens in a new tab)`}
                >
                  Open dashboard <span aria-hidden="true">→</span>
                </a>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} code (opens in a new tab)`}
                >
                  View code <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
