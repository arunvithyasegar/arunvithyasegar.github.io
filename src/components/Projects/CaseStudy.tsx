import Link from 'next/link';
import PipelineDemo from '@/components/Home/PipelineDemo';
import { type CaseStudyRecord, caseStudies } from '@/data/caseStudies';

export default function CaseStudy({ study }: { study: CaseStudyRecord }) {
  const published = caseStudies.filter(
    (item) => item.status !== 'In development',
  );
  const currentIndex = published.findIndex((item) => item.slug === study.slug);
  const nextStudy = published[(currentIndex + 1) % published.length];
  const scorecard = study.slug === 'agri-supply-operations';
  const impact = study.slug === 'programme-impact-reporting';

  return (
    <article className="work-story">
      <header className="work-intro">
        <h1 className="page-title">{study.title}</h1>
        <p className="page-prose">{study.summary}</p>
        <p className="work-caption">
          {study.status} · {study.skills.join(' · ')}
        </p>
      </header>

      {study.slug === 'startup-kpi-dashboard' && (
        <div className="work-demo" id="sample-tracker">
          <PipelineDemo />
          <p className="work-caption">
            Select Overdue, then View queue to see who needs to act first. These
            fictional records use a target of 30 days from receipt. Actual
            processing times were not measured.
          </p>
        </div>
      )}

      {study.examples && (
        <table className="work-examples">
          <caption
            id={
              scorecard
                ? 'sample-kpi'
                : impact
                  ? 'sample-impact'
                  : 'workflow-title'
            }
          >
            {scorecard
              ? 'Illustrative operations scorecard · example definitions only'
              : impact
                ? 'Illustrative examples of evidence classification'
                : 'Illustrative examples'}
          </caption>
          <thead>
            <tr>
              <th scope="col">
                {scorecard ? 'Indicator' : 'What the record says'}
              </th>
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
        <Link href="/case-studies/">All case studies</Link>
      </nav>
      {nextStudy && nextStudy.slug !== study.slug && (
        <nav className="work-more" aria-label="Continue exploring">
          <p className="work-caption">Next case study</p>
          <Link href={`/case-studies/${nextStudy.slug}/`}>
            {nextStudy.title} <span aria-hidden="true">→</span>
          </Link>
        </nav>
      )}
    </article>
  );
}
