import { NextResponse } from 'next/server';
import { AIRPORT, PLACE_BY_SLUG } from '@/lib/data/destinations';
import type { RoadRoute } from '@/lib/road-route';

/**
 * Road routing proxy.
 * GET /api/route?stops=airport,kandy,ella,airport
 *
 * Takes destination slugs (not raw coordinates, so it can't be used as an open
 * proxy), asks an OSRM server for the driving route along real roads, and
 * returns the line plus distances. Results are cached in memory and at the CDN.
 *
 * The public OSRM servers are fine for light use; for heavy production traffic
 * set ROUTING_URL to your own OSRM instance or a commercial provider.
 */

const PROVIDERS = [
  process.env.ROUTING_URL,
  'https://router.project-osrm.org/route/v1/driving',
  'https://routing.openstreetmap.de/routed-car/route/v1/driving',
].filter(Boolean) as string[];

const MAX_STOPS = 25;

const cache = new Map<string, RoadRoute>();

function point(slug: string) {
  if (slug === AIRPORT.slug) return AIRPORT;
  return PLACE_BY_SLUG[slug];
}

export async function GET(request: Request) {
  const stops = (new URL(request.url).searchParams.get('stops') ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  if (stops.length < 2 || stops.length > MAX_STOPS || stops.some((s) => !point(s))) {
    return NextResponse.json({ error: 'Provide 2–25 known stops' }, { status: 400 });
  }

  const key = stops.join(',');
  const cached = cache.get(key);
  if (cached) return respond(cached);

  const coordString = stops.map((s) => `${point(s)!.lng},${point(s)!.lat}`).join(';');

  for (const base of PROVIDERS) {
    try {
      const res = await fetch(`${base}/${coordString}?overview=full&geometries=geojson`, {
        signal: AbortSignal.timeout(12_000),
        headers: { 'User-Agent': 'budget-roam-website/1.0' },
      });
      if (!res.ok) continue;
      const data = await res.json();
      const r = data?.routes?.[0];
      if (data?.code !== 'Ok' || !r) continue;

      const route: RoadRoute = {
        coords: (r.geometry.coordinates as [number, number][]).map(([lng, lat]) => [
          Math.round(lat * 1e5) / 1e5,
          Math.round(lng * 1e5) / 1e5,
        ]),
        km: Math.round(r.distance / 1000),
        hours: Math.round((r.duration / 3600) * 10) / 10,
        legs: (r.legs as { distance: number; duration: number }[]).map((l) => ({
          km: Math.round(l.distance / 1000),
          hours: Math.round((l.duration / 3600) * 10) / 10,
        })),
      };

      if (cache.size > 300) cache.delete(cache.keys().next().value!);
      cache.set(key, route);
      return respond(route);
    } catch {
      // try the next provider
    }
  }

  return NextResponse.json({ error: 'Routing service unavailable' }, { status: 502 });
}

function respond(route: RoadRoute) {
  return NextResponse.json(route, {
    headers: { 'Cache-Control': 'public, s-maxage=604800, stale-while-revalidate=86400' },
  });
}
