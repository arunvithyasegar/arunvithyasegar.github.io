import Link from 'next/link';
import { featuredCaseStudies } from '@/data/caseStudies';

export default function FeaturedStories() {
  return (
    <section
      id="selected-work"
      className="home-section"
      aria-labelledby="professional-work"
    >
      <div className="home-heading">
        <h2 id="professional-work">Selected work</h2>
        <Link href="/projects/">
          All work <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="home-stories">
        {featuredCaseStudies.map((study, index) => (
          <Link
            key={study.slug}
            href={`/case-studies/${study.slug}/`}
            aria-labelledby={`home-story-${study.slug}`}
          >
            <div className="story-label">
              <span aria-hidden="true">0{index + 1}</span> {study.label}
              <span className="diagonal-arrow" aria-hidden="true">
                →
              </span>
            </div>
            <h3 id={`home-story-${study.slug}`}>{study.title}</h3>
            <p>{study.summary}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
