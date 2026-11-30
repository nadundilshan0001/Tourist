'use client';

import { useState } from 'react';
import Image from '@/components/ui/SiteImage';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CalendarDays, Wallet } from 'lucide-react';
import RouteMap from '@/components/map/RouteMap';
import { formatHours } from '@/components/map/PlacePicker';
import { PLACE_BY_SLUG } from '@/lib/data/destinations';
import { useRoadRoute } from '@/lib/useRoadRoute';
import PlanTripButton from '@/components/ui/PlanTripButton';
import { ITINERARIES } from '@/lib/data/itineraries';
import { TRANSPORT_ICON, TRANSPORT_LABEL, customiseHref } from '@/lib/itinerary-helpers';
import { cn } from '@/lib/utils';

export default function SampleItineraries() {
  const [active, setActive] = useState(0);
  const [hoverPlace, setHoverPlace] = useState<string | null>(null);
  const it = ITINERARIES[active];
  const TIcon = TRANSPORT_ICON[it.transport];

  return (
    <section className="section-padding relative bg-white overflow-hidden">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="eyebrow text-lanka-orange mb-3">
              <span className="h-px w-8 bg-lanka-orange" /> Sample itineraries
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-900 leading-[1.05]">
              Journeys to <span className="italic text-lanka-orange">inspire</span> yours
            </h2>
          </motion.div>
          <Link href="/plans" className="group inline-flex items-center gap-2 font-semibold text-primary-900 border-b-2 border-saffron pb-1">
            See all itineraries <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-8 -mx-1 px-1">
          {ITINERARIES.map((x, i) => (
            <button
              key={x.slug}
              onClick={() => setActive(i)}
              className={cn(
                'relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors',
                i === active ? 'text-white' : 'text-primary-900/70 hover:text-primary-900 bg-primary-50'
              )}
            >
              {i === active && (
                <motion.span
                  layoutId="itin-tab"
                  className="absolute inset-0 rounded-full bg-primary-900"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative">
                {x.title} <span className={i === active ? 'text-saffron' : 'text-primary-900/40'}>· {x.days}d</span>
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={it.slug}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid lg:grid-cols-[1.1fr_0.9fr_1fr] gap-6"
          >
            {/* Cover */}
            <div className="relative rounded-3xl overflow-hidden min-h-[420px] bg-primary-900">
              <Image src={it.image} alt={it.title} fill sizes="(max-width:1024px) 100vw, 35vw" className="object-cover ken-burns" />
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute top-5 left-5 rounded-full bg-saffron text-primary-900 text-xs font-extrabold uppercase tracking-wider px-3 py-1.5">
                {it.bestFor}
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h3 className="font-display text-3xl md:text-4xl font-bold leading-tight">{it.title}</h3>
                <p className="text-white/80 mt-1 mb-5">{it.subtitle}</p>
                <div className="flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md px-3 py-1.5">
                    <CalendarDays size={13} /> {it.days} days
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md px-3 py-1.5">
                    <Wallet size={13} /> from ${it.priceFrom.toLocaleString()} pp
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md px-3 py-1.5">
                    <TIcon size={13} /> {TRANSPORT_LABEL[it.transport]}
                  </span>
                </div>
              </div>
            </div>

            {/* Map */}
            <RouteCard stops={it.route} highlight={hoverPlace} onHover={setHoverPlace} />

            {/* Day timeline */}
            <div className="rounded-3xl border border-gray-100 bg-sand/60 p-6 flex flex-col">
              <p className="text-xs font-bold uppercase tracking-widest text-primary-900/50 mb-4">Day by day</p>
              <ol className="relative flex-1 space-y-1 max-h-[440px] overflow-y-auto pr-2 no-scrollbar">
                <span aria-hidden className="absolute left-[15px] top-2 bottom-2 w-px bg-linear-to-b from-saffron via-lanka-orange to-maroon" />
                {it.itinerary.map((d, i) => (
                  <motion.li
                    key={d.day}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.06 }}
                    onMouseEnter={() => setHoverPlace(d.place)}
                    onMouseLeave={() => setHoverPlace(null)}
                    className="relative flex gap-4 rounded-2xl p-2 hover:bg-white transition-colors cursor-default"
                  >
                    <span className="relative z-10 shrink-0 w-8 h-8 rounded-full bg-white border-2 border-saffron text-primary-900 text-xs font-extrabold flex items-center justify-center">
                      {d.day}
                    </span>
                    <div>
                      <p className="font-semibold text-primary-900 text-sm">{d.title}</p>
                      <p className="text-xs text-text-muted leading-relaxed">{d.description}</p>
                    </div>
                  </motion.li>
                ))}
              </ol>
              <div className="pt-5 mt-3 border-t border-primary-900/10 flex flex-wrap items-center gap-3">
                <PlanTripButton href={customiseHref(it)} size="sm" label="Customise this trip" />
                <Link href={`/plans/${it.slug}`} className="text-sm font-semibold text-primary-900/70 hover:text-primary-900">
                  Full details →
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/** Itinerary route: map filling the card, total distance, and the stop order. */
function RouteCard({
  stops,
  highlight,
  onHover,
}: {
  stops: string[];
  highlight: string | null;
  onHover: (slug: string | null) => void;
}) {
  const road = useRoadRoute(stops);
  return (
    <div className="flex min-h-[520px] flex-col rounded-3xl border border-gray-200 bg-white p-5">
      <div className="mb-3 flex items-baseline justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-widest text-primary-900/50">Route</p>
        <p className="text-xs text-gray-500">
          {road.status === 'ok'
            ? `${road.data.km.toLocaleString()} km · ~${formatHours(road.data.hours)} driving`
            : road.status === 'loading'
              ? 'Calculating…'
              : `${stops.length} stops`}
        </p>
      </div>

      <RouteMap stops={stops} highlight={highlight} labels="hover" className="min-h-[300px] flex-1" />

      <ol className="mt-4 flex flex-wrap gap-x-3 gap-y-2">
        {stops.map((slug, i) => (
          <li
            key={slug}
            onMouseEnter={() => onHover(slug)}
            onMouseLeave={() => onHover(null)}
            className={`flex cursor-default items-center gap-1.5 rounded-full py-0.5 pr-2 text-xs transition-colors ${
              highlight === slug ? 'bg-orange-50 text-gray-900' : 'text-gray-700'
            }`}
          >
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white ${
                highlight === slug ? 'bg-lanka-orange' : 'bg-[#1A73E8]'
              }`}
            >
              {i + 1}
            </span>
            {PLACE_BY_SLUG[slug]?.name}
          </li>
        ))}
      </ol>
    </div>
  );
}
