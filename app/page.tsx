import type { Metadata } from 'next';
import Link from 'next/link';
import FeaturedStories from '@/components/Home/FeaturedStories';
import FeaturedWork from '@/components/Home/FeaturedWork';
import SectionRail from '@/components/Home/SectionRail';
import { SchemaGraph } from '@/components/Schema';
import Hero from '@/components/Template/Hero';
import PageWrapper from '@/components/Template/PageWrapper';
import ThemePortrait from '@/components/Template/ThemePortrait';
import RecentWriting from '@/components/Writing/RecentWriting';
import { featuredCaseStudies } from '@/data/caseStudies';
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
      <SectionRail />
      <Hero />
      <section
        className="p-proof p-proof-links"
        aria-label="Selected scope, not performance gains"
      >
        {featuredCaseStudies.map((study) => (
          <Link key={study.slug} href={`/case-studies/${study.slug}/`}>
            <strong>{study.scope}</strong>
            <span>{study.label}</span>
          </Link>
        ))}
      </section>
      <FeaturedStories />
      <FeaturedWork />
      <section className="p-section" aria-labelledby="home-skills">
        <div className="p-section-head">
          <h2 id="home-skills">How I work</h2>
          <p>A focused toolkit, applied to operational questions.</p>
        </div>
        <div className="p-help">
          <div>
            <h3>Make the pipeline legible</h3>
            <p>
              Agree on stages, owners and follow-ups before building a tracker
              or dashboard.
            </p>
            <p className="p-tag">Excel · Power BI · Process mapping</p>
          </div>
          <div>
            <h3>Check the evidence</h3>
            <p>
              Validate company records, reporting periods and metric definitions
              before interpreting a trend.
            </p>
            <p className="p-tag">Python · SQL · Research</p>
          </div>
          <div>
            <h3>Design the next review</h3>
            <p>
              Separate confirmed progress, potential opportunities and missing
              information in reports and review notes.
            </p>
            <p className="p-tag">Evaluation · Impact reporting · NIRF</p>
          </div>
        </div>
        <p className="p-help-more">
          <Link href="/services/">Explore my expertise</Link> ·{' '}
          <Link href="/resume/#skills">Full skills and supporting tools</Link>
        </p>
      </section>
      <RecentWriting />
      <section className="p-section career-copy" aria-labelledby="home-about">
        <figure className="p-background-portrait">
          <ThemePortrait width={160} height={192} />
          <figcaption>Arun Vithyasegar</figcaption>
        </figure>
        <div className="p-section-head">
          <h2 id="home-about">Sector grounding, analytical thinking</h2>
        </div>
        <p>
          Based in Chennai, I bring an agriculture education and experience
          across supply chains, health technology and incubation. I’m interested
          in work that connects evidence, industry needs and enterprise growth
          in Tamil Nadu.
        </p>
        <p>
          <Link href="/about/">More about my background</Link> ·{' '}
          <Link href="/hire/">Professional profile for employers</Link>
        </p>
      </section>
      <section
        id="conversation"
        className="p-contact"
        aria-labelledby="home-contact"
      >
        <div>
          <h2 id="home-contact">Let’s connect</h2>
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
          <a className="p-contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
      </section>
    </PageWrapper>
  );
}
