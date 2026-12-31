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
          More work examples <span aria-hidden="true">→</span>
        </Link>
      </div>
      <p className="p-section-intro">
        Three different decisions: application follow-up, supply-chain
        visibility and evidence for impact reporting.
      </p>
      <div className="p-story-list">
        {featuredCaseStudies.map((study) => (
          <article className="p-story" key={study.slug}>
            <Link
              className="p-story-link"
              href={`/case-studies/${study.slug}/`}
              aria-labelledby={`home-story-${study.slug}`}
            >
              <div className="p-story-meta">
                <span className="p-tag">{study.label}</span>
              </div>
              <div className="p-story-copy">
                <h3 id={`home-story-${study.slug}`}>{study.title}</h3>
                <p>{study.summary}</p>
              </div>
              <div className="p-story-evidence">
                <p className="p-evidence-label">Output</p>
                <p className="p-evidence-value">
                  {study.slug === 'startup-kpi-dashboard'
                    ? 'Owner and deadline visibility'
                    : study.slug === 'programme-impact-reporting'
                      ? 'Confirmed vs. potential'
                      : study.scope}
                </p>
              </div>
              <div className="p-story-bottom">
                <span className="p-story-status">Read case study</span>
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
