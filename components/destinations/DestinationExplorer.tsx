'use client';

import { useState } from 'react';
import Image from '@/components/ui/SiteImage';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CalendarDays, Check, Plus } from 'lucide-react';
import RouteMap from '@/components/map/RouteMap';
import { RouteStops } from '@/components/map/PlacePicker';
import PlanTripButton from '@/components/ui/PlanTripButton';
import { CATEGORY_COLOR, CATEGORY_LABEL, PLACES, type DestinationCategory } from '@/lib/data/destinations';
import { optimiseRoute } from '@/lib/route';
import { cn } from '@/lib/utils';

export default function DestinationExplorer() {
  const [filter, setFilter] = useState<DestinationCategory | 'all'>('all');
  const [picked, setPicked] = useState<string[]>([]);
  const [hover, setHover] = useState<string | null>(null);
  const list = filter === 'all' ? PLACES : PLACES.filter((p) => p.category === filter);
  const route = optimiseRoute(picked);
  const toggle = (s: string) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  return (
    <div className="grid lg:grid-cols-[1fr_400px] gap-10 items-start">
      <div>
        <div className="flex flex-wrap gap-2 mb-8">
          {(['all', 'culture', 'nature', 'beach', 'wildlife', 'city'] as const).map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={cn(
                'relative px-4 py-2 rounded-full text-sm font-semibold transition-colors',
                filter === c ? 'text-white' : 'text-primary-900/70 bg-white hover:text-primary-900'
              )}
            >
              {filter === c && <motion.span layoutId="dest-filter" className="absolute inset-0 rounded-full bg-primary-900" />}
              <span className="relative">{c === 'all' ? 'All places' : CATEGORY_LABEL[c]}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {list.map((p) => {
              const on = picked.includes(p.slug);
              return (
                <motion.article
                  layout
                  key={p.slug}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35 }}
                  onMouseEnter={() => setHover(p.slug)}
                  onMouseLeave={() => setHover(null)}
                  className="group relative rounded-3xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-shadow"
                >
                  <Link href={`/destinations/${p.slug}`} className="block">
                    <div className="relative h-44 overflow-hidden">
                      {p.image ? (
                        <Image
                          src={p.image}
                          alt={p.name}
                          fill
                          sizes="(max-width: 640px) 100vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      ) : (
                        <div
                          className="absolute inset-0 flex items-end p-4"
                          style={{
                            background: `linear-gradient(135deg, ${CATEGORY_COLOR[p.category]}, #0F1E2E)`,
                          }}
                        >
                          <span className="font-display text-7xl font-bold text-white/15 leading-none">{p.name[0]}</span>
                        </div>
                      )}
                      <span
                        className="absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white"
                        style={{ background: CATEGORY_COLOR[p.category] }}
                      >
                        {CATEGORY_LABEL[p.category]}
                      </span>
                    </div>
                    <div className="p-5">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-text-muted">{p.region}</p>
                      <h3 className="font-display text-2xl font-bold text-primary-900 flex items-center gap-1">
                        {p.name}
                        <ArrowUpRight size={18} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </h3>
                      <p className="text-sm text-text-muted mt-1 line-clamp-2">{p.description}</p>
                      <p className="flex items-center gap-1.5 text-xs font-semibold text-primary-900/70 mt-3">
                        <CalendarDays size={12} /> {p.bestTime}
                      </p>
                    </div>
                  </Link>
                  <button
                    onClick={() => toggle(p.slug)}
                    aria-pressed={on}
                    className={cn(
                      'absolute top-3 right-3 rounded-full px-3 py-1.5 text-xs font-bold backdrop-blur-md transition-all',
                      on ? 'bg-saffron text-primary-900' : 'bg-white/80 text-primary-900 hover:bg-white'
                    )}
                  >
                    <span className="inline-flex items-center gap-1">
                      {on ? <Check size={13} strokeWidth={2.5} /> : <Plus size={13} strokeWidth={2.5} />}
                      {on ? 'In my trip' : 'Add to trip'}
                    </span>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <aside className="lg:sticky lg:top-24 rounded-[2rem] bg-white p-5 shadow-sm">
        <p className="mb-1 font-semibold text-gray-900">Your route</p>
        <p className="text-sm text-gray-500 mb-4">
          {picked.length ? `${picked.length} place${picked.length > 1 ? 's' : ''} — drawn in the smartest order.` : 'Add places to see your route appear.'}
        </p>
        <RouteMap stops={route} selected={picked} onToggle={toggle} highlight={hover} showAllPlaces className="h-[460px]" />
        {picked.length > 0 && (
          <div className="mt-4">
            <RouteStops stops={route} onRemove={toggle} />
          </div>
        )}
        <div className="mt-5">
          <PlanTripButton
            href={picked.length ? `/plan-my-trip?places=${route.join(',')}` : '/plan-my-trip'}
            size="md"
            label={picked.length ? 'Plan this route' : 'Plan My Trip'}
          />
        </div>
      </aside>
    </div>
  );
}
