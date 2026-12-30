import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ResearchProjects from '@/components/Projects/ResearchProjects';
import { founderNoteCount, founderTopics } from '@/data/founder-resources';
import profile from '@/data/profile.json';
import { FOUNDER_RESOURCES_PATH } from '@/data/routes';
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
  it('gives visitors direct routes into each area and preserves case-study evidence', () => {
    const { container } = render(<HomePage />);
    const explore = screen.getByRole('navigation', {
      name: 'Explore the portfolio',
    });
    for (const path of [
      '#selected-work',
      '#public-projects',
      '#latest-writing',
    ]) {
      expect(explore.querySelector(`a[href="${path}"]`)).toBeInTheDocument();
      expect(container.querySelector(path)).toBeInTheDocument();
    }
    for (const slug of [
      'startup-kpi-dashboard',
      'mca-startup-intelligence',
      'programme-impact-reporting',
    ]) {
      expect(
        container.querySelector(`a[href^="/case-studies/${slug}"]`),
      ).toBeInTheDocument();
    }
    expect(
      screen.getByRole('heading', {
        name: profile.name,
        level: 1,
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(
      screen.getByText('From agriculture to startup ecosystems.'),
    ).toBeInTheDocument();
  });
  it('provides the founder library directly from the hero and footer', () => {
    const { container } = render(<HomePage />);
    const link = screen.getByRole('link', {
      name: 'Explore founder resources',
    });
    expect(link).toHaveAttribute('href', FOUNDER_RESOURCES_PATH);
    expect(container.querySelector('#intro')).toContainElement(link);
    expect(
      screen.getByText(
        new RegExp(
          `${founderNoteCount} linked notes across ${founderTopics.length} strategy topics`,
        ),
      ),
    ).toBeInTheDocument();
    expect(
      screen
        .getByRole('navigation', { name: 'Site' })
        .querySelector(`a[href="${FOUNDER_RESOURCES_PATH}"]`),
    ).toBeInTheDocument();
    expect(
      screen
        .getByRole('navigation', { name: 'Site' })
        .querySelector('a[href="/startup-ecosystem"]'),
    ).toBeInTheDocument();
  });
  it('shows documented scope instead of a generic workflow diagram', () => {
    render(<HomePage />);
    expect(screen.getByText('30-day SLA target')).toBeInTheDocument();
    expect(screen.getByText('309 sector folders')).toBeInTheDocument();
    expect(screen.getByText('ETM 2026 & NIRF')).toBeInTheDocument();
    expect(
      screen.getByText('Developed · ongoing operations'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Developed · enrichment in development'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Report prepared · collection structured'),
    ).toBeInTheDocument();
    expect(screen.queryByText('Workflow overview')).not.toBeInTheDocument();
  });
  it('keeps the full research dashboards available on the work index', () => {
    render(<ResearchProjects />);
    const dashboards = screen.getAllByRole('link', { name: /Dashboard demo/ });
    expect(dashboards).toHaveLength(2);
    expect(dashboards.map((link) => link.getAttribute('href'))).toContain(
      'https://newssentimentanalysis.streamlit.app/',
    );
    for (const dashboard of dashboards) {
      expect(dashboard).toHaveAttribute('target', '_blank');
      expect(dashboard).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });
});
