import { describe, expect, it, vi } from 'vitest';
import { modified } from '@/lib/modified';

import { SITE_URL } from '@/lib/utils';
import sitemap from '../sitemap';

describe('sitemap', () => {
  it('includes the Indian incubator checklist', () => {
    expect(sitemap().map((entry) => entry.url)).toContain(
      `${SITE_URL}/startup-ecosystem/india-incubator-checklist/`,
    );
  });
  it('includes the application readiness rubric exactly once', () => {
    expect(
      sitemap().filter(
        (entry) =>
          entry.url ===
          `${SITE_URL}/startup-ecosystem/incubator-application-readiness/`,
      ),
    ).toHaveLength(1);
  });
  it('includes the founder resource library', () => {
    expect(
      sitemap().filter(
        (entry) =>
          entry.url === `${SITE_URL}/startup-ecosystem/founder-resources/`,
      ),
    ).toHaveLength(1);
  });

  it('uses Git dates when known and omits unknown static dates', () => {
    const entries = sitemap();
    expect(
      entries.find((e) => e.url === SITE_URL + '/about/')?.lastModified,
    ).toBe('2026-11-12T00:00:00Z');
    expect(
      entries.find((e) => e.url === SITE_URL + '/stats/')?.lastModified,
    ).toBeUndefined();
    expect(modified).toHaveBeenCalledWith('/writing/topics/idea-validation/');
  });
});
vi.mock('@/lib/modified', () => ({
  modified: vi.fn((path: string) =>
    path === '/about/' ? '2026-11-12T00:00:00Z' : undefined,
  ),
}));
