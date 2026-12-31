import Link from 'next/link';
import { RESUME_PDF_PATH } from '@/data/conversion';
import { founderNoteCount, founderTopics } from '@/data/founder-resources';
import profile from '@/data/profile.json';
import { FOUNDER_RESOURCES_PATH } from '@/data/routes';
import HeroAtmosphere from './HeroAtmosphere';
import LightModeControl from './LightModeControl';
import ThemePortrait from './ThemePortrait';

export default function Hero() {
  return (
    <section id="intro" className="p-hero" aria-labelledby="home-headline">
      <div className="p-hero-copy">
        <p className="p-scene-index" aria-hidden="true">
          01 · Introduction
        </p>
        <p className="p-overline">Portfolio · {profile.currentCity}</p>
        <div className="p-hero-identity">
          <h1 id="home-headline">{profile.name}</h1>
          <p className="p-hero-tagline">
            <span>From agriculture</span> to startup ecosystems.
          </p>
        </div>
        <p className="p-intro">
          I turn sector research, business analytics and startup operations into
          evidence founders and teams can act on.
        </p>
        <div className="p-actions">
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
        <div className="p-founder-entry">
          <Link className="p-founder-link" href={FOUNDER_RESOURCES_PATH}>
            Explore founder resources <span aria-hidden="true">→</span>
          </Link>
          <p>
            {founderNoteCount} linked notes across {founderTopics.length}{' '}
            strategy topics, from idea validation to growth and funding.
          </p>
        </div>
      </div>
      <aside className="p-profile-card" aria-label="Current role">
        <HeroAtmosphere>
          <ThemePortrait width={1024} height={1024} priority />
        </HeroAtmosphere>
        <div className="p-profile-copy">
          <p className="p-overline">Currently</p>
          <p className="p-profile-role">{profile.role}</p>
          <p>{profile.employer}</p>
          <Link href="/hire/">
            Professional profile <span aria-hidden="true">→</span>
          </Link>
          <LightModeControl />
        </div>
      </aside>
    </section>
  );
}
