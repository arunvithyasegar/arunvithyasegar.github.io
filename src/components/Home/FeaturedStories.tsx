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
      <div className="p-story-list">
        {featuredCaseStudies.map((study) => (
          <article className="p-story" key={study.slug}>
            <Link
              className="p-story-link"
              href={`/case-studies/${study.slug}/`}
              aria-labelledby={`home-story-${study.slug}`}
            >
              <div className="p-story-meta">
                <p className="p-tag">{study.label}</p>
                <p className="p-story-status">{study.status}</p>
              </div>
              <div className="p-story-copy">
                <h3 id={`home-story-${study.slug}`}>{study.title}</h3>
                <p>{study.summary}</p>
              </div>
              <span className="p-story-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
