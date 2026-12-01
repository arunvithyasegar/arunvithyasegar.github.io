'use client';

import { useEffect, useState } from 'react';
import useActiveSection from '@/hooks/useActiveSection';

const sections = [
  { id: 'intro', label: 'Intro' },
  { id: 'selected-work', label: 'Work' },
  { id: 'latest-writing', label: 'Writing' },
  { id: 'conversation', label: 'Connect' },
] as const;

export default function SectionRail() {
  const [footerVisible, setFooterVisible] = useState(false);
  useEffect(() => {
    const footer = document.querySelector('.site-footer-new');
    if (!footer || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { rootMargin: '0px 0px -35% 0px' },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);
  // A side rail never obscures content, so only section scroll margins determine
  // the arrival line; it deliberately does not supply the sticky-bar navRef.
  const { activeId, onLinkClick } = useActiveSection(
    sections.map(({ id }) => id),
  );
  return (
    <nav
      className="p-section-rail"
      aria-label="On this page"
      hidden={footerVisible}
    >
      {sections.map(({ id, label }, index) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={onLinkClick}
          aria-current={activeId === id ? 'location' : undefined}
        >
          <span aria-hidden="true">0{index + 1}</span> {label}
        </a>
      ))}
    </nav>
  );
}
