import Link from 'next/link';
import { RESUME_PDF_PATH } from '@/data/conversion';
import profile from '@/data/profile.json';
import { FOUNDER_RESOURCES_PATH } from '@/data/routes';
import { newsreaderItalic } from '../../../app/fonts';
import PipelineDemo from '../Home/PipelineDemo';
import { Icon } from '../Icons';

export default function Hero() {
  return (
    <section id="intro" className="home-intro" aria-labelledby="home-headline">
      <div className="intro-columns">
        <div>
          <p className="intro-location">
            <Icon>
              <path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.6" />
            </Icon>
            {profile.currentCity}
          </p>
          <h1 id="home-headline">
            I help founders{' '}
            <em className={newsreaderItalic.className}>find their market.</em>
          </h1>
          <p className="intro-text">
            I’m {profile.name}, a Senior Associate at Anna Incubator. My focus
            is product-market fit, go-to-market (GTM), customer retention and
            initial pilots, informed by Blue Ocean Strategy and strategic and
            management consulting frameworks.
          </p>
          <div className="home-actions">
            <Link className="button" href="#selected-work">
              View my work <span aria-hidden="true">↓</span>
            </Link>
            <Link
              className="button button-secondary"
              href={RESUME_PDF_PATH}
              download
              prefetch={false}
            >
              Download resume
              <Icon>
                <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />
              </Icon>
            </Link>
          </div>
          <div className="founder-entry">
            Applying to an incubator?{' '}
            <Link href={FOUNDER_RESOURCES_PATH}>
              Get founder tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <PipelineDemo />
      </div>
      {/* biome-ignore lint/performance/noImgElement: Fixed-size, decorative panorama for the static export. */}
      <img
        src="/images/hero/chennai.webp"
        alt=""
        width={2172}
        height={724}
        className="chennai"
        decoding="async"
      />
    </section>
  );
}
