import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PERSON_ID } from '@/lib/schema';
import { AUTHOR_NAME, SITE_URL } from '@/lib/utils';
import AboutPage from '../about/page';

describe('about identity', () => {
  it('identifies the author and links to the official employer team listing', () => {
    const { container } = render(<AboutPage />);
    const name = `About ${AUTHOR_NAME}`;
    expect(screen.getByRole('heading', { name, level: 1 })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Anna Incubator team page' }),
    ).toHaveAttribute('href', 'https://www.annaincubator.org/people/');
    const graph = JSON.parse(
      container.querySelector('script[type="application/ld+json"]')
        ?.textContent ?? '{}',
    );
    expect(graph['@graph']).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          '@type': 'ProfilePage',
          '@id': `${SITE_URL}/about/#webpage`,
          name,
          mainEntity: { '@id': PERSON_ID },
        }),
      ]),
    );
  });
});
