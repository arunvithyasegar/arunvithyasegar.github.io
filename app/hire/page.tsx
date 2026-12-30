import Link from 'next/link';
import { PageTrail } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import { featuredCaseStudies } from '@/data/caseStudies';
import { RESUME_PDF_PATH } from '@/data/conversion';
import {
  careerInterests,
  contributions,
  professionalSkills,
  professionalSummary,
  regionalInterest,
} from '@/data/professional';
import profile from '@/data/profile.json';
import { createPageMetadata } from '@/lib/metadata';
export const metadata = createPageMetadata({
  title: 'Professional profile',
  description:
    'Business analysis, market intelligence, startup evaluation and programme operations for investment and enterprise development organisations in Tamil Nadu.',
  path: '/hire/',
});
export default function Page() {
  return (
    <PageWrapper trail={`/hire/`}>
      <PageTrail path="/hire/" />
      <div className="consulting-page">
        <h1 className="page-title">Professional profile</h1>
        <p className="page-subtitle">
          Incubation Operations | Startup Analytics | Digital Process Design
        </p>
        <p>{professionalSummary}</p>
        <p>
          Currently serving as a {profile.role} at {profile.employer}, Chennai.
        </p>
        <div className="expertise-actions">
          <Link
            className="button"
            href={RESUME_PDF_PATH}
            download
            prefetch={false}
          >
            Download resume (PDF)
          </Link>
          <Link className="button button-secondary" href="/contact/">
            Get in touch
          </Link>
        </div>
        <section className="consulting-section">
          <h2>Selected evidence</h2>
          <div className="service-grid">
            {featuredCaseStudies.map((study) => (
              <Link
                key={study.slug}
                className="service-card"
                href={`/case-studies/${study.slug}/`}
              >
                <span className="eyebrow">{study.scope}</span>
                <h3>{study.title}</h3>
                <p>{study.summary}</p>
                <span>{study.status}</span>
              </Link>
            ))}
          </div>
        </section>
        <section className="consulting-section">
          <h2>What I bring</h2>
          {contributions.map((item) => (
            <div key={item.id}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </section>
        <section className="consulting-section">
          <h2>Skills</h2>
          {professionalSkills.map((group) => (
            <p key={group.title}>
              <strong>{group.title}:</strong> {group.items.join(' · ')}
            </p>
          ))}
        </section>
        <section className="consulting-section">
          <h2>Areas of interest</h2>
          <p>{careerInterests}</p>
          <p>{regionalInterest}</p>
        </section>

        <p>
          <Link href="/resume/">View experience online</Link> ·{' '}
          <Link href="/contact/">Get in touch</Link>
        </p>
      </div>
    </PageWrapper>
  );
}
