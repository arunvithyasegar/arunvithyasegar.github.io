import Link from 'next/link';
import ContactIcons from '@/components/Contact/ContactIcons';
import CopyEmail from '@/components/Contact/CopyEmail';
import PageWrapper from '@/components/Template/PageWrapper';
import { contactInvitation } from '@/data/professional';
import profile from '@/data/profile.json';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Contact',
  description:
    'Email Arun Vithyasegar in Chennai about analytics roles, company research or startup programmes.',
  path: '/contact/',
});

export default function Page() {
  return (
    <PageWrapper>
      <section
        className="work-story contact-page"
        aria-labelledby="contact-title"
      >
        <header className="work-intro">
          <p className="work-caption">{profile.currentCity}</p>
          <h1 className="page-title" id="contact-title">
            Let’s talk
          </h1>
          <p className="page-prose">{contactInvitation}</p>
        </header>
        <div className="contact-address">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <CopyEmail />
        </div>
        <p className="page-prose">
          A short note about your team, the question you’re working on and your
          timing is enough. Please leave private founder details out of the
          first email.
        </p>
        <div className="work-links">
          <Link href="/hire/">For employers →</Link>
          <Link href="/resume/">View resume →</Link>
        </div>
        <h2 className="contact-profile-heading">Elsewhere on the web</h2>
        <ContactIcons includeEmail={false} labelled />
      </section>
    </PageWrapper>
  );
}
