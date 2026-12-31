import Link from 'next/link';
import { RESUME_PDF_PATH } from '@/data/conversion';
import profile from '@/data/profile.json';
import { FOUNDER_RESOURCES_PATH } from '@/data/routes';
import HeroAtmosphere from './HeroAtmosphere';
import LightModeControl from './LightModeControl';
import ThemePortrait from './ThemePortrait';

export default function Hero() {
  return (
    <section id="intro" className="p-hero" aria-labelledby="home-headline">
      <div className="p-hero-copy">
        <p className="p-overline">Portfolio · {profile.currentCity}</p>
        <div className="p-hero-identity">
          <h1 id="home-headline">{profile.name}</h1>
          <p className="p-hero-tagline">
            I connect strategy, data and execution.
          </p>
        </div>
        <p className="p-intro">
          I am a business analyst and incubation professional. My work spans
          startup evaluation, business research, process automation and
          analytics, with experience in health technology and supply chains.
        </p>
        <div className="p-actions">
          <Link className="p-button p-primary" href="#selected-work">
            See my work
          </Link>
          <Link className="p-button" href={FOUNDER_RESOURCES_PATH}>
            Get founder tools
          </Link>
        </div>
        <div className="p-founder-entry">
          <Link
            className="p-founder-link"
            href={RESUME_PDF_PATH}
            download
            prefetch={false}
          >
            Download resume
          </Link>
          <Link className="p-founder-link" href="/contact/">
            Contact me
          </Link>
          <p>
            Score an application, compare incubators or plan a buyer-backed
            pilot.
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
            Recruiter brief <span aria-hidden="true">→</span>
          </Link>
          <LightModeControl />
        </div>
      </aside>
    </section>
  );
}
