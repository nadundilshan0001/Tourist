'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import RouteMap from '@/components/map/RouteMap';
import { PlacePicker, RouteStops } from '@/components/map/PlacePicker';
import { optimiseRoute } from '@/lib/route';

const STARTER = ['sigiriya', 'kandy', 'ella', 'south-coast'];

export default function RouteMapSection() {
  const [selected, setSelected] = useState<string[]>(STARTER);
  const [hover, setHover] = useState<string | null>(null);
  const route = useMemo(() => optimiseRoute(selected), [selected]);

  const toggle = (slug: string) =>
    setSelected((s) => (s.includes(slug) ? s.filter((x) => x !== slug) : [...s, slug]));

  return (
    <section id="route-map" className="section-padding bg-white scroll-mt-16">
      <div className="container-wide">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-700 mb-2">Route planner</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Build your route</h2>
          <p className="text-gray-600">
            Select the places you want to visit. We arrange them in the most practical order, starting and
            ending at the airport, and show the driving route by road.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_420px] items-start">
          <div className="grid gap-6 md:grid-cols-2 items-start">
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
              <h3 className="mb-3 text-sm font-semibold text-gray-900">1. Choose places</h3>
              <PlacePicker selected={selected} onToggle={toggle} onClear={() => setSelected([])} />
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-gray-200 p-4">
                <h3 className="mb-3 text-sm font-semibold text-gray-900">2. Your route</h3>
                <RouteStops stops={route} onRemove={toggle} highlight={hover} onHover={setHover} />
              </div>
              <Link
                href={route.length ? `/plan-my-trip?places=${route.join(',')}` : '/plan-my-trip'}
                className="btn-primary w-full gap-2"
              >
                {route.length ? 'Get a quote for this route' : 'Plan my trip'} <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <RouteMap
            stops={route}
            selected={selected}
            onToggle={toggle}
            showAllPlaces
            highlight={hover}
            className="mx-auto h-[560px] w-full max-w-[420px] lg:sticky lg:top-24"
          />
        </div>
      </div>
    </section>
  );
}
