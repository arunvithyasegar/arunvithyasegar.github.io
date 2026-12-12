import Link from 'next/link';
import { RESUME_PDF_PATH } from '@/data/conversion';
import profile from '@/data/profile.json';
import ParticleField from './ParticleField';

export default function Hero() {
  return (
    <section
      id="intro"
      className="p-hero p-hero--landscape"
      aria-labelledby="home-headline"
    >
      {/* biome-ignore lint/performance/noImgElement: Static full-bleed WebP avoids an image runtime; the hero is the eager LCP candidate. */}
      <img
        className="p-desert-image"
        src="/images/hero/desert-dusk.webp"
        width={1774}
        height={887}
        alt=""
        fetchPriority="high"
        loading="eager"
        decoding="async"
      />
      <ParticleField />
      <div className="p-landscape-copy">
        <p className="p-overline p-entrance">
          {profile.name} · {profile.currentCity}
        </p>
        <h1 id="home-headline" className="p-entrance p-delay-one">
          Startup data for better decisions.
        </h1>
        <p className="p-intro p-entrance p-delay-two">
          I help incubation teams track applications, review ventures and plan
          follow-ups through dashboards, evaluation workflows and impact
          reports.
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
          {profile.role}
          <br />
          {profile.employer}
        </p>
        <p className="p-hero-note">
          <Link href="/hire/">View professional profile</Link>
        </p>
      </div>
      <div className="p-landscape-disciplines" aria-label="Focus areas">
        <span>Incubation operations</span>
        <span>Startup analytics</span>
        <span>Digital process design</span>
      </div>
    </section>
  );
}
