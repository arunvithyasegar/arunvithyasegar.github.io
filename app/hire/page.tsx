import Link from 'next/link';
import CopyEmail from '@/components/Contact/CopyEmail';
import { CaseStudyList } from '@/components/Projects/VentureWork';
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
  title: 'For employers',
  description:
    'Evaluate Arun Vithyasegar for business intelligence, research and startup programme roles in Tamil Nadu. View case studies, contact Arun or download his resume.',
  path: '/hire/',
});

export default function Page() {
  return (
    <PageWrapper trail="/hire/">
      <PageTrail path="/hire/" />
      <div className="projects-page">
        <header className="work-intro">
          <p className="work-caption">
            Recruiter brief · {profile.currentCity}
          </p>
          <h1 className="page-title">{profile.name}</h1>
          <p className="page-prose">{professionalSummary}</p>
          <p className="work-caption">
            {professionalSkills[0].items.join(' · ')}
          </p>
          <div className="home-actions">
            <Link
              className="button"
              href={RESUME_PDF_PATH}
              download
              prefetch={false}
            >
              Download resume (PDF)
            </Link>
            <Link
              className="button button-secondary"
              href="/resume/#experience"
            >
              View experience
            </Link>
          </div>
          <div className="work-links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <CopyEmail />
          </div>
        </header>
        <section className="work-section">
          <header className="section-header">
            <h2 className="section-heading">Decisions I help teams make</h2>
            <Link href="/projects/">All work →</Link>
          </header>
          <CaseStudyList studies={featuredCaseStudies} />
          <details className="work-detail">
            <summary>What I bring</summary>
            <div>
              {contributions.map((item) => (
                <p key={item.id}>
                  <strong>{item.title}</strong> · {item.description}
                </p>
              ))}
            </div>
          </details>
          <details className="work-detail">
            <summary>Skills and tools</summary>
            <div>
              {professionalSkills.map((group) => (
                <p key={group.title}>
                  <strong>{group.title}</strong> · {group.items.join(' · ')}
                </p>
              ))}
            </div>
          </details>
        </section>
        <section className="work-section">
          <header className="section-header">
            <h2 className="section-heading">What I’m looking for</h2>
          </header>
          <p className="page-prose">
            {careerInterests} {regionalInterest}
          </p>
          <div className="work-links">
            <Link href="/contact/">Get in touch →</Link>
            <Link href="/projects/#projects-selected">
              See my public data projects →
            </Link>
          </div>
        </section>
      </div>
    </PageWrapper>
  );
}
