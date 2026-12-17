'use client';

import { useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Image from '@/components/ui/SiteImage';
import { CalendarDays, Plane, Search, X } from 'lucide-react';
import { AIRPORT, CATEGORY_LABEL, PLACES, PLACE_BY_SLUG, type DestinationCategory } from '@/lib/data/destinations';
import { useRoadRoute } from '@/lib/useRoadRoute';

/** Searchable checklist of destinations. */
export function PlacePicker({
  selected,
  onToggle,
  onClear,
  className,
}: {
  selected: string[];
  onToggle: (slug: string) => void;
  onClear?: () => void;
  className?: string;
}) {
  const [query, setQuery] = useState('');
  // Hover preview: which place, and where to draw the card (viewport coords)
  const [preview, setPreview] = useState<{ slug: string; top: number; left: number } | null>(null);

  const showPreview = (slug: string, el: HTMLElement) => {
    // Only for mouse users on screens wide enough to fit the card beside the list
    if (window.innerWidth < 768) return;
    const r = el.getBoundingClientRect();
    const cardW = 288;
    const cardH = 260;
    const fitsRight = r.right + 16 + cardW < window.innerWidth;
    const left = fitsRight ? r.right + 16 : Math.max(8, r.left - cardW - 16);
    const top = Math.min(Math.max(8, r.top + r.height / 2 - cardH / 2), window.innerHeight - cardH - 8);
    setPreview({ slug, top, left });
  };
  const previewPlace = preview ? PLACE_BY_SLUG[preview.slug] : null;
  const [type, setType] = useState<DestinationCategory | 'all'>('all');
  const q = query.trim().toLowerCase();
  const list = PLACES.filter(
    (p) =>
      (type === 'all' || p.category === type) &&
      (!q || p.name.toLowerCase().includes(q) || p.region.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q))
  );

  return (
    <div className={className}>
      <div className="flex gap-2 mb-3">
        <label className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search places"
            className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-9 pr-3 text-sm focus:border-primary-600 focus:outline-none focus:ring-1 focus:ring-primary-600"
            aria-label="Search places"
          />
        </label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as DestinationCategory | 'all')}
          className="rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-700 focus:border-primary-600 focus:outline-none"
          aria-label="Filter by type"
        >
          <option value="all">All types</option>
          {(Object.keys(CATEGORY_LABEL) as DestinationCategory[]).map((c) => (
            <option key={c} value={c}>
              {CATEGORY_LABEL[c]}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
        <span>{selected.length} selected</span>
        {onClear && selected.length > 0 && (
          <button type="button" onClick={onClear} className="font-medium text-primary-700 hover:underline">
            Clear all
          </button>
        )}
      </div>

      <ul
        onScroll={() => setPreview(null)}
        onMouseLeave={() => setPreview(null)}
        className="max-h-80 overflow-y-auto rounded-lg border border-gray-200 bg-white divide-y divide-gray-100">
        {list.map((p) => {
          const on = selected.includes(p.slug);
          return (
            <li
              key={p.slug}
              onPointerEnter={(e) => e.pointerType === 'mouse' && showPreview(p.slug, e.currentTarget)}
              onPointerLeave={() => setPreview(null)}
            >
              <label className="flex cursor-pointer items-center gap-3 px-3 py-2.5 hover:bg-gray-50">
                <input
                  type="checkbox"
                  checked={on}
                  onChange={() => onToggle(p.slug)}
                  className="h-4 w-4 shrink-0 accent-primary-700"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-gray-900">{p.name}</span>
                  <span className="block truncate text-xs text-gray-500">
                    {p.region} · {p.tagline}
                  </span>
                </span>
                <span className="shrink-0 text-xs text-gray-400">{CATEGORY_LABEL[p.category]}</span>
              </label>
            </li>
          );
        })}
        {list.length === 0 && <li className="px-3 py-6 text-center text-sm text-gray-500">No places match “{query}”.</li>}
      </ul>

      {/* Hover photo preview (portalled so transformed/filtered parents can't offset it) */}
      {preview && createPortal(
      <AnimatePresence>
        {preview && previewPlace?.image && (
          <motion.div
            key={preview.slug}
            initial={{ opacity: 0, scale: 0.96, x: -6 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="pointer-events-none fixed z-[1000] w-72 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl"
            style={{ top: preview.top, left: preview.left }}
            aria-hidden
          >
            <div className="relative h-40 w-full bg-gray-100">
              <Image src={previewPlace.image} alt="" fill sizes="288px" className="object-cover" />
            </div>
            <div className="p-3">
              <p className="text-sm font-semibold text-gray-900">{previewPlace.name}</p>
              <p className="line-clamp-2 text-xs leading-relaxed text-gray-500">{previewPlace.description}</p>
              <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-gray-600">
                <CalendarDays size={12} /> Best time: {previewPlace.bestTime}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
      )}
    </div>
  );
}

/** Ordered stop list with real road distance for each leg. */
export function RouteStops({
  stops,
  loop = true,
  onRemove,
  highlight,
  onHover,
}: {
  stops: string[];
  loop?: boolean;
  onRemove?: (slug: string) => void;
  highlight?: string | null;
  onHover?: (slug: string | null) => void;
}) {
  const route = useRoadRoute(stops, loop);
  const legs = route.status === 'ok' ? route.data.legs : [];
  const leg = (i: number) => {
    const l = legs[i];
    if (l) return `${l.km} km · ~${formatHours(l.hours)}`;
    return route.status === 'loading' ? '…' : '';
  };

  if (!stops.length) {
    return <p className="text-sm text-gray-500">No places selected yet. Tick places in the list or click them on the map.</p>;
  }

  return (
    <div>
      <ol className="text-sm">
        {loop && (
          <li className="flex items-center gap-3 py-1.5 text-gray-600">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-900 text-white">
              <Plane size={12} />
            </span>
            Start: {AIRPORT.short}
          </li>
        )}
        {stops.map((slug, i) => (
          <li
            key={slug}
            onMouseEnter={() => onHover?.(slug)}
            onMouseLeave={() => onHover?.(null)}
            className={`flex items-center gap-3 rounded-md py-1.5 ${highlight === slug ? 'bg-orange-50' : ''}`}
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1A73E8] text-xs font-bold text-white">
              {i + 1}
            </span>
            <span className="flex-1 font-medium text-gray-900">{PLACE_BY_SLUG[slug]?.name}</span>
            <span className="text-xs text-gray-500 tabular-nums">{leg(loop ? i : i - 1)}</span>
            {onRemove && (
              <button
                type="button"
                onClick={() => onRemove(slug)}
                className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                aria-label={`Remove ${PLACE_BY_SLUG[slug]?.name}`}
              >
                <X size={14} />
              </button>
            )}
          </li>
        ))}
        {loop && (
          <li className="flex items-center gap-3 py-1.5 text-gray-600">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-900 text-white">
              <Plane size={12} />
            </span>
            <span className="flex-1">Back to {AIRPORT.short}</span>
            <span className="text-xs text-gray-500 tabular-nums">{leg(stops.length)}</span>
            {onRemove && <span className="w-6" />}
          </li>
        )}
      </ol>

      <div className="mt-3 flex items-center justify-between border-t border-gray-200 pt-3 text-sm">
        <span className="text-gray-600">Total driving</span>
        <span className="font-semibold text-gray-900">
          {route.status === 'ok'
            ? `${route.data.km.toLocaleString()} km · ~${formatHours(route.data.hours)}`
            : route.status === 'loading'
              ? 'Calculating…'
              : route.status === 'error'
                ? 'Unavailable'
                : '—'}
        </span>
      </div>
      <p className="mt-1 text-xs text-gray-400">Road distances; driving times are estimates and vary with traffic.</p>
    </div>
  );
}

export function formatHours(h: number) {
  const hrs = Math.floor(h);
  const mins = Math.round((h - hrs) * 60);
  return hrs ? `${hrs} h${mins ? ` ${mins} min` : ''}` : `${mins} min`;
}
