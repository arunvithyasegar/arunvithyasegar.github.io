import { describe, expect, it } from 'vitest';

import { SITE_URL } from '@/lib/utils';
import sitemap from '../sitemap';

describe('sitemap', () => {
  it('includes the Indian incubator checklist', () => {
    expect(sitemap().map((entry) => entry.url)).toContain(
      `${SITE_URL}/startup-ecosystem/india-incubator-checklist/`,
    );
  });
  it('includes the founder resource library', () => {
    expect(
      sitemap().filter(
        (entry) =>
          entry.url === `${SITE_URL}/startup-ecosystem/founder-resources/`,
      ),
    ).toHaveLength(1);
  });
  it('does not invent modification dates for static pages', () => {
    const staticEntries = sitemap().filter(
      (entry) => !entry.url.startsWith(`${SITE_URL}/writing/`),
    );

    expect(
      staticEntries.every((entry) => entry.lastModified === undefined),
    ).toBe(true);
  });
});
