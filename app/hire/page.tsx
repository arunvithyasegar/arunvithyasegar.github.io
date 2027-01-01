import Link from 'next/link';
import CopyEmail from '@/components/Contact/CopyEmail';
import { CaseStudyList } from '@/components/Projects/VentureWork';
import PageWrapper from '@/components/Template/PageWrapper';
import { featuredCaseStudies } from '@/data/caseStudies';
import { RESUME_PDF_PATH } from '@/data/conversion';
import {
  careerInterests,
  professionalSkills,
  professionalSummary,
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
    <PageWrapper>
      <div className="projects-page">
        <header className="work-intro">
          <p className="work-caption">For employers · {profile.currentCity}</p>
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
        </section>
        <section className="work-section">
          <header className="section-header">
            <h2 className="section-heading">What I’m looking for</h2>
          </header>
          <p className="page-prose">
            {careerInterests} I’m particularly interested in organisations such
            as Guidance Tamil Nadu that help companies invest and grow in the
            state.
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
