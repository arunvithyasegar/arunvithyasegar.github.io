import Link from 'next/link';
import { ventureWork } from '@/data/ventureWork';
export default function VentureWork() {
  return (
    <section
      id="selected-work"
      className="work-section"
      aria-labelledby="professional-work"
    >
      <header className="work-section-head">
        <p className="eyebrow">Professional scope</p>
        <h2 id="professional-work">
          Selected Work — Startup Ecosystem Operations
        </h2>
        <p>
          Non-confidential role summaries. Internal applications, founder
          records, committee materials and confidential organisational
          information are not published.
        </p>
      </header>
      <div className="venture-work-grid">
        {ventureWork.map((item) => (
          <article id={item.id} className="venture-work-card" key={item.id}>
            <header>
              <span className="work-status">{item.status}</span>
              <p className="work-period">{item.period}</p>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
            </header>
            <div className="work-outcome">
              <h4>Outcome</h4>
              <p>{item.outcome}</p>
            </div>

            <details className="work-detail">
              <summary>Context, role &amp; evidence</summary>
              <figure className="work-flow">
                <ol>
                  {item.workflow.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <figcaption>
                  Explanatory workflow · not an internal artefact
                </figcaption>
              </figure>
              <dl>
                <dt>Context</dt>
                <dd>{item.context}</dd>
                <dt>Role</dt>
                <dd>{item.role}</dd>
                <dt>Approach</dt>
                <dd>{item.approach}</dd>
                <dt>Evidence</dt>
                <dd>
                  <Link href={item.evidence}>{item.evidenceLabel}</Link>. This
                  is a public role summary; no confidential source files are
                  attached.
                </dd>
                <dt>Tools</dt>
                <dd>{item.tools.join(' · ')}</dd>
                <dt>Status</dt>
                <dd>{item.statusDetail}</dd>
                <dt>What I would improve next</dt>
                <dd>{item.next}</dd>
              </dl>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
