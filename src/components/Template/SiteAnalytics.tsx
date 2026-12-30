'use client';

import { GoogleTagManager, sendGTMEvent } from '@next/third-parties/google';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { RESUME_PDF_PATH } from '@/data/conversion';

function trackClick({ target }: MouseEvent) {
  const link = target instanceof Element ? target.closest('a') : null;
  if (!link) return;
  if (link.protocol === 'mailto:') sendGTMEvent({ event: 'email_click' });
  else if (link.origin === location.origin && link.pathname === RESUME_PDF_PATH)
    sendGTMEvent({ event: 'resume_download' });
  else if (['linkedin.com', 'www.linkedin.com'].includes(link.hostname))
    sendGTMEvent({ event: 'linkedin_click' });
}

/** GA4 tags are managed in this container; do not mount a second GA snippet. */
export default function SiteAnalytics() {
  const path = usePathname();
  const contact = useRef(false);
  useEffect(() => {
    const current = path === '/contact/' || path === '/contact';
    if (current && !contact.current)
      sendGTMEvent({ event: 'contact_page_view' });
    contact.current = current;
  }, [path]);
  useEffect(() => {
    document.addEventListener('click', trackClick, true);
    return () => document.removeEventListener('click', trackClick, true);
  }, []);
  return <GoogleTagManager gtmId="GTM-K8J34B3G" />;
}
