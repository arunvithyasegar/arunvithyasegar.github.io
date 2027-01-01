import Link from 'next/link';
import { type CaseStudyRecord, featuredCaseStudies } from '@/data/caseStudies';
import { venturePeriod, ventureWork } from '@/data/ventureWork';

export function CaseStudyList({ studies }: { studies: CaseStudyRecord[] }) {
  return (
    <ul className="work-stories">
      {studies.map((study) => (
        <li key={study.slug}>
          <Link href={`/case-studies/${study.slug}/`}>
            <span className="work-caption">{study.label}</span>
            <div>
              <h3>{study.title}</h3>
              <p>{study.summary}</p>
            </div>
            <span aria-hidden="true">→</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function VentureWork() {
  return (
    <section
      id="selected-work"
      className="work-section"
      aria-labelledby="professional-work"
    >
      <header className="section-header" id="work-case-heading">
        <h2 className="section-heading" id="professional-work">
          Professional case studies
        </h2>
        <Link href="/case-studies/">All case studies →</Link>
      </header>
      <CaseStudyList studies={featuredCaseStudies} />

      <header className="section-header">
        <h2 className="section-heading">My work at Anna Incubator</h2>
        <p className="section-header-meta">{venturePeriod}</p>
      </header>
      <p className="projects-group-note">
        Select a responsibility to see my contribution. Founder and committee
        records stay private.
      </p>
      {ventureWork.map((item) => (
        <details id={item.id} className="work-detail" key={item.id}>
          <summary>
            {item.title}
            <span className="work-caption">{item.status}</span>
          </summary>
          <div>
            <p>
              {item.context} {item.role}
            </p>
            <p>{item.approach}</p>
            <p>{item.outcome}</p>
            <p className="work-caption">{item.tools.join(' · ')}</p>
            <p>
              <strong>Next step</strong> · {item.next}
            </p>
            <p className="work-caption">
              Example steps · {item.workflow.join(' → ')}
            </p>
            <p>
              <Link href={item.evidence}>{item.evidenceLabel}</Link>
            </p>
          </div>
        </details>
      ))}
    </section>
  );
}
