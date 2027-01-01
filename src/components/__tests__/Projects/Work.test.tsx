import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CaseStudy from '@/components/Projects/CaseStudy';
import ResearchProjects from '@/components/Projects/ResearchProjects';
import VentureWork from '@/components/Projects/VentureWork';
import { caseStudies, featuredCaseStudies } from '@/data/caseStudies';
import { datasets } from '@/data/datasets';
import { ventureWork } from '@/data/ventureWork';

describe('work and case studies', () => {
  it('links directly to the featured studies without opening a disclosure', () => {
    render(<VentureWork />);
    for (const study of featuredCaseStudies) {
      const link = screen.getByRole('link', {
        name: (name) => name.includes(study.title),
      });
      expect(link).toBeVisible();
      expect(link.getAttribute('href')?.replace(/\/$/, '')).toBe(
        `/case-studies/${study.slug}`,
      );
    }
  });

  it('keeps each public role fragment attached to the right evidence', () => {
    render(<VentureWork />);
    for (const item of ventureWork) {
      const target = document.getElementById(item.id);
      expect(target).toHaveTextContent(item.title);
      expect(target).toHaveTextContent(item.outcome);
    }
  });

  it.each(caseStudies)('shows the result and limits for $slug', (study) => {
    render(<CaseStudy study={study} />);
    expect(screen.getByText(study.result)).toBeVisible();
    const sample = screen.queryByRole('region', {
      name: 'Application pipeline',
    });
    if (study.slug === 'startup-kpi-dashboard') {
      expect(sample).toBeVisible();
      expect(sample).toHaveTextContent(/sample data/i);
    } else {
      expect(sample).toBeNull();
    }
  });

  it('keeps the agricultural scorecard linked and its definitions separate from measured results', () => {
    const study = featuredCaseStudies.find(
      (item) => item.slug === 'agri-supply-operations',
    );
    if (!study) throw new Error('Missing payAgri study');
    render(<CaseStudy study={study} />);
    const scorecard = screen.getByRole('table', {
      name: /illustrative operations scorecard/i,
    });
    expect(scorecard).toContainElement(document.getElementById('sample-kpi'));
    expect(within(scorecard).getAllByRole('rowheader')).toHaveLength(3);
    const next = within(
      screen.getByRole('navigation', { name: 'Continue exploring' }),
    ).getByRole('link');
    expect(next.getAttribute('href')).toMatch(
      /\/case-studies\/startup-kpi-dashboard\/?$/,
    );
  });

  it('pairs each published notebook with the right source and dashboard', () => {
    render(<ResearchProjects />);
    for (const dataset of datasets) {
      const actions = within(
        screen.getByRole('navigation', { name: dataset.title }),
      );
      expect(actions.getByRole('link', { name: /^GitHub/ })).toHaveAttribute(
        'href',
        dataset.code,
      );
      if (dataset.dashboard) {
        expect(
          actions.getByRole('link', { name: /^Dashboard demo/ }),
        ).toHaveAttribute('href', dataset.dashboard);
      }
    }
  });
});
