import Link from 'next/link';
import ContactIcons from '@/components/Contact/ContactIcons';
import work from '@/data/resume/work';
import routes from '@/data/routes';
import { currentPosition } from '@/lib/career';
import { SOURCE_REPOSITORY } from '@/lib/telemetry';
import { smartQuotes } from '@/lib/typography';
import { AUTHOR_NAME } from '@/lib/utils';

const groups = [
  {
    title: 'Explore',
    paths: ['/projects', '/services', '/case-studies', '/writing'],
  },
  { title: 'Background', paths: ['/about', '/resume', '/hire', '/contact'] },
  {
    title: 'More',
    paths: ['/startup-ecosystem', '/speaking', '/stats', '/agents'],
  },
];

export default function Footer() {
  const current = currentPosition(work);
  return (
    <footer className="site-footer-new">
      <div className="footer-content">
        <div className="footer-top">
          <div className="footer-identity">
            <Link href="/" className="footer-name">
              {smartQuotes(AUTHOR_NAME)}
            </Link>
            <p className="footer-description">
              Connecting startup ecosystems, evidence and ideas to make the next
              decision clearer.
            </p>
            {current ? (
              <p className="footer-role">{`${current.position} at ${current.name}`}</p>
            ) : null}
            <ContactIcons />
          </div>
          <nav className="footer-links" aria-label="Site">
            {groups.map((group) => (
              <div key={group.title}>
                <h2>{group.title}</h2>
                <ul>
                  {group.paths.map((path) => {
                    const route = routes.find((item) => item.path === path);
                    return route ? (
                      <li key={path}>
                        <Link href={route.path}>{route.label}</Link>
                      </li>
                    ) : null;
                  })}
                  {group.title === 'Explore' && (
                    <li>
                      <Link href="/writing/#reading-list">Reading list</Link>
                    </li>
                  )}
                  {group.title === 'More' && (
                    <li>
                      <a href="/feed.xml">RSS feed</a>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <p>Personal portfolio · Open to thoughtful conversations.</p>
          <p>
            &copy; {new Date().getFullYear()} {smartQuotes(AUTHOR_NAME)} ·{' '}
            <a
              href={`https://github.com/${SOURCE_REPOSITORY}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Source<span className="sr-only"> (opens in new tab)</span>
            </a>
          </p>
        </div>
      </div>
      <div className="footer-art" aria-hidden="true">
        {/* biome-ignore lint/performance/noImgElement: Decorative lazy-loaded WebP avoids adding image runtime to a static footer. */}
        <img
          className="footer-art-day"
          src="/images/footer/blue-waterfront.webp"
          width={1774}
          height={887}
          alt=""
          loading="lazy"
          decoding="async"
        />
        {/* biome-ignore lint/performance/noImgElement: Theme companion is a decorative static WebP. */}
        <img
          className="footer-art-night"
          src="/images/footer/blue-waterfront-night.webp"
          width={1774}
          height={887}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
    </footer>
  );
}
