'use client';

import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import usePrefersReducedMotion, {
  REDUCED_MOTION_QUERY,
} from '@/hooks/usePrefersReducedMotion';
import './iris-scroll.css';

export type IrisPhoto = {
  src: string;
  alt: string;
  fit?: 'cover' | 'contain';
  position?: string;
};
type Props = {
  text: string;
  at?: number;
  image: IrisPhoto;
  children?: ReactNode;
  length?: number;
  ground?: string;
  ink?: string;
  weight?: number;
  className?: string;
  labelId?: string;
};
const clamp = (value: number, low: number, high: number) =>
  Math.min(high, Math.max(low, value));

/** Adapted from the supplied iris reveal. Static content is the default, not a hidden fallback. */
export function IrisScroll({
  text,
  at,
  image,
  children,
  length = 0.65,
  ground = 'var(--color-bg-alt)',
  ink = 'var(--color-fg-bold)',
  weight = 500,
  className = '',
  labelId,
}: Props) {
  const host = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const line = useRef<HTMLHeadingElement>(null);
  const inverse = useRef<HTMLParagraphElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const id = useId();
  const reduced = usePrefersReducedMotion();
  const [useStatic, setUseStatic] = useState(false);
  const [enhanced, setEnhanced] = useState(false);
  const words = text.trim().split(/\s+/).filter(Boolean);
  const slot = clamp(
    Number.isFinite(at) ? Math.floor(at!) : Math.max(0, words.length - 1),
    0,
    words.length,
  );
  const distance = clamp(Number.isFinite(length) ? length : 0.65, 0.35, 2);

  useEffect(() => {
    const root = host.current;
    const frame = stage.current;
    const marker = dot.current;
    const reveal = layer.current;
    const img = photo.current;
    const heading = line.current;
    const white = inverse.current;
    const outro = content.current;
    if (
      !root ||
      !frame ||
      !marker ||
      !reveal ||
      !img ||
      !heading ||
      !white ||
      !outro
    )
      return;
    const forcedColors = window.matchMedia?.('(forced-colors: active)');
    let disposed = false;
    let visible = false;
    let active = false;
    let raf = 0;
    let progress = 0;
    let previous = 0;
    let arrived = false;
    let geometry = {
      x: 0,
      y: 0,
      radius: 1,
      width: 1,
      height: 1,
      top: 0,
      span: 1,
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      previous = 0;
    };
    const reset = () => {
      stop();
      active = false;
      delete root.dataset.iris;
      delete root.dataset.arrived;
      root.style.removeProperty('--iris-total-height');
      root.style.removeProperty('--iris-frame-height');
      reveal.style.removeProperty('clip-path');
      img.style.removeProperty('transform');
      img.style.removeProperty('transform-origin');
      heading.style.removeProperty('opacity');
      white.style.removeProperty('opacity');
      outro.inert = false;
      outro.removeAttribute('aria-hidden');
      setEnhanced(false);
    };
    const apply = (p: number) => {
      const k = clamp(p / 0.88, 0, 1);
      const ease = k * k * (3 - 2 * k);
      const { x: x0, y: y0, radius: start, width, height } = geometry;
      const x = x0 + (width / 2 - x0) * ease;
      const y = y0 + (height / 2 - y0) * ease;
      const end = Math.hypot(width / 2, height / 2) + 2;
      const radius = start * (end / start) ** (k * 0.75 + k * k * 0.25);
      reveal.style.clipPath = `circle(${radius.toFixed(2)}px at ${x.toFixed(2)}px ${y.toFixed(2)}px)`;
      img.style.transformOrigin = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
      img.style.transform = `scale(${(1.18 - 0.18 * ease).toFixed(4)})`;
      heading.style.opacity = String(1 - clamp((k - 0.3) / 0.4, 0, 1));
      white.style.opacity = String(1 - clamp((k - 0.2) / 0.35, 0, 1));
      // Never hide a link that already has keyboard focus.
      arrived =
        p > 0.93 ||
        (arrived && p > 0.88) ||
        outro.contains(document.activeElement);
      root.dataset.arrived = String(arrived);
      outro.inert = !arrived;
      if (arrived) outro.removeAttribute('aria-hidden');
      else outro.setAttribute('aria-hidden', 'true');
    };
    const tick = (now: number) => {
      raf = 0;
      if (!active || !visible || document.hidden || disposed) return;
      // Geometry of the text/dot is cached; only the scrolling host position is read per frame.
      const target = clamp(
        (geometry.top - root.getBoundingClientRect().top) / geometry.span,
        0,
        1,
      );
      const dt = previous ? Math.min(0.05, (now - previous) / 1000) : 1 / 60;
      previous = now;
      progress =
        Math.abs(target - progress) > 0.5 ||
        Math.abs(target - progress) < 0.0001
          ? target
          : progress + (target - progress) * (1 - Math.exp(-dt * 7));
      apply(progress);
      if (progress !== target) raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (active && visible && !document.hidden && !raf)
        raf = requestAnimationFrame(tick);
    };
    const measure = () => {
      if (disposed) return;
      const still =
        reduced || window.matchMedia?.(REDUCED_MOTION_QUERY).matches;
      const supported =
        typeof CSS !== 'undefined' &&
        CSS.supports?.('clip-path', 'circle(10px at 10px 10px)') &&
        typeof IntersectionObserver !== 'undefined';
      if (
        useStatic ||
        still ||
        forcedColors?.matches ||
        !supported ||
        window.innerWidth < 900 ||
        window.innerHeight < 600
      ) {
        reset();
        return;
      }
      // If enhancement would hide an already focused child, keep the static view.
      if (!active && outro.contains(document.activeElement)) return;
      root.dataset.iris = 'enhanced';
      const top = Number.parseFloat(getComputedStyle(frame).top) || 0;
      const height = Math.max(280, Math.min(736, window.innerHeight - top));
      root.style.setProperty('--iris-frame-height', `${height}px`);
      root.style.setProperty(
        '--iris-total-height',
        `${height * (1 + distance)}px`,
      );
      root.dataset.iris = 'enhanced';
      const bounds = frame.getBoundingClientRect();
      const point = marker.getBoundingClientRect();
      if (!bounds.width || !bounds.height || !point.width) {
        reset();
        return;
      }
      geometry = {
        x: point.left - bounds.left + point.width / 2,
        y: point.top - bounds.top + point.height / 2,
        radius: Math.max(1, point.width / 2),
        width: bounds.width,
        height: bounds.height,
        top,
        span: Math.max(1, height * distance),
      };
      active = true;
      setEnhanced(true);
      apply(progress);
      wake();
    };
    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (!visible) stop();
            else wake();
          });
    const resizer =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(measure);
    const visibility = () => {
      if (document.hidden) stop();
      else wake();
    };
    const failedImage = () => {
      reset();
      setUseStatic(true);
    };
    measure();
    if (useStatic) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      heading.scrollIntoView?.({ block: 'start', behavior: 'instant' });
    }
    observer?.observe(root);
    resizer?.observe(frame);
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', measure);
    forcedColors?.addEventListener?.('change', measure);
    document.addEventListener('visibilitychange', visibility);
    outro.addEventListener('focusout', wake);
    img.addEventListener('error', failedImage);
    document.fonts?.ready.then(() => {
      if (!disposed) measure();
    });
    return () => {
      disposed = true;
      stop();
      observer?.disconnect();
      resizer?.disconnect();
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', measure);
      forcedColors?.removeEventListener?.('change', measure);
      document.removeEventListener('visibilitychange', visibility);
      outro.removeEventListener('focusout', wake);
      img.removeEventListener('error', failedImage);
      // Restore the readable DOM without scheduling state during unmount.
      delete root.dataset.iris;
      delete root.dataset.arrived;
      outro.inert = false;
      outro.removeAttribute('aria-hidden');
      reveal.style.removeProperty('clip-path');
      img.style.removeProperty('transform');
      heading.style.removeProperty('opacity');
      white.style.removeProperty('opacity');
    };
  }, [reduced, useStatic, distance, slot, text]);

  const phrase = (duplicate: boolean) => (
    <span className="iris-phrase" style={{ fontWeight: weight }}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          {index === slot && (
            <>
              <span
                ref={duplicate ? undefined : dot}
                className="iris-dot"
                aria-hidden="true"
              />{' '}
            </>
          )}
          {word}
          {index < words.length - 1 ? ' ' : ''}
        </span>
      ))}
      {slot === words.length && (
        <>
          {' '}
          <span
            ref={duplicate ? undefined : dot}
            className="iris-dot"
            aria-hidden="true"
          />
        </>
      )}
    </span>
  );
  const titleId = labelId ?? `iris-${id}`;
  return (
    <section
      ref={host}
      className={`iris-host ${className}`}
      style={{ '--iris-ground': ground, '--iris-ink': ink } as CSSProperties}
      aria-labelledby={titleId}
    >
      <div ref={stage} className="iris-frame">
        <h2 ref={line} id={titleId} aria-label={text} className="iris-line">
          {phrase(false)}
        </h2>
        <div ref={layer} className="iris-visual">
          {/* biome-ignore lint/performance/noImgElement: Local portrait is lazy-loaded and transformed directly; no image runtime is needed. */}
          <img
            ref={photo}
            src={image.src}
            alt={image.alt}
            width={1024}
            height={1024}
            loading="lazy"
            decoding="async"
            className="iris-photo"
            style={{
              objectFit: image.fit ?? 'cover',
              objectPosition: image.position ?? 'center',
            }}
          />
          <p
            ref={inverse}
            className="iris-line iris-inverse"
            aria-hidden="true"
          >
            {phrase(true)}
          </p>
        </div>
        <p className="iris-hint" aria-hidden="true">
          Scroll to reveal the perspective behind the work
        </p>
        <div ref={content} className="iris-content">
          {children}
        </div>
        {enhanced && (
          <button
            type="button"
            className="iris-static"
            onClick={() => setUseStatic(true)}
          >
            Use static view
          </button>
        )}
      </div>
    </section>
  );
}
export default IrisScroll;
