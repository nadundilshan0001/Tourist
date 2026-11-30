import { Bus, Car, Shuffle } from 'lucide-react';
import type { Itinerary } from '@/lib/data/itineraries';

export const TRANSPORT_ICON = { public: Bus, private: Car, mixed: Shuffle } as const;
export const TRANSPORT_LABEL = {
  public: 'Public transport',
  private: 'Private car & driver',
  mixed: 'Car + scenic train',
} as const;

/** Link into the Plan My Trip wizard, prefilled from a sample itinerary */
export function customiseHref(it: Itinerary) {
  const p = new URLSearchParams({
    places: it.route.join(','),
    style: it.style,
    transport: it.transport,
    interests: it.interests.join(','),
    itinerary: it.slug,
  });
  return `/plan-my-trip?${p.toString()}`;
}
