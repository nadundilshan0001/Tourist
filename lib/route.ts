import { AIRPORT, PLACE_BY_SLUG } from '@/lib/data/destinations';

type LatLng = { lat: number; lng: number };

/** Great-circle distance in km */
export function haversineKm(a: LatLng, b: LatLng): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

function coords(slug: string): LatLng {
  if (slug === AIRPORT.slug) return AIRPORT;
  const p = PLACE_BY_SLUG[slug];
  return p ? { lat: p.lat, lng: p.lng } : AIRPORT;
}

function tourLength(order: string[]): number {
  const stops = [AIRPORT.slug, ...order, AIRPORT.slug];
  let total = 0;
  for (let i = 0; i < stops.length - 1; i++) total += haversineKm(coords(stops[i]), coords(stops[i + 1]));
  return total;
}

/**
 * Orders the chosen destinations into a sensible loop that starts and ends at
 * the airport: nearest-neighbour seed, then 2-opt improvement. Fast for the
 * handful of stops a traveller picks.
 */
export function optimiseRoute(slugs: string[]): string[] {
  const valid = slugs.filter((s) => PLACE_BY_SLUG[s]);
  if (valid.length <= 2) {
    // With ≤2 stops either order is equal; keep a stable, natural ordering.
    return [...valid].sort((a, b) => haversineKm(AIRPORT, coords(a)) - haversineKm(AIRPORT, coords(b)));
  }

  const remaining = new Set(valid);
  const order: string[] = [];
  let current: LatLng = AIRPORT;
  while (remaining.size) {
    let best = '';
    let bestD = Infinity;
    for (const s of remaining) {
      const d = haversineKm(current, coords(s));
      if (d < bestD) {
        bestD = d;
        best = s;
      }
    }
    order.push(best);
    remaining.delete(best);
    current = coords(best);
  }

  let improved = true;
  let bestLen = tourLength(order);
  while (improved) {
    improved = false;
    for (let i = 0; i < order.length - 1; i++) {
      for (let k = i + 1; k < order.length; k++) {
        const candidate = [...order.slice(0, i), ...order.slice(i, k + 1).reverse(), ...order.slice(k + 1)];
        const len = tourLength(candidate);
        if (len + 0.01 < bestLen) {
          order.splice(0, order.length, ...candidate);
          bestLen = len;
          improved = true;
        }
      }
    }
  }
  return order;
}
