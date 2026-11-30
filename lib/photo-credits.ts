import credits from '@/lib/data/image-credits.json';

export interface PhotoCredit {
  key: string;
  image: string;
  title: string;
  author: string;
  authorUrl: string | null;
  source: string;
  license: string;
  licenseUrl: string | null;
  provider: string;
}

export const PHOTO_CREDITS = credits as PhotoCredit[];

const BY_IMAGE = new Map(PHOTO_CREDITS.map((c) => [c.image, c]));

/** Attribution for an image URL used on the site (if we have one). */
export function creditFor(src: string): PhotoCredit | undefined {
  return BY_IMAGE.get(src);
}
