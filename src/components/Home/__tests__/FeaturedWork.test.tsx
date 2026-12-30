import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FeaturedWork from '../FeaturedWork';

describe('Homepage research', () => {
  it('presents two research decisions without chart screenshots', () => {
    render(<FeaturedWork />);
    const region = screen.getByRole('region', {
      name: 'Market intelligence & research',
    });
    expect(within(region).getAllByRole('article')).toHaveLength(2);
    expect(within(region).queryAllByRole('img')).toHaveLength(0);
    expect(
      within(region).getByRole('link', { name: /Explore trade intelligence/ }),
    ).toHaveAttribute(
      'href',
      expect.stringMatching(/\/projects\/un-trade\/?$/),
    );
    expect(
      within(region).getByRole('link', { name: /Explore media intelligence/ }),
    ).toHaveAttribute(
      'href',
      expect.stringMatching(/\/projects\/news-sentiment\/?$/),
    );
    expect(
      within(region).getByRole('link', { name: /All research/ }),
    ).toHaveAttribute(
      'href',
      expect.stringMatching(/\/projects\/?#projects-selected$/),
    );
  });
});
