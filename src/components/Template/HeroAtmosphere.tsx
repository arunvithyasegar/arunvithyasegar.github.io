'use client';

import type { PointerEvent, ReactNode } from 'react';

export default function HeroAtmosphere({ children }: { children: ReactNode }) {
  function reveal(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse') return;
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    element.style.setProperty('--hero-x', `${event.clientX - rect.left}px`);
    element.style.setProperty('--hero-y', `${event.clientY - rect.top}px`);
  }

  return (
    <div className="p-portrait-stage" onPointerMove={reveal}>
      {children}
    </div>
  );
}
