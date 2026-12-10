import Link from 'next/link';
import { featuredCaseStudies } from '@/data/caseStudies';
export default function FeaturedStories() {
  return (
    <section
      id="selected-work"
      className="p-section"
      aria-labelledby="professional-work"
    >
      <div className="p-section-head">
        <div>
          <p className="p-section-num">Professional work</p>
          <h2 id="professional-work">Three questions I’ve worked through</h2>
        </div>
        <p>Owner-confirmed work summaries. Internal records stay private.</p>
      </div>
      <div className="p-story-grid">
        {featuredCaseStudies.map((study) => (
          <article className="p-story" key={study.slug}>
            <p className="p-tag">{study.label}</p>
            <h3>
              <Link href={`/case-studies/${study.slug}/`}>{study.title}</Link>
            </h3>
            <p>{study.summary}</p>
            <p className="p-story-scope">{study.scope}</p>
            <p className="p-story-status">{study.status}</p>
            <Link
              className="p-story-link"
              href={`/case-studies/${study.slug}/`}
            >
              Read the work summary
            </Link>
          </article>
        ))}
      </div>
      <p className="p-help-more">
        <Link href="/case-studies/">Explore all case studies</Link> ·{' '}
        <Link href="/hire/">Professional profile</Link>
      </p>
    </section>
  );
}
