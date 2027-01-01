import Link from 'next/link';
import ProfessionalWork from '@/components/Home/ProfessionalWork';
import PageWrapper from '@/components/Template/PageWrapper';
import { careerInterests, regionalInterest } from '@/data/professional';
import profile from '@/data/profile.json';
import { createPageMetadata } from '@/lib/metadata';
export const metadata = createPageMetadata({
  title: 'Startup ecosystem and programme operations',
  description:
    'Startup evaluation, founder coordination, programme reporting and ecosystem research in Tamil Nadu.',
  path: '/startup-ecosystem/',
});
export default function Page() {
  return (
    <PageWrapper>
      <div className="projects-page">
        <header className="work-intro">
          <p className="work-caption">
            {profile.role} · {profile.currentCity}
          </p>
          <h1 className="page-title">Working with startups in Tamil Nadu</h1>
          <p className="page-prose">
            At {profile.employer}, I help the team follow each application from
            a founder’s first enquiry to a review. After a programme, I check
            which introductions have led to confirmed opportunities.
          </p>
          <div className="work-links">
            <a href="https://annaincubator.org/">
              Applications and announcements at Anna Incubator →
            </a>
          </div>
        </header>
        <ProfessionalWork />
        <section className="work-section">
          <header className="section-header">
            <h2 className="section-heading">Career interests in Tamil Nadu</h2>
          </header>
          <p className="page-prose">
            {careerInterests} {regionalInterest}
          </p>
          <div className="work-links">
            <Link href="/resume/">View my experience →</Link>
            <Link href="/contact/">Get in touch →</Link>
          </div>
        </section>
      </div>
    </PageWrapper>
  );
}
