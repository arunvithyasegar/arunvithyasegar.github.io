/**
 * Whether a nav entry represents the page currently being viewed.
 *
 * Shared so the desktop nav and the mobile menu cannot drift.
 */
export function isActiveRoute(pathname: string | null, path: string): boolean {
  if (!pathname) return false;
  if (path === '/') return pathname === '/';

  const route = path.replace(/\/+$/, '');
  return pathname === route || pathname.startsWith(`${route}/`);
}

/** Prefer the most specific destination when navigation contains nested pages. */
export function activeRoutePath(
  pathname: string | null,
  routes: readonly { path: string }[],
): string | undefined {
  return routes
    .filter(({ path }) => isActiveRoute(pathname, path))
    .reduce<string | undefined>(
      (active, { path }) =>
        !active || path.length > active.length ? path : active,
      undefined,
    );
}
