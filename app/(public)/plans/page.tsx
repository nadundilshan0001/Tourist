import type { Metadata } from 'next';
import Image from '@/components/ui/SiteImage';
import Link from 'next/link';
import { ArrowUpRight, CalendarDays, Check, Wallet } from 'lucide-react';
import PlanTripButton from '@/components/ui/PlanTripButton';
import { FadeIn } from '@/components/ui/MotionWrapper';
import { ITINERARIES } from '@/lib/data/itineraries';
import { PLACE_BY_SLUG } from '@/lib/data/destinations';
import { TRANSPORT_ICON, TRANSPORT_LABEL } from '@/lib/itinerary-helpers';

export const metadata: Metadata = {
  title: 'Sample Itineraries',
  description: 'Sample Sri Lanka itineraries for backpackers, couples, families and explorers — every one fully customisable.',
};

export default function PlansPage() {
  return (
    <div className="bg-sand">
      <section className="container-wide pt-12 md:pt-16 pb-12">
        <p className="eyebrow text-lanka-orange mb-3">
          <span className="h-px w-8 bg-lanka-orange" /> Sample itineraries
        </p>
        <h1 className="font-display text-4xl md:text-6xl font-bold text-primary-900 leading-[1.05] mb-4 max-w-3xl">
          Holidays for <span className="italic text-lanka-orange">every</span> traveller
        </h1>
        <p className="text-text-muted text-lg max-w-2xl">
          Use these as inspiration — every itinerary can be stretched, shortened or completely re-imagined around your
          dates and budget.
        </p>
      </section>

      <section className="container-wide pb-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ITINERARIES.map((it, i) => {
            const TIcon = TRANSPORT_ICON[it.transport];
            return (
              <FadeIn key={it.slug} delay={(i % 3) * 0.08} className="h-full">
                <Link
                  href={`/plans/${it.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-primary-900">
                    <Image
                      src={it.image}
                      alt={it.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
                    <span className="absolute top-4 right-4 rounded-full bg-saffron px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-primary-900">
                      {it.bestFor}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <h2 className="font-display text-2xl font-bold leading-tight">{it.title}</h2>
                      <p className="mt-0.5 text-sm text-white/80">{it.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-4 flex flex-wrap gap-2 text-xs font-semibold text-primary-900">
                      <span className="flex items-center gap-1.5 rounded-full bg-primary-50 px-2.5 py-1">
                        <CalendarDays size={13} /> {it.days} days
                      </span>
                      <span className="flex items-center gap-1.5 rounded-full bg-primary-50 px-2.5 py-1">
                        <Wallet size={13} /> from ${it.priceFrom.toLocaleString()} pp
                      </span>
                      <span className="flex items-center gap-1.5 rounded-full bg-primary-50 px-2.5 py-1">
                        <TIcon size={13} /> {TRANSPORT_LABEL[it.transport]}
                      </span>
                    </div>
                    <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-text-muted">
                      {it.route.map((s) => PLACE_BY_SLUG[s]?.name).join(' → ')}
                    </p>
                    <ul className="mb-5 space-y-1.5 text-sm text-primary-900">
                      {it.inclusions.slice(0, 3).map((inc) => (
                        <li key={inc} className="flex gap-2">
                          <Check size={16} className="mt-0.5 shrink-0 text-lanka-green" /> {inc}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-auto inline-flex items-center gap-1.5 self-start border-b-2 border-saffron pb-0.5 text-sm font-semibold text-primary-900">
                      View day by day
                      <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </FadeIn>
            );
          })}

          {/* Final grid cell: design your own */}
          <FadeIn delay={0.16} className="h-full">
            <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-primary-900/15 bg-white/60 p-8 text-center">
              <p className="eyebrow mb-3 text-lanka-orange">Tailor-made</p>
              <p className="font-display mb-3 text-2xl font-bold text-primary-900">Don’t see your perfect trip?</p>
              <p className="mb-6 max-w-xs text-sm text-text-muted">
                Tell us your dates, budget and must-see places. We’ll design a route just for you.
              </p>
              <PlanTripButton href="/plan-my-trip" size="md" label="Design my own" />
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
