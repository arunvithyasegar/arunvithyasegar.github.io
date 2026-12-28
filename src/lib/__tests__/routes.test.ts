import { describe, expect, it } from 'vitest';

import routes, { FOUNDER_RESOURCES_PATH } from '@/data/routes';
import { activeRoutePath, isActiveRoute } from '../routes';

describe('isActiveRoute', () => {
  it('matches exact routes and nested routes', () => {
    expect(isActiveRoute('/writing', '/writing')).toBe(true);
    expect(isActiveRoute('/writing/', '/writing')).toBe(true);
    expect(isActiveRoute('/writing/post-slug', '/writing')).toBe(true);
  });

  it('does not match a route-name prefix', () => {
    expect(isActiveRoute('/aboutness', '/about')).toBe(false);
    expect(isActiveRoute('/stats-old', '/stats')).toBe(false);
  });

  it('only marks the homepage for the root route', () => {
    expect(isActiveRoute('/', '/')).toBe(true);
    expect(isActiveRoute('/about', '/')).toBe(false);
    expect(isActiveRoute(null, '/')).toBe(false);
  });
});

describe('activeRoutePath', () => {
  it('selects one current route when the founder resource library is nested in the hub', () => {
    expect(activeRoutePath(`${FOUNDER_RESOURCES_PATH}/`, routes)).toBe(
      FOUNDER_RESOURCES_PATH,
    );
    expect(activeRoutePath('/startup-ecosystem/', routes)).toBe(
      '/startup-ecosystem',
    );
    expect(activeRoutePath('/startup-ecosystem/pilot-to-purchase/', routes)).toBe(
      '/startup-ecosystem',
    );
    expect(activeRoutePath(null, routes)).toBeUndefined();
  });
});
