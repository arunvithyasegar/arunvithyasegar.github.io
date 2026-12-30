import { sendGTMEvent } from '@next/third-parties/google';
import { fireEvent, render } from '@testing-library/react';
import { usePathname } from 'next/navigation';
import { expect, it, vi } from 'vitest';
import SiteAnalytics from '@/components/Template/SiteAnalytics';
import { RESUME_PDF_PATH } from '@/data/conversion';

vi.mock('@next/third-parties/google', () => ({
  GoogleTagManager: () => null,
  sendGTMEvent: vi.fn(),
}));
vi.mock('next/navigation', () => ({ usePathname: vi.fn() }));
it('measures visits and link activations without forwarding link data', () => {
  vi.mocked(usePathname).mockReturnValue('/contact/');
  const { rerender } = render(<SiteAnalytics />);
  rerender(<SiteAnalytics />);
  for (const href of [
    'mailto:test@example.org?subject=private',
    RESUME_PDF_PATH,
    'https://linkedin.com/in/test',
    'https://example.org/',
  ]) {
    const link = document.createElement('a');
    link.href = href;
    link.onclick = (e) => e.preventDefault();
    const child = document.createElement('span');
    link.append(child);
    document.body.append(link);
    fireEvent.click(child);
    link.remove();
  }
  expect(vi.mocked(sendGTMEvent).mock.calls).toEqual(
    [
      'contact_page_view',
      'email_click',
      'resume_download',
      'linkedin_click',
    ].map((event) => [{ event }]),
  );
});
