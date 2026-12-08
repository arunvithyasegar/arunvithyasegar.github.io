'use client';

import { useAnimateMini as useAnimate } from 'motion/react';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import usePrefersReducedMotion, {
  REDUCED_MOTION_QUERY,
} from '@/hooks/usePrefersReducedMotion';
import styles from './LightBeamHero.module.css';

interface Props {
  children: ReactNode;
  aside?: ReactNode;
  labelId: string;
  id?: string;
}

/** A static, readable hero progressively enhanced with interruptible WAAPI motion. */
export default function LightBeamHero({ children, aside, labelId, id }: Props) {
  const [scope, animate] = useAnimate<HTMLElement>();
  const reduced = usePrefersReducedMotion();
  const [running, setRunning] = useState(true);
  const [open, setOpen] = useState(true);
  const [supported, setSupported] = useState(false);
  const active = useRef<ReturnType<typeof animate>[]>([]);
  const breath = useRef<ReturnType<typeof animate> | null>(null);
  const opening = useRef<ReturnType<typeof animate> | null>(null);
  const userPaused = useRef(false);
  const visible = useRef(true);

  useEffect(() => {
    const host = scope.current;
    if (!host) return;
    const still = reduced || window.matchMedia?.(REDUCED_MOTION_QUERY).matches;
    const stop = () => {
      for (const control of active.current) control.stop();
      active.current = [];
      breath.current = null;
      opening.current = null;
    };
    stop();
    if (typeof host.animate !== 'function') return stop;
    setSupported(true);
    if (still) {
      // A changed OS preference must also settle an interrupted opening.
      for (const element of host.querySelectorAll<HTMLElement>(
        '[data-beam-part]',
      )) {
        element.style.opacity = '1';
        element.style.transform = 'none';
      }
      return stop;
    }
    {
      setOpen(true);
      const cone = host.querySelector<HTMLElement>('[data-beam-part="cone"]');
      const copy = host.querySelector<HTMLElement>('[data-beam-part="copy"]');
      const notes = host.querySelector<HTMLElement>('[data-beam-part="notes"]');
      const glint = host.querySelector<HTMLElement>('[data-beam-part="glint"]');
      if (cone) cone.style.transform = 'scaleY(0.05)';
      if (copy) {
        copy.style.opacity = '0';
        copy.style.transform = 'translateY(12px)';
      }
      if (notes) notes.style.opacity = '0';
      if (glint) glint.style.opacity = '0.25';
      opening.current = animate(
        '[data-beam-part="cone"]',
        { transform: 'scaleY(1)' },
        { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
      );
      active.current.push(
        opening.current,
        animate(
          '[data-beam-part="copy"]',
          { opacity: 1, transform: 'translateY(0px)' },
          { duration: 0.65, delay: 0.55, ease: 'easeOut' },
        ),
        animate(
          '[data-beam-part="notes"]',
          { opacity: 1 },
          { duration: 0.7, delay: 0.85 },
        ),
        animate('[data-beam-part="glint"]', { opacity: 1 }, { duration: 1.2 }),
      );
    }
    breath.current = animate(
      '[data-beam-part="breath"]',
      { opacity: [0.88, 1, 0.88] },
      { duration: 4, delay: 1.2, repeat: Infinity, ease: 'easeInOut' },
    );
    active.current.push(breath.current);
    const sync = () => {
      const shouldPlay = !document.hidden && inView;
      visible.current = shouldPlay;
      for (const control of active.current) {
        if (control.state === 'finished') continue;
        if (shouldPlay && !(control === breath.current && userPaused.current))
          control.play();
        else control.pause();
      }
    };
    let inView = true;
    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            sync();
          });
    observer?.observe(host);
    document.addEventListener('visibilitychange', sync);
    sync();
    return () => {
      stop();
      observer?.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [animate, reduced, scope]);

  return (
    <section
      ref={scope}
      id={id}
      className={styles.hero}
      aria-labelledby={labelId}
    >
      <div className={styles.art} aria-hidden="true">
        <div className={styles.streak} />
        <div className={styles.cone} data-beam-part="cone">
          <div className={styles.breath} data-beam-part="breath" />
          <div className={styles.warmCore} />
        </div>
        <div className={styles.glint} data-beam-part="glint" />
      </div>
      <div className={styles.layout}>
        <div className={styles.copy} data-beam-part="copy">
          {children}
        </div>
        <aside
          className={styles.notes}
          data-beam-part="notes"
          aria-label="Selected professional scope"
        >
          {aside}
        </aside>
      </div>
      {!reduced && supported && (
        <div className={styles.controls}>
          <button
            type="button"
            aria-pressed={!open}
            onClick={() => {
              const next = !open;
              setOpen(next);
              const previous = opening.current;
              previous?.stop();
              // Stop holds the current transform; new targets do not restart or queue.
              opening.current = animate(
                '[data-beam-part="cone"]',
                { transform: next ? 'scaleY(1)' : 'scaleY(0.18)' },
                { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
              );
              active.current = active.current.filter(
                (control) => control !== previous,
              );
              active.current.push(opening.current);
            }}
          >
            {open ? 'Narrow light' : 'Open light'}
          </button>
          <button
            type="button"
            aria-pressed={!running}
            onClick={() => {
              const next = !running;
              setRunning(next);
              userPaused.current = !next;
              next && visible.current
                ? breath.current?.play()
                : breath.current?.pause();
            }}
          >
            {running ? 'Pause glow' : 'Resume glow'}
          </button>
        </div>
      )}
    </section>
  );
}
