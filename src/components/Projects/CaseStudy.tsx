import Link from 'next/link';
import PipelineDemo from '@/components/Home/PipelineDemo';
import type { CaseStudyRecord } from '@/data/caseStudies';

export default function CaseStudy({ study }: { study: CaseStudyRecord }) {
  return (
    <article className="work-story">
      <header className="work-intro">
        <p className="work-caption">
          <Link href="/case-studies/">All case studies</Link> / {study.label}
        </p>
        <h1 className="page-title">{study.title}</h1>
        <p className="page-prose">{study.summary}</p>
        <p className="work-caption">
          {study.status} · {study.skills.join(' · ')}
        </p>
      </header>

      {study.slug === 'startup-kpi-dashboard' && (
        <div className="work-demo">
          <PipelineDemo />
          <p className="work-caption">
            Try the fictional records. Select Overdue, then View queue to see
            who needs to act first.
          </p>
        </div>
      )}

      {study.examples && (
        <table className="work-examples">
          <caption>Illustrative examples</caption>
          <thead>
            <tr>
              <th scope="col">What the record says</th>
              <th scope="col">What I would do</th>
            </tr>
          </thead>
          <tbody>
            {study.examples.map(({ observation, action }) => (
              <tr key={observation}>
                <th scope="row">{observation}</th>
                <td>{action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <section className="work-step">
        <h2 className="section-heading">The decision</h2>
        <p>{study.problem}</p>
      </section>
      <section className="work-step">
        <h2 className="section-heading">My contribution</h2>
        <div>
          <p>{study.role}</p>
          <p>{study.approach}</p>
        </div>
      </section>
      <section className="work-step">
        <h2 className="section-heading">Result</h2>
        <p>{study.result}</p>
      </section>
      <section className="work-step">
        <h2 className="section-heading">Next step</h2>
        <p>{study.next}</p>
      </section>

      <nav aria-label="Related work" className="work-links">
        <Link href={study.record}>
          {study.record === '/projects/' ? 'All work' : 'View experience'}
        </Link>
        <Link href="/contact/">Get in touch</Link>
      </nav>
    </article>
  );
}
