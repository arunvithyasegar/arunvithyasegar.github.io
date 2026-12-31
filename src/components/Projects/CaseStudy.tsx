import Link from 'next/link';
import { type CaseStudyRecord, caseStudies } from '@/data/caseStudies';
export default function CaseStudy({ study }: { study: CaseStudyRecord }) {
  const published = caseStudies.filter(
    (item) => item.status !== 'In development',
  );
  const currentIndex = published.findIndex((item) => item.slug === study.slug);
  const nextStudy = published[(currentIndex + 1) % published.length];
  const sections = [
    ['Decision and output', study.result],
    ['Context', study.problem],
    ['My contribution', study.role],
    ['Approach', study.approach],
    ['Tools and evidence', study.tools],
    ['Next step', study.next],
  ];
  return (
    <article className="consulting-page case-reading">
      <Link className="case-back" href="/case-studies/">
        ← All case studies
      </Link>
      <header className="consulting-intro">
        <p className="eyebrow">
          {study.label} · {study.status}
        </p>
        <h1 className="page-title">{study.title}</h1>
        <p className="page-subtitle">{study.summary}</p>
        <p>{study.scope}</p>
      </header>
      {study.slug === 'startup-kpi-dashboard' && (
        <section className="case-workflow" aria-labelledby="sample-tracker">
          <h2 id="sample-tracker">
            Application tracker: illustrative snapshot
          </h2>
          <p>
            Fictional records, not actual applications or reported performance.
            Example review date: 31 December. Deadline = formal receipt + 30
            days.
          </p>
          <div className="service-grid">
            <div className="service-card">
              <h3>Demo A · overdue</h3>
              <p>Received 25 Nov · due 25 Dec</p>
              <p>Owner: reviewer A · Next: request missing evidence</p>
            </div>
            <div className="service-card">
              <h3>Demo B · approaching due date</h3>
              <p>Received 5 Dec · due 4 Jan</p>
              <p>Owner: reviewer B · Next: schedule review</p>
            </div>
            <div className="service-card">
              <h3>Demo C · in review</h3>
              <p>Received 20 Dec · due 19 Jan</p>
              <p>Owner: reviewer C · Next: prepare assessment</p>
            </div>
          </div>
          <p>
            The snapshot tells a coordinator which follow-up takes priority.
            This is a deadline target, not a measurement of processing speed.
          </p>
        </section>
      )}
      {study.slug === 'programme-impact-reporting' && (
        <section className="case-workflow" aria-labelledby="sample-impact">
          <h2 id="sample-impact">
            Evidence classification: illustrative example
          </h2>
          <div className="service-grid">
            <div className="service-card">
              <h3>Confirmed</h3>
              <p>
                Industry interaction documented in an event report. Record
                source and date.
              </p>
            </div>
            <div className="service-card">
              <h3>Follow-up only</h3>
              <p>
                Potential pilot discussed. Track the next conversation; do not
                count as a commissioned pilot or sale.
              </p>
            </div>
          </div>
          <p>
            Fictional examples of status classification, not actual ETM records.
          </p>
        </section>
      )}
      {study.slug === 'agri-supply-operations' && (
        <section className="case-workflow" aria-labelledby="sample-kpi">
          <h2 id="sample-kpi">Illustrative operations scorecard</h2>
          <p>Example KPI definitions, not actual payAgri values.</p>
          <div className="service-grid">
            <div className="service-card">
              <h3>Orders pending</h3>
              <p>Count distinct order IDs not completed; investigate aging.</p>
            </div>
            <div className="service-card">
              <h3>Received vs planned</h3>
              <p>Compare quantity received against planned procurement.</p>
            </div>
            <div className="service-card">
              <h3>Data exceptions</h3>
              <p>Flag missing identifiers or quantity fields for validation.</p>
            </div>
          </div>
        </section>
      )}
      {study.workflow.length > 0 &&
        ![
          'startup-kpi-dashboard',
          'programme-impact-reporting',
          'agri-supply-operations',
        ].includes(study.slug) && (
          <section className="case-workflow" aria-labelledby="workflow-title">
            <h2 id="workflow-title">How the workflow fits together</h2>
            <p>
              Illustrative sequence based on my role summary; not an internal
              system screenshot.
            </p>
            <ol>
              {study.workflow.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
        )}
      {sections.map(([heading, body]) => (
        <section className="consulting-section" key={heading}>
          <h2>{heading}</h2>
          <p>{body}</p>
        </section>
      ))}
      <p>
        <strong>Applied skills:</strong> {study.skills.join(' · ')}
      </p>
      <p>
        <Link href={study.record}>View the experience record</Link> ·{' '}
        <Link href="/case-studies/">All case studies</Link> ·{' '}
        <Link href="/contact/">Get in touch</Link>
      </p>
      {nextStudy && (
        <nav className="case-next" aria-label="Continue exploring">
          <p className="eyebrow">Explore another case study</p>
          <Link href={`/case-studies/${nextStudy.slug}/`}>
            {nextStudy.title} <span aria-hidden="true">→</span>
          </Link>
        </nav>
      )}
    </article>
  );
}
