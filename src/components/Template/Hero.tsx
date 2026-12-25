import Link from 'next/link';
import { RESUME_PDF_PATH } from '@/data/conversion';
import profile from '@/data/profile.json';
import ThemePortrait from './ThemePortrait';

export default function Hero() {
  return (
    <section id="intro" className="p-hero" aria-labelledby="home-headline">
      <div className="p-hero-copy">
        <p className="p-overline">Portfolio · {profile.currentCity}</p>
        <h1 id="home-headline">I turn data into clearer decisions.</h1>
        <p className="p-intro">
          I’m {profile.name}. I work across startup ecosystems, business
          analysis and digital operations, translating research and data into
          workflows that teams can use.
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
      </div>
      <aside className="p-profile-card" aria-label="Current role">
        <ThemePortrait width={1024} height={1024} priority />
        <div className="p-profile-copy">
          <p className="p-overline">Currently</p>
          <p className="p-profile-role">{profile.role}</p>
          <p>{profile.employer}</p>
          <Link href="/hire/">
            Professional profile <span aria-hidden="true">→</span>
          </Link>
        </div>
      </aside>
    </section>
  );
}
