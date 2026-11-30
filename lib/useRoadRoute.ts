'use client';

import { useEffect, useState } from 'react';
import { AIRPORT } from '@/lib/data/destinations';
import type { RoadRoute } from '@/lib/road-route';

export type { RoadRoute };

// Shared across every map/panel on the page so the same route is fetched once.
const resolved = new Map<string, RoadRoute>();
const pending = new Map<string, Promise<RoadRoute>>();

function fetchRoute(key: string): Promise<RoadRoute> {
  const hit = resolved.get(key);
  if (hit) return Promise.resolve(hit);
  let p = pending.get(key);
  if (!p) {
    p = fetch(`/api/route?stops=${encodeURIComponent(key)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`route ${r.status}`))))
      .then((data: RoadRoute) => {
        resolved.set(key, data);
        return data;
      })
      .finally(() => pending.delete(key));
    pending.set(key, p);
  }
  return p;
}

/** Ordered stop slugs → the list sent to the router (optionally a loop from the airport). */
export function routeStops(stops: string[], loop: boolean): string[] {
  if (!stops.length) return [];
  return loop ? [AIRPORT.slug, ...stops, AIRPORT.slug] : stops;
}

export type RoadRouteState =
  | { status: 'idle'; data?: undefined }
  | { status: 'loading'; data?: undefined }
  | { status: 'ok'; data: RoadRoute }
  | { status: 'error'; data?: undefined };

/** Driving route along real roads for the given stops. */
export function useRoadRoute(stops: string[], loop = true): RoadRouteState {
  const all = routeStops(stops, loop);
  const key = all.length >= 2 ? all.join(',') : '';
  const [result, setResult] = useState<{ key: string; data?: RoadRoute; error?: boolean } | null>(null);

  useEffect(() => {
    if (!key || resolved.has(key)) return;
    let alive = true;
    fetchRoute(key)
      .then((data) => alive && setResult({ key, data }))
      .catch(() => alive && setResult({ key, error: true }));
    return () => {
      alive = false;
    };
  }, [key]);

  if (!key) return { status: 'idle' };
  const cached = resolved.get(key);
  if (cached) return { status: 'ok', data: cached };
  if (result?.key === key) return result.error ? { status: 'error' } : { status: 'ok', data: result.data! };
  return { status: 'loading' };
}
