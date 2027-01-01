import { AUTHOR_NAME, SITE_IMAGE_PATH } from '@/lib/utils';

interface ThemePortraitProps {
  width: number;
  height: number;
  priority?: boolean;
  alt?: string;
}

/**
 * Portrait image component.
 *
 * Uses native <img> instead of next/image to:
 * - Avoid shipping next/image runtime for static export
 * - Reduce client-side JavaScript bundle
 */
export default function ThemePortrait({
  width,
  height,
  priority = false,
  alt = AUTHOR_NAME,
}: ThemePortraitProps) {
  return (
    <span className="theme-portrait">
      {/* biome-ignore lint/performance/noImgElement: Using native img to avoid next/image runtime overhead for static export */}
      <img
        src={width <= 48 ? '/images/arun-avatar.webp' : SITE_IMAGE_PATH}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
      />
    </span>
  );
}
