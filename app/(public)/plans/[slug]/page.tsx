import type { Metadata } from 'next';
import Image from '@/components/ui/SiteImage';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CalendarDays, Check, Wallet } from 'lucide-react';
import RouteMap from '@/components/map/RouteMap';
import { RouteStops } from '@/components/map/PlacePicker';
import PlanTripButton from '@/components/ui/PlanTripButton';
import { FadeIn } from '@/components/ui/MotionWrapper';
import { ITINERARIES, ITINERARY_BY_SLUG } from '@/lib/data/itineraries';
import { PLACE_BY_SLUG } from '@/lib/data/destinations';
import { TRANSPORT_ICON, TRANSPORT_LABEL, customiseHref } from '@/lib/itinerary-helpers';

export const dynamicParams = false;

export function generateStaticParams() {
  return ITINERARIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<'/plans/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const it = ITINERARY_BY_SLUG[slug];
  if (!it) return { title: 'Itinerary' };
  return { title: `${it.title} — ${it.days} days`, description: it.subtitle };
}

export default async function PlanDetailPage({ params }: PageProps<'/plans/[slug]'>) {
  const { slug } = await params;
  const it = ITINERARY_BY_SLUG[slug];
  if (!it) notFound();
  const TIcon = TRANSPORT_ICON[it.transport];

  return (
    <div className="bg-sand">
      {/* Hero */}
      <section className="relative -mt-16 h-[70vh] min-h-[480px] flex items-end overflow-hidden bg-primary-950">
        <Image src={it.image} alt={it.title} fill priority sizes="100vw" className="object-cover ken-burns" />
        <div className="absolute inset-0 bg-linear-to-t from-primary-950 via-primary-950/40 to-primary-950/30" />
        <div className="container-wide relative pb-14 text-white">
          <Link href="/plans" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white mb-6">
            <ArrowLeft size={16} /> All itineraries
          </Link>
          <p className="eyebrow text-saffron mb-3">{it.bestFor}</p>
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.02] mb-3">{it.title}</h1>
          <p className="text-xl text-white/80 mb-6">{it.subtitle}</p>
          <div className="flex flex-wrap gap-2 text-sm font-semibold">
            <span className="flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md px-4 py-2">
              <CalendarDays size={15} /> {it.days} days
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md px-4 py-2">
              <Wallet size={15} /> from ${it.priceFrom.toLocaleString()} per person
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md px-4 py-2">
              <TIcon size={15} /> {TRANSPORT_LABEL[it.transport]}
            </span>
          </div>
        </div>
      </section>

      <section className="container-wide py-16 md:py-24 grid lg:grid-cols-[1fr_380px] gap-12 items-start">
        {/* Timeline */}
        <div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-900 mb-10">Day by day</h2>
          <ol className="relative">
            <span aria-hidden className="absolute left-[23px] top-3 bottom-3 w-0.5 bg-linear-to-b from-saffron via-lanka-orange to-maroon" />
            {it.itinerary.map((d) => (
              <li key={d.day} className="relative pb-10">
                <FadeIn yOffset={20} className="flex gap-6">
                  <span className="relative z-10 shrink-0 w-12 h-12 rounded-full bg-white border-[3px] border-saffron flex flex-col items-center justify-center shadow-md">
                    <span className="text-[9px] font-bold uppercase text-primary-900/50 leading-none">Day</span>
                    <span className="font-display font-bold text-primary-900 leading-none">{d.day}</span>
                  </span>
                  <div className="pt-1">
                    <p className="text-xs font-bold uppercase tracking-widest text-lanka-orange mb-1">
                      {PLACE_BY_SLUG[d.place]?.name}
                    </p>
                    <h3 className="text-xl font-bold text-primary-900 mb-1">{d.title}</h3>
                    <p className="text-text-muted leading-relaxed">{d.description}</p>
                  </div>
                </FadeIn>
              </li>
            ))}
          </ol>
        </div>

        {/* Sidebar */}
        <aside className="lg:sticky lg:top-24 space-y-6">
          <div className="rounded-[2rem] bg-white p-5 shadow-sm">
            <p className="mb-3 font-semibold text-gray-900">The route</p>
            <RouteMap stops={it.route} className="h-[440px]" />
            <div className="mt-4">
              <RouteStops stops={it.route} />
            </div>
          </div>
          <div className="rounded-[2rem] bg-white p-6 shadow-sm">
            <p className="eyebrow text-primary-900/60 mb-4">What’s included</p>
            <ul className="space-y-3">
              {it.inclusions.map((inc) => (
                <li key={inc} className="flex gap-3 text-sm text-primary-900">
                  <span className="shrink-0 w-5 h-5 rounded-full bg-lanka-green text-white flex items-center justify-center">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {inc}
                </li>
              ))}
            </ul>
            <p className="text-xs text-text-muted mt-5">
              Indicative price per person based on two sharing. Your quote is tailored to your dates, group and
              comfort level.
            </p>
            <div className="mt-6">
              <PlanTripButton href={customiseHref(it)} size="md" label="Customise this trip" />
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
