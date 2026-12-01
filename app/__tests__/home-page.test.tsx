import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import profile from '@/data/profile.json';
import HomePage from '../page';

describe('portfolio homepage', () => {
  it('offers work, resume and contact actions for employers', () => {
    const { container } = render(<HomePage />);
    expect(
      screen.getByRole('link', { name: 'Explore selected work' }),
    ).toHaveAttribute('href', '#selected-work');
    expect(
      screen.getByRole('link', { name: /Download resume/i }),
    ).toHaveAttribute('download');
    expect(screen.getByRole('link', { name: 'Email Me' })).toHaveAttribute(
      'href',
      `mailto:${profile.email}`,
    );
    expect(container.textContent).not.toMatch(
      /Book a|Starting from|freelance|project brief|₹/i,
    );
    expect(
      container.querySelector('script[type="application/ld+json"]')
        ?.textContent,
    ).not.toContain('ProfessionalService');
  });
  it('takes public work examples directly to the work, in a new tab', () => {
    render(<HomePage />);
    const example = screen.getByRole('link', {
      name: /Open News Sentiment Analysis using NLP dashboard/,
    });
    expect(example).toHaveAttribute(
      'href',
      'https://newssentimentanalysis.streamlit.app/',
    );
    expect(example).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
