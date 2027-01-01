import type { Metadata } from 'next';
import Link from 'next/link';
import CopyEmail from '@/components/Contact/CopyEmail';
import FeaturedStories from '@/components/Home/FeaturedStories';
import FeaturedWork from '@/components/Home/FeaturedWork';
import VentureStrategy from '@/components/Home/VentureStrategy';
import { SchemaGraph } from '@/components/Schema';
import Hero from '@/components/Template/Hero';
import LightModeControl from '@/components/Template/LightModeControl';
import PageWrapper from '@/components/Template/PageWrapper';
import RecentWriting from '@/components/Writing/RecentWriting';
import contact from '@/data/contact';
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
    <PageWrapper mainClassName="portfolio-home">
      <SchemaGraph
        nodes={[profilePageNode({ url: HOME_URL, name: AUTHOR_NAME })]}
      />
      <Hero />
      <div className="home-explore">
        <nav aria-label="Explore the portfolio">
          <a href="#venture-strategy">Venture strategy</a>
          <a href="#selected-work">Case studies</a>
          <a href="#public-projects">Research</a>
          <a href="#latest-writing">Writing</a>
        </nav>
        <LightModeControl />
      </div>
      <VentureStrategy />
      <FeaturedStories />
      <FeaturedWork />
      <RecentWriting />
      <section
        className="home-section home-conversation"
        id="conversation"
        aria-labelledby="home-contact"
      >
        <div>
          <h2 id="home-contact">Let’s talk</h2>
          <p>
            I’m interested in venture development, strategy and management
            consulting, market research and startup programmes.
          </p>
          <div className="home-links">
            <Link href="/hire/">For employers →</Link>
            <Link href="/about/">About me →</Link>
            {linkedin && (
              <a href={linkedin.link} target="_blank" rel="noopener noreferrer">
                LinkedIn{' '}
                <span className="diagonal-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            )}
          </div>
        </div>
        <div className="home-email">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <CopyEmail />
        </div>
      </section>
    </PageWrapper>
  );
}
