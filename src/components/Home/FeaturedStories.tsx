import Link from 'next/link';
import { featuredCaseStudies } from '@/data/caseStudies';

export default function FeaturedStories() {
  return (
    <section
      id="selected-work"
      className="p-section"
      aria-labelledby="professional-work"
    >
      <div className="section-header">
        <h2 className="section-heading" id="professional-work">
          Selected work
        </h2>
        <Link className="p-section-action" href="/case-studies/">
          All case studies <span aria-hidden="true">→</span>
        </Link>
      </div>
      <p className="p-section-intro">
        Three examples of how I organise evidence, improve processes and support
        decisions.
      </p>
      <div className="p-story-list">
        {featuredCaseStudies.map((study, index) => (
          <article className="p-story" key={study.slug}>
            <Link
              className="p-story-link"
              href={`/case-studies/${study.slug}/`}
              aria-labelledby={`home-story-${study.slug}`}
            >
              <div className="p-story-meta">
                <span className="p-tag">{study.label}</span>
                <span className="p-story-index" aria-hidden="true">
                  0{index + 1}
                </span>
              </div>
              <div className="p-story-copy">
                <p className="p-story-scope">{study.scope}</p>
                <h3 id={`home-story-${study.slug}`}>{study.title}</h3>
                <p>{study.summary}</p>
              </div>
              {index === 0 && (
                <div className="p-workflow">
                  <p>Workflow overview</p>
                  <ol aria-label="Workflow stages">
                    {study.workflow.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}
              <div className="p-story-bottom">
                <span className="p-story-status">{study.status}</span>
                <span className="p-story-arrow" aria-hidden="true">
                  →
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
