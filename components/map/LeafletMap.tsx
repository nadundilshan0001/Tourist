'use client';

import 'leaflet/dist/leaflet.css';
import { useEffect, useMemo } from 'react';
import L from 'leaflet';
import { renderToStaticMarkup } from 'react-dom/server';
import { Car, Plane } from 'lucide-react';
import { CircleMarker, MapContainer, Marker, TileLayer, Tooltip, useMap } from 'react-leaflet';
import { AIRPORT, PLACES, PLACE_BY_SLUG } from '@/lib/data/destinations';
import { useRoadRoute } from '@/lib/useRoadRoute';
import type { RouteMapProps } from '@/components/map/RouteMap';

// Map tiles. OpenStreetMap's own tiles are fine for low traffic; for a busy
// production site set NEXT_PUBLIC_MAP_TILE_URL (+ _ATTRIBUTION) to a provider
// with an API key, e.g. MapTiler or Stadia Maps.
const TILE_URL = process.env.NEXT_PUBLIC_MAP_TILE_URL || 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const TILE_ATTRIBUTION =
  process.env.NEXT_PUBLIC_MAP_TILE_ATTRIBUTION ||
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

// The island's extent — the map is always framed on this and can't leave it.
const SRI_LANKA_BOUNDS = L.latLngBounds([5.9, 79.62], [9.85, 81.9]);
const MAX_BOUNDS = SRI_LANKA_BOUNDS.pad(0.08);

