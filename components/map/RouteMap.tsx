'use client';

import dynamic from 'next/dynamic';

export interface RouteMapProps {
  /** Ordered destination slugs to drive between */
  stops: string[];
  /** Start and finish at the airport (default true) */
  loop?: boolean;
  /** Slugs to treat as selected (defaults to stops) */
  selected?: string[];
  /** Makes markers clickable to add/remove places */
  onToggle?: (slug: string) => void;
  /** Also show every unselected destination as a small marker */
  showAllPlaces?: boolean;
  /** Emphasise one stop */
  highlight?: string | null;
  /** Must give the map a height, e.g. "h-[480px]" or "flex-1" inside a sized flex column */
  className?: string;
  /**
   * Place-name labels: "always" keeps them on screen, "hover" shows them on
   * hover/highlight only (best for small maps). Default: always for ≤ 6 stops.
   */
  labels?: 'always' | 'hover';
  /** Small-map mode: no zoom buttons, compact one-line credit */
  compact?: boolean;
}

// Leaflet touches `window`, so it only loads in the browser.
const LeafletMap = dynamic(() => import('@/components/map/LeafletMap'), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse rounded-2xl bg-gray-100" />,
});

export default function RouteMap(props: RouteMapProps) {
  return (
    // Absolutely-filled inner box so the map always matches the wrapper's size
    <div className={`relative ${props.className ?? 'h-96'}`}>
      <div className="absolute inset-0">
        <LeafletMap {...props} className="h-full" />
      </div>
    </div>
  );
}
