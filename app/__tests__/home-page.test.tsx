import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CaseStudy from '@/components/Projects/CaseStudy';
import ResearchProjects from '@/components/Projects/ResearchProjects';
import { caseStudies } from '@/data/caseStudies';
import profile from '@/data/profile.json';
import { FOUNDER_RESOURCES_PATH } from '@/data/routes';
import HomePage from '../page';
import FounderResourcesPage from '../startup-ecosystem/founder-resources/page';

describe('portfolio homepage', () => {
  it('offers work, resume and contact actions for employers', () => {
    const { container } = render(<HomePage />);
    expect(screen.getByRole('link', { name: 'See my work' })).toHaveAttribute(
      'href',
      '#selected-work',
    );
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
      'agri-supply-operations',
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
      screen.getByText('I connect strategy, data and execution.'),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/I am a business analyst and incubation professional/),
    ).toBeInTheDocument();
  });
  it('provides the founder library directly from the hero and footer', () => {
    const { container } = render(<HomePage />);
    const link = screen.getByRole('link', {
      name: 'Get founder tools',
    });
    expect(link).toHaveAttribute('href', FOUNDER_RESOURCES_PATH);
    expect(container.querySelector('#intro')).toContainElement(link);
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
  it('features three different work decisions instead of status badges', () => {
    render(<HomePage />);
    expect(
      screen.getByText('Owner and deadline visibility'),
    ).toBeInTheDocument();
    expect(screen.getByText('Supply-chain KPI reporting')).toBeInTheDocument();
    expect(screen.getByText('Confirmed vs. potential')).toBeInTheDocument();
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

describe('decision-first evidence and founder tools', () => {
  it('puts original founder tools ahead of external notes, AI and discovery', () => {
    const { container } = render(<FounderResourcesPage />);
    const tools = screen.getByRole('region', {
      name: 'Choose your next decision',
    });
    for (const [label, path] of [
      [
        'Score your incubation application',
        '/startup-ecosystem/incubator-application-readiness/',
      ],
      ['Compare incubators', '/startup-ecosystem/india-incubator-checklist/'],
      ['Plan a B2B pilot', '/startup-ecosystem/pilot-to-purchase/'],
    ]) {
      expect(
        tools.querySelector(
          `a[href="${path}"], a[href="${path.slice(0, -1)}"]`,
        ),
      ).toHaveTextContent(label);
    }
    const ids = [...container.querySelectorAll('section[id]')].map(
      (el) => el.id,
    );
    expect(ids.indexOf('strategy-library')).toBeLessThan(
      ids.indexOf('ai-skill-tree'),
    );
    expect(ids.indexOf('ai-skill-tree')).toBeLessThan(
      ids.indexOf('hacker-news-insights'),
    );
    expect(
      tools.compareDocumentPosition(
        container.querySelector('#strategy-library')!,
      ),
    ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });
  it('labels the application example fictional and distinguishes deadline calculations from outcomes', () => {
    render(<CaseStudy study={caseStudies[0]} />);
    expect(
      screen.getByText(/Fictional records, not actual applications/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Received 25 Nov · due 25 Dec/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/not a measurement of processing speed/),
    ).toBeInTheDocument();
  });
});
