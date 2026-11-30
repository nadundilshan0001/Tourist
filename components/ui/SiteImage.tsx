'use client';

import Image, { type ImageLoaderProps, type ImageProps } from 'next/image';

const UNSPLASH = 'https://images.unsplash.com/';

/**
 * Unsplash photos are served straight from Unsplash's image CDN (hotlinking is
 * required by the Unsplash API guidelines); the CDN resizes them per device via
 * w/q params, so each screen downloads only the size it needs.
 */
function unsplashLoader({ src, width, quality }: ImageLoaderProps) {
  const url = new URL(src);
  url.searchParams.set('w', String(width));
  url.searchParams.set('q', String(quality ?? 75));
  url.searchParams.set('auto', 'format');
  url.searchParams.set('fit', 'max');
  return url.toString();
}

/** Drop-in replacement for next/image that handles Unsplash URLs properly. */
export default function SiteImage(props: ImageProps) {
  const isUnsplash = typeof props.src === 'string' && props.src.startsWith(UNSPLASH);
  // eslint-disable-next-line jsx-a11y/alt-text -- alt is passed through in props
  return <Image {...props} loader={isUnsplash ? unsplashLoader : props.loader} />;
}
