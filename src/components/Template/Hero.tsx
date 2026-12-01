import Link from 'next/link';
import { RESUME_PDF_PATH } from '@/data/conversion';
import profile from '@/data/profile.json';
import ParticleField from './ParticleField';
import ThemePortrait from './ThemePortrait';

export default function Hero() {
  return (
    <section id="intro" className="p-hero" aria-labelledby="home-headline">
      <div className="p-hero-grid" aria-hidden="true" />
      <ParticleField />
      <div>
        <p className="p-overline p-entrance">
          {profile.name} · Incubation operations
        </p>
        <h1 id="home-headline" className="p-entrance p-delay-one">
          I turn startup pipeline and programme data into clearer decisions.
        </h1>
        <p className="p-intro p-entrance p-delay-two">
          Dashboards, evaluation workflows and reporting for incubation teams,
          with sector grounding in agriculture, supply chains and health
          technology.
        </p>
        <p className="p-hero-note">
          Currently serving as a {profile.role} at {profile.employer}, Chennai.
        </p>
        <div className="p-actions p-entrance p-delay-three">
          <Link className="p-button p-primary" href="#selected-work">
            Explore selected work
          </Link>
          <Link
            className="p-button"
            href={RESUME_PDF_PATH}
            download
            prefetch={false}
          >
            Download resume
          </Link>
        </div>
        <p className="p-hero-note">
          <Link href="/hire/">
            For employers: experience, evidence and contact
          </Link>
        </p>
      </div>
      <figure className="p-portrait p-entrance p-delay-two">
        <ThemePortrait width={400} height={480} priority />
        <figcaption>
          Startup evaluation, impact reporting and programme operations
        </figcaption>
      </figure>
    </section>
  );
}
