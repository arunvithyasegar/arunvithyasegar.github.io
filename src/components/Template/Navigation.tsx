'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import type { LiquidGlassEngine } from 'quick-liquid/core';
import { useEffect, useRef } from 'react';

import routes, { FOUNDER_RESOURCES_PATH } from '@/data/routes';
import { isActiveRoute } from '@/lib/routes';
import { smartQuotes } from '@/lib/typography';
import { AUTHOR_NAME } from '@/lib/utils';

import Hamburger from './Hamburger';
import ThemeToggle from './ThemeToggle';

function HeaderGlass() {
  const lens = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = lens.current;
    if (!element || !window.matchMedia) return;

    const fallback = window.matchMedia(
      '(forced-colors: active), (prefers-reduced-transparency: reduce)',
    );
    let engine: LiquidGlassEngine | undefined;
    let disposed = false;

    function syncGlass() {
      if (fallback.matches) {
        engine?.destroy();
        engine = undefined;
        return;
      }

      void import('quick-liquid/core')
        .then(({ LiquidGlassEngine }) => {
          if (disposed || fallback.matches || engine || !element) return;
          engine = new LiquidGlassEngine(element, {
            material: 'regular',
            quality: 'medium',
            borderRadius: 0,
            tintOpacity: 0,
            refractionStrength: 12,
          });
        })
        .catch(() => {
          // Leave the opaque header in place if the optional chunk fails.
        });
    }

    syncGlass();
    fallback.addEventListener('change', syncGlass);
    return () => {
      disposed = true;
      fallback.removeEventListener('change', syncGlass);
      engine?.destroy();
    };
  }, []);

  return <div ref={lens} className="header-glass" aria-hidden="true" />;
}

export default function Navigation() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <HeaderGlass />
      <div className="site-brand">
        <Link
          href="/"
          className="site-logo"
          aria-label={`${AUTHOR_NAME} — home`}
        >
          <span className="logo-text">av</span>
          <span className="logo-name">{smartQuotes(AUTHOR_NAME)}</span>
        </Link>
      </div>

      <nav className="nav-links" aria-label="Primary">
        {routes
          .filter((l) => !l.index && l.primary !== false)
          .map((l) => {
            const active =
              isActiveRoute(pathname, l.path) ||
              (l.path === '/projects' &&
                isActiveRoute(pathname, '/case-studies'));

            return (
              <Link
                key={l.label}
                href={l.path}
                className={`nav-link ${active ? 'active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                {l.label}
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
