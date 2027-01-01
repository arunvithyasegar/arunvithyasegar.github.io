'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import profile from '@/data/profile.json';
import routes, { FOUNDER_RESOURCES_PATH } from '@/data/routes';
import { isActiveRoute } from '@/lib/routes';
import { smartQuotes } from '@/lib/typography';
import { AUTHOR_NAME } from '@/lib/utils';

import Hamburger from './Hamburger';
import ThemePortrait from './ThemePortrait';
import ThemeToggle from './ThemeToggle';

export default function Navigation() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="site-brand">
        <Link
          href="/"
          className="site-logo"
          aria-label={`${AUTHOR_NAME} — home`}
        >
          <ThemePortrait alt="" width={42} height={42} priority />
          <span className="logo-name">{smartQuotes(AUTHOR_NAME)}</span>
          <span className="logo-name logo-short">{profile.displayName}</span>
        </Link>
      </div>

      <nav className="nav-links" aria-label="Primary">
        {routes
          .filter((l) => !l.index && l.primary !== false)
          .map((l) => {
            const active = isActiveRoute(pathname, l.path);

            return (
              <Link
                key={l.label}
                href={l.path}
                className={`nav-link ${active ? 'active' : ''} ${l.path === '/contact' ? 'nav-contact' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                {l.label}
                {l.path === '/contact' && (
                  <span className="diagonal-arrow" aria-hidden="true">
                    →
                  </span>
                )}
              </Link>
            );
          })}
      </nav>

      <nav className="mobile-quick-links" aria-label="Quick links">
        {routes
          .filter((route) =>
            ['/projects', FOUNDER_RESOURCES_PATH, '/contact'].includes(
              route.path,
            ),
          )
          .map((route) => (
            <Link
              key={route.path}
              href={route.path}
              aria-label={
                route.path === FOUNDER_RESOURCES_PATH
                  ? 'Founders – resource library'
                  : undefined
              }
              aria-current={
                isActiveRoute(pathname, route.path) ? 'page' : undefined
              }
            >
              {route.path === FOUNDER_RESOURCES_PATH ? 'Founders' : route.label}
            </Link>
          ))}
      </nav>
      <div className="nav-actions">
        <ThemeToggle />
        <Hamburger />
      </div>
    </header>
  );
}