function stopIcon(n: number, highlighted: boolean) {
  return L.divIcon({
    className: '',
    html: `<div class="rm-stop${highlighted ? ' rm-stop--hi' : ''}">${n}</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    tooltipAnchor: [14, 0],
  });
}

const airportIcon = L.divIcon({
  className: '',
  html: `<div class="rm-airport" title="Airport">${renderToStaticMarkup(<Plane size={15} strokeWidth={2.25} />)}</div>`,
  iconSize: [30, 30],
  iconAnchor: [15, 15],
  tooltipAnchor: [15, 0],
});

const vehicleIcon = L.divIcon({
  className: '',
  html: `<div class="rm-vehicle">${renderToStaticMarkup(<Car size={16} strokeWidth={2.25} />)}</div>`,
  iconSize: [30, 30],
  iconAnchor: [15, 15],
});

/**
 * Frames the map on Sri Lanka and stops visitors zooming out or panning past
 * it. Refits whenever the container is resized. A single stop gets a close-up.
 */
function FitIsland({ focus }: { focus: [number, number] | null }) {
  const map = useMap();
  const focusKey = focus ? focus.join(',') : '';
  useEffect(() => {
    const fit = () => {
      map.invalidateSize();
      const islandZoom = map.getBoundsZoom(SRI_LANKA_BOUNDS, false, L.point(16, 16));
      map.setMinZoom(islandZoom);
      if (focus) map.setView(focus, Math.max(islandZoom, 9), { animate: false });
      else map.fitBounds(SRI_LANKA_BOUNDS, { padding: [8, 8], animate: false });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(map.getContainer());
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, focusKey]);
  return null;
}

/** Drop Leaflet's own "Leaflet" credit prefix; the OpenStreetMap credit stays (licence requirement). */
function AttributionPrefix() {
  const map = useMap();
  useEffect(() => {
    map.attributionControl?.setPrefix(false);
  }, [map]);
  return null;
}

/** Fast flat-earth distance — plenty accurate for animation pacing. */
function segLen(a: [number, number], b: [number, number]) {
  const dLat = b[0] - a[0];
  const dLng = (b[1] - a[1]) * Math.cos((a[0] * Math.PI) / 180);
  return Math.sqrt(dLat * dLat + dLng * dLng);
}

/**
 * Draws the road route progressively from the airport, then sends a small
 * vehicle round the loop. Respects prefers-reduced-motion.
 */
function AnimatedRoute({ coords }: { coords: [number, number][] }) {
  const map = useMap();

  useEffect(() => {
    if (coords.length < 2) return;

    const cum = [0];
    for (let i = 1; i < coords.length; i++) cum.push(cum[i - 1] + segLen(coords[i - 1], coords[i]));
    const total = cum[cum.length - 1];

    // Index of the first point at or beyond distance d
    const indexAt = (d: number) => {
      let lo = 0;
      let hi = cum.length - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (cum[mid] < d) lo = mid + 1;
        else hi = mid;
      }
      return lo;
    };
    const pointAt = (d: number): [number, number] => {
      const i = Math.max(1, indexAt(d));
      const span = cum[i] - cum[i - 1] || 1;
      const t = Math.min(1, Math.max(0, (d - cum[i - 1]) / span));
      const [a, b] = [coords[i - 1], coords[i]];
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    };

    const casing = L.polyline([], { color: '#ffffff', weight: 8, opacity: 0.95, interactive: false }).addTo(map);
    const line = L.polyline([], { color: '#1A73E8', weight: 5, opacity: 0.95, interactive: false }).addTo(map);
    const vehicle = L.marker(coords[0], { icon: vehicleIcon, interactive: false, keyboard: false, zIndexOffset: 300 });

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      casing.setLatLngs(coords);
      line.setLatLngs(coords);
      return () => {
        casing.remove();
        line.remove();
      };
    }

    const DRAW_MS = 2200;
    const LOOP_MS = Math.min(26000, Math.max(9000, total * 2600));
    const ease = (p: number) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2);
    let raf = 0;
    let start = 0;

    const drive = (t: number) => {
      if (!start) start = t;
      const p = ((t - start) % LOOP_MS) / LOOP_MS;
      vehicle.setLatLng(pointAt(p * total));
      raf = requestAnimationFrame(drive);
    };

    const draw = (t: number) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / DRAW_MS);
      const d = ease(p) * total;
      const pts = [...coords.slice(0, indexAt(d)), pointAt(d)];
      casing.setLatLngs(pts);
      line.setLatLngs(pts);
      vehicle.setLatLng(pts[pts.length - 1]);
      if (p < 1) raf = requestAnimationFrame(draw);
      else {
        casing.setLatLngs(coords);
        line.setLatLngs(coords);
        start = 0;
        raf = requestAnimationFrame(drive);
      }
    };

    vehicle.addTo(map);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      casing.remove();
      line.remove();
      vehicle.remove();
    };
  }, [coords, map]);

  return null;
}

export default function LeafletMap({
  stops,
  loop = true,
  selected,
  onToggle,
  showAllPlaces = false,
  highlight = null,
  className,
  labels,
  compact = false,
}: RouteMapProps) {
  const alwaysLabel = (labels ?? (stops.length <= 6 ? 'always' : 'hover')) === 'always';
  const route = useRoadRoute(stops, loop);
  const selectedSet = useMemo(() => new Set(selected ?? stops), [selected, stops]);
  const showAirport = loop && stops.length > 0;

  const single = !loop && stops.length === 1 ? PLACE_BY_SLUG[stops[0]] : null;
  const focus = useMemo<[number, number] | null>(() => (single ? [single.lat, single.lng] : null), [single]);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-gray-200 ${compact ? 'rm-compact' : ''} ${className ?? 'h-96'}`}
    >
      <MapContainer
        bounds={SRI_LANKA_BOUNDS}
        maxBounds={MAX_BOUNDS}
        maxBoundsViscosity={1}
        zoomSnap={0.25}
        minZoom={6}
        maxZoom={16}
        scrollWheelZoom={false}
        zoomControl={!compact}
        className="h-full w-full z-0"
      >
        <AttributionPrefix />
        <TileLayer attribution={TILE_ATTRIBUTION} url={TILE_URL} />
        <FitIsland focus={focus} />

        {route.status === 'ok' && <AnimatedRoute coords={route.data.coords} />}

        {/* Unselected destinations */}
        {showAllPlaces &&
          PLACES.filter((p) => !selectedSet.has(p.slug)).map((p) => (
            <CircleMarker
              key={p.slug}
              center={[p.lat, p.lng]}
              radius={highlight === p.slug ? 8 : 6}
              pathOptions={{ color: '#0B4F8A', weight: 2, fillColor: '#ffffff', fillOpacity: 1 }}
              eventHandlers={onToggle ? { click: () => onToggle(p.slug) } : undefined}
            >
              <Tooltip direction="top" offset={[0, -6]}>
                {p.name}
                {onToggle ? ' — click to add' : ''}
              </Tooltip>
            </CircleMarker>
          ))}

        {/* Stops, numbered in travel order */}
        {stops.map((slug, i) => {
          const p = PLACE_BY_SLUG[slug];
          if (!p) return null;
          return (
            <Marker
              key={slug}
              position={[p.lat, p.lng]}
              icon={stopIcon(i + 1, highlight === slug)}
              zIndexOffset={highlight === slug ? 1000 : 500}
              eventHandlers={onToggle ? { click: () => onToggle(slug) } : undefined}
            >
              <Tooltip
                // Remount when switching between permanent and hover-only
                key={String(alwaysLabel || highlight === slug)}
                direction="right"
                permanent={alwaysLabel || highlight === slug}
                className="rm-label"
              >
                {p.name}
              </Tooltip>
            </Marker>
          );
        })}

        {showAirport && (
          <Marker position={[AIRPORT.lat, AIRPORT.lng]} icon={airportIcon} zIndexOffset={400}>
            <Tooltip direction="left">{AIRPORT.name} — start &amp; finish</Tooltip>
          </Marker>
        )}
      </MapContainer>

      {route.status === 'loading' && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[500] rounded-full bg-white px-3 py-1.5 text-xs font-medium text-gray-700 shadow">
          Calculating road route…
        </div>
      )}
      {route.status === 'error' && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[500] rounded-full bg-white px-3 py-1.5 text-xs font-medium text-gray-700 shadow">
          Road route unavailable right now — stops are still shown
        </div>
      )}
    </div>
  );
}
