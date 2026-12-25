import Link from 'next/link';
import { type CaseStudyRecord, caseStudies } from '@/data/caseStudies';
export default function CaseStudy({ study }: { study: CaseStudyRecord }) {
  const published = caseStudies.filter(
    (item) => item.status !== 'In development',
  );
  const currentIndex = published.findIndex((item) => item.slug === study.slug);
  const nextStudy = published[(currentIndex + 1) % published.length];
  const sections = [
    ['Context', study.problem],
    ['My contribution', study.role],
    ['Approach', study.approach],
    ['Tools and evidence', study.tools],
    ['Output and limits', study.result],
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
      {study.workflow.length > 0 && (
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
