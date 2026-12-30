import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { caseStudies } from '@/data/caseStudies';
import runeRelease from '@/data/rune-release.json';
import Page from '../case-studies/page';

describe('case study explorer', () => {
  it('retains the complete static evidence and native links', () => {
    render(<Page />);
    for (const study of caseStudies) {
      expect(screen.getByText(study.scope)).toBeInTheDocument();
      expect(screen.getByText(study.status)).toBeInTheDocument();
      expect(
        screen.getByRole('link', { name: `Read case study: ${study.title}` }),
      ).toHaveAttribute('href', `/case-studies/${study.slug}`);
    }
  });
  it('only exposes the Rune launcher when the bundle is released', () => {
    render(<Page />);
    const launcher = screen.queryByRole('link', {
      name: /Launch work explorer/,
    });
    if (runeRelease.enabled) {
      expect(launcher).toHaveAttribute('href', '../rune-work-explorer/');
    } else {
      expect(launcher).not.toBeInTheDocument();
    }
  });
});
