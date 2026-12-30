import type { Metadata } from 'next';
import Link from 'next/link';
import FeaturedStories from '@/components/Home/FeaturedStories';
import FeaturedWork from '@/components/Home/FeaturedWork';
import { SchemaGraph } from '@/components/Schema';
import Hero from '@/components/Template/Hero';
import PageWrapper from '@/components/Template/PageWrapper';
import RecentWriting from '@/components/Writing/RecentWriting';
import contact from '@/data/contact';
import { contactInvitation } from '@/data/professional';
import profile from '@/data/profile.json';
import { HOME_URL, profilePageNode } from '@/lib/schema';
import { AUTHOR_NAME, SITE_DESCRIPTION, SITE_URL } from '@/lib/utils';
export const metadata: Metadata = {
  description: SITE_DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/` },
};
export default function HomePage() {
  const linkedin = contact.find((item) => item.id === 'linkedin');
  return (
    <PageWrapper mainClassName="premium-home">
      <SchemaGraph
        nodes={[profilePageNode({ url: HOME_URL, name: AUTHOR_NAME })]}
      />
      <Hero />
      <nav className="p-explore" aria-label="Explore the portfolio">
        <span>Explore the story</span>
        <a href="#selected-work">
          <span aria-hidden="true" className="p-chapter-no">
            02
          </span>{' '}
          Case studies <span aria-hidden="true">↓</span>
        </a>
        <a href="#public-projects">
          <span aria-hidden="true" className="p-chapter-no">
            03
          </span>{' '}
          Market research <span aria-hidden="true">↓</span>
        </a>
        <a href="#latest-writing">
          <span aria-hidden="true" className="p-chapter-no">
            04
          </span>{' '}
          Writing <span aria-hidden="true">↓</span>
        </a>
      </nav>
      <FeaturedStories />
      <FeaturedWork />
      <RecentWriting />
      <section className="p-section p-background" aria-labelledby="home-about">
        <div>
          <p className="p-overline">A little about me</p>
          <h2 id="home-about">My path across sectors.</h2>
        </div>
        <div className="p-background-copy">
          <p>
            Based in Chennai, I bring an agriculture education and experience
            across supply chains, health technology and incubation. I enjoy
            connecting sector knowledge, analysis and operational practice.
          </p>
          <div className="p-background-links">
            <Link href="/about/">
              My background <span aria-hidden="true">→</span>
            </Link>
            <Link href="/services/">
              How I work <span aria-hidden="true">→</span>
            </Link>
            <Link href="/resume/">
              Full resume <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
      <section
        id="conversation"
        className="p-contact"
        aria-labelledby="home-contact"
      >
        <div>
          <h2 id="home-contact">Let’s talk</h2>
          <p>{contactInvitation}</p>
        </div>
        <div className="p-contact-actions">
          <a className="p-button p-primary" href={`mailto:${profile.email}`}>
            Email Me
          </a>
          {linkedin && (
            <a
              className="p-button"
              href={linkedin.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              Connect on LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          <p className="p-contact-email">{profile.email}</p>
        </div>
      </section>
    </PageWrapper>
  );
}
