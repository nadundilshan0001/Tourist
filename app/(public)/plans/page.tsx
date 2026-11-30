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

      <section className="container-wide pb-24 grid gap-8">
        {ITINERARIES.map((it, i) => {
          const TIcon = TRANSPORT_ICON[it.transport];
          return (
            <FadeIn key={it.slug} delay={0.05}>
              <article className="group grid md:grid-cols-[1.2fr_1fr] rounded-[2rem] overflow-hidden bg-white shadow-[0_20px_60px_-30px_rgba(15,30,46,0.35)]">
                <Link href={`/plans/${it.slug}`} className="relative min-h-[280px] overflow-hidden">
                  <Image
                    src={it.image}
                    alt={it.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="object-cover transition-transform duration-[1.4s] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent" />
                  <span className="absolute top-5 left-5 font-display text-white/80 text-sm">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="absolute top-5 right-5 rounded-full bg-saffron px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-primary-900">
                    {it.bestFor}
                  </span>
                  <div className="absolute bottom-0 p-6 text-white">
                    <h2 className="font-display text-3xl md:text-4xl font-bold">{it.title}</h2>
                    <p className="text-white/80">{it.subtitle}</p>
                  </div>
                </Link>

                <div className="p-6 md:p-8 flex flex-col">
                  <div className="flex flex-wrap gap-2 text-xs font-semibold text-primary-900 mb-5">
                    <span className="flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1.5">
                      <CalendarDays size={13} /> {it.days} days
                    </span>
                    <span className="flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1.5">
                      <Wallet size={13} /> from ${it.priceFrom.toLocaleString()} pp
                    </span>
                    <span className="flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1.5">
                      <TIcon size={13} /> {TRANSPORT_LABEL[it.transport]}
                    </span>
                  </div>
                  <p className="text-sm text-text-muted leading-relaxed mb-6">
                    {it.route.map((s) => PLACE_BY_SLUG[s]?.name).join(' → ')}
                  </p>
                  <ul className="text-sm text-primary-900 space-y-1.5 mb-8">
                    {it.inclusions.slice(0, 3).map((inc) => (
                      <li key={inc} className="flex gap-2">
                        <Check size={16} className="mt-0.5 shrink-0 text-lanka-green" /> {inc}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center gap-4">
                    <Link
                      href={`/plans/${it.slug}`}
                      className="inline-flex items-center gap-1.5 font-semibold text-primary-900 border-b-2 border-saffron pb-0.5"
                    >
                      View day by day <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            </FadeIn>
          );
        })}

        <div className="text-center pt-8">
          <p className="font-display text-2xl md:text-3xl text-primary-900 mb-6">Don’t see your perfect trip?</p>
          <PlanTripButton href="/plan-my-trip" size="lg" label="Design my own" sublabel="Free custom itinerary" />
        </div>
      </section>
    </div>
  );
}
