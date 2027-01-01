import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { RESUME_PDF_PATH } from '@/data/conversion';
import { datasets } from '@/data/datasets';
import certifications from '@/data/resume/certifications';
import degrees from '@/data/resume/degrees';
import work from '@/data/resume/work';
import ResumePage from '../resume/page';

// Job and degree links are printed as text, and course links remain PDF
// annotations, so all three need destinations that still mean something on paper.
describe('resume link data', () => {
  it('gives every company, school and course a lasting absolute URL', () => {
    for (const link of [
      ...work.map((job) => job.url),
      ...degrees.map((degree) => degree.link),
      ...certifications.map((item) => item.url),
    ]) {
      const url = new URL(link);

      expect(['http:', 'https:']).toContain(url.protocol);
      expect(url.hostname).not.toBe('');
      // A `jsessionid` is bound to a server session that has expired.
      expect(link.toLowerCase()).not.toContain('jsessionid');
    }
  });

  it('links each certification to its credential and each project to its method', () => {
    render(<ResumePage />);
    for (const item of certifications) {
      expect(
        screen.getByRole('link', {
          name: `${item.title} (opens in a new tab)`,
        }),
      ).toHaveAttribute('href', item.url);
    }
    for (const project of datasets) {
      const link = screen.getByRole('link', { name: project.title });
      expect(
        new URL((link as HTMLAnchorElement).href).pathname.replace(/\/$/, ''),
      ).toBe(`/projects/${project.slug}`);
    }
  });
});

describe('resume print control', () => {
  it('offers a separate PDF download and machine-readable resume', () => {
    render(<ResumePage />);
    const download = screen.getByRole('link', { name: 'Download PDF' });
    expect(download).toHaveAttribute('download');
    expect(download).toHaveAttribute('href', `..${RESUME_PDF_PATH}`);
    expect(screen.getByRole('link', { name: 'JSON Resume' })).toHaveAttribute(
      'href',
      '../resume.json',
    );
  });

  it('opens the print dialog', () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => {});
    render(<ResumePage />);

    fireEvent.click(screen.getByRole('button', { name: 'Print' }));

    expect(print).toHaveBeenCalledOnce();
    print.mockRestore();
  });
});
