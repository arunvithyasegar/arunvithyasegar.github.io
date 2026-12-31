import ContactIcons from '@/components/Contact/ContactIcons';
import { PageTrail } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import contact from '@/data/contact';
import { contactInvitation } from '@/data/professional';
import profile from '@/data/profile.json';
import { createPageMetadata } from '@/lib/metadata';
export const metadata = createPageMetadata({
  title: 'Contact',
  description:
    'Connect with Arun V. about analytics, research, programme operations and enterprise development.',
  path: '/contact/',
});
export default function Page() {
  const linkedin = contact.find((item) => item.id === 'linkedin');
  return (
    <PageWrapper trail={`/contact/`}>
      <PageTrail path="/contact/" />
      <section className="contact-page consulting-contact portfolio-contact">
        <h1 className="page-title">Let’s connect</h1>
        <p className="page-prose contact-lede">{contactInvitation}</p>
        <div className="p-actions">
          <a
            className="button"
            href={`mailto:${profile.email}?subject=${encodeURIComponent('Portfolio conversation')}`}
          >
            Email Me
          </a>
          {linkedin && (
            <a
              className="button button-secondary"
              href={linkedin.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              Connect on LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
        <p className="contact-address">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
        <p className="page-prose">
          A useful first message includes the organisation or project, the
          question you’re working on, and any relevant timing. Please keep
          confidential founder or company records out of an initial enquiry.
        </p>
        <h2 className="contact-profile-heading">Elsewhere on the web</h2>
        <ContactIcons
          includeEmail={false}
          ids={['github', 'wellfound', 'x', 'bluesky', 'instagram']}
          labelled
        />
      </section>
    </PageWrapper>
  );
}
