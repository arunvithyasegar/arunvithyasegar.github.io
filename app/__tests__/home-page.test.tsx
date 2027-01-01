import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import profile from '@/data/profile.json';
import HomePage from '../page';

vi.mock('next/font/local', () => ({
  default: () => ({ variable: 'font-mock', className: 'font-mock' }),
}));

describe('portfolio homepage', () => {
  it('offers work, resume and contact actions for employers', () => {
    const { container } = render(<HomePage />);
    expect(screen.getByRole('link', { name: 'View my work' })).toHaveAttribute(
      'href',
      '#selected-work',
    );
    expect(
      screen.getByRole('link', { name: /Download resume/i }),
    ).toHaveAttribute('download');
    expect(screen.getByRole('link', { name: profile.email })).toHaveAttribute(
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
