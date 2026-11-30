import type { Metadata } from 'next';
import Image from '@/components/ui/SiteImage';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CalendarDays, MapPin, Sparkles } from 'lucide-react';
import RouteMap from '@/components/map/RouteMap';
import PlanTripButton from '@/components/ui/PlanTripButton';
import { CATEGORY_COLOR, CATEGORY_LABEL, PLACES, PLACE_BY_SLUG } from '@/lib/data/destinations';
import { ITINERARIES } from '@/lib/data/itineraries';
import { haversineKm } from '@/lib/route';

export const dynamicParams = false;

export function generateStaticParams() {
  return PLACES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<'/destinations/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const p = PLACE_BY_SLUG[slug];
  if (!p) return { title: 'Destination' };
  return { title: `${p.name} — ${p.tagline}`, description: p.description };
}

export default async function DestinationDetailPage({ params }: PageProps<'/destinations/[slug]'>) {
  const { slug } = await params;
  const p = PLACE_BY_SLUG[slug];
  if (!p) notFound();

  const nearby = PLACES.filter((x) => x.slug !== p.slug)
    .map((x) => ({ x, d: haversineKm(p, x) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, 3);
  const inItineraries = ITINERARIES.filter((i) => i.route.includes(p.slug));

  return (
    <div className="bg-sand">
      <section className="relative -mt-16 h-[75vh] min-h-[520px] flex items-end overflow-hidden bg-primary-950">
        {p.image ? (
          <Image src={p.image} alt={`${p.name}, Sri Lanka`} fill priority sizes="100vw" className="object-cover ken-burns" />
        ) : (
          <div className="absolute inset-0" style={{ background: `radial-gradient(120% 90% at 70% 20%, ${CATEGORY_COLOR[p.category]}, #081523 70%)` }} />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-primary-950 via-primary-950/30 to-primary-950/30" />
        <div className="container-wide relative pb-14 text-white">
          <Link href="/destinations" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white mb-6">
            <ArrowLeft size={16} /> All destinations
          </Link>
          <p className="eyebrow text-saffron mb-3">
            <MapPin size={13} /> {p.region} · {CATEGORY_LABEL[p.category]}
          </p>
          <h1 className="font-display text-6xl md:text-8xl font-bold leading-[0.95] mb-4">{p.name}</h1>
          <p className="text-xl md:text-2xl font-display italic text-white/85">{p.tagline}</p>
        </div>
      </section>

      <section className="container-wide py-16 md:py-24 grid lg:grid-cols-[1fr_380px] gap-12 items-start">
        <div>
          <p className="text-xl md:text-2xl leading-relaxed text-primary-900 mb-10 font-display">{p.description}</p>

          <h2 className="eyebrow text-primary-900/60 mb-4">Highlights</h2>
          <div className="grid sm:grid-cols-3 gap-4 mb-12">
            {p.highlights.map((h, i) => (
              <div key={h} className="rounded-3xl bg-white p-5 shadow-sm border border-primary-900/5">
                <span className="font-display text-3xl font-bold text-saffron">{String(i + 1).padStart(2, '0')}</span>
                <p className="font-semibold text-primary-900 mt-2">{h}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-primary-50 px-5 py-4 mb-12 w-fit">
            <CalendarDays size={18} className="text-lanka-orange" />
            <span className="text-primary-900">
              <strong>Best time to visit:</strong> {p.bestTime}
            </span>
          </div>

          {inItineraries.length > 0 && (
            <>
              <h2 className="eyebrow text-primary-900/60 mb-4">Featured in</h2>
              <div className="flex flex-wrap gap-3 mb-12">
                {inItineraries.map((i) => (
                  <Link
                    key={i.slug}
                    href={`/plans/${i.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary-900 shadow-sm hover:shadow-md transition"
                  >
                    <Sparkles size={14} className="text-lanka-orange" /> {i.title} · {i.days} days
                  </Link>
                ))}
              </div>
            </>
          )}

          <h2 className="eyebrow text-primary-900/60 mb-4">Nearby</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {nearby.map(({ x, d }) => (
              <Link key={x.slug} href={`/destinations/${x.slug}`} className="group rounded-3xl bg-white p-5 shadow-sm hover:shadow-lg transition">
                <p className="text-xs text-text-muted">≈ {Math.round(d * 1.35)} km by road</p>
                <p className="font-display text-xl font-bold text-primary-900 group-hover:text-lanka-orange transition-colors">{x.name}</p>
                <p className="text-sm text-text-muted">{x.tagline}</p>
              </Link>
            ))}
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 rounded-[2rem] bg-white p-5 shadow-sm">
          <p className="mb-3 font-semibold text-gray-900">On the map</p>
          <RouteMap stops={[p.slug]} loop={false} className="h-80" />
          <div className="mt-6">
            <PlanTripButton href={`/plan-my-trip?places=${p.slug}`} size="md" label={`Add ${p.name} to my trip`} />
          </div>
        </aside>
      </section>
    </div>
  );
}
