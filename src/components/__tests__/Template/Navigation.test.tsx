import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FOUNDER_RESOURCES_PATH } from '@/data/routes';
import Navigation from '../../Template/Navigation';

describe('Navigation', () => {
  it('offers the founder library as a primary and mobile quick destination', () => {
    render(<Navigation />);
    for (const name of ['Primary', 'Quick links']) {
      const nav = within(screen.getByRole('navigation', { name }));
      const resourceLink = nav.getByRole('link', {
        name:
          name === 'Primary'
            ? 'Founder resources'
            : 'Founders – resource library',
      });
      expect(resourceLink).toHaveAttribute('href', FOUNDER_RESOURCES_PATH);
      for (const label of ['Work', 'Contact']) {
        expect(nav.getByRole('link', { name: label })).toBeInTheDocument();
      }
    }
  });
});
