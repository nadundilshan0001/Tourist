'use client';

import Link from 'next/link';
import Image from '@/components/ui/SiteImage';
import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, CalendarDays, MapPin } from 'lucide-react';
import { PLACES, POPULAR_PLACES, type PlaceInfo } from '@/lib/data/destinations';
import { cn } from '@/lib/utils';

const MotionLink = motion.create(Link);

// Bento layout spans for the 6 popular destinations (4-col grid on desktop)
const SPANS = [
  'lg:col-span-2 lg:row-span-2', // Sigiriya — hero tile
  'lg:col-span-1 lg:row-span-1',
  'lg:col-span-1 lg:row-span-2',
  'lg:col-span-1 lg:row-span-1',
  'lg:col-span-2 lg:row-span-1',
  'lg:col-span-2 lg:row-span-1',
];

export default function FeaturedDestinations() {
  return (
    <section className="section-padding relative overflow-hidden bg-sand">
      {/* Decorative blobs */}
      <div aria-hidden className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-saffron/20 blur-3xl" />
      <div aria-hidden className="absolute -bottom-40 -left-24 w-[28rem] h-[28rem] rounded-full bg-primary-300/20 blur-3xl" />

      <div className="container-wide relative">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
          >
            <p className="eyebrow text-lanka-orange mb-3">
              <span className="h-px w-8 bg-lanka-orange" /> Popular destinations
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-900 leading-[1.05]">
              Destinations worth <br className="hidden sm:block" />
              <span className="italic text-lanka-orange">the journey</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-sm text-text-muted"
          >
            Eight UNESCO World Heritage sites, 1,600 km of coastline and a new landscape every
            couple of hours. Hover a card to peek inside.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[260px] gap-4 md:gap-5">
          {POPULAR_PLACES.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 50, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={cn(SPANS[i])}
            >
              <DestinationTile place={p} index={i} large={i === 0} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Marquee of every destination */}
      <div className="relative mt-16 overflow-hidden border-y border-primary-900/10 py-5 bg-white/60">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[...PLACES, ...PLACES].map((p, i) => (
            <Link
              key={`${p.slug}-${i}`}
              href={`/destinations/${p.slug}`}
              className="flex items-center gap-4 px-6 font-display text-2xl md:text-3xl text-primary-900/80 hover:text-lanka-orange transition-colors whitespace-nowrap"
            >
              {p.name}
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-saffron" />
            </Link>
          ))}
        </div>
      </div>

      <div className="container-wide mt-10 text-center">
        <Link
          href="/destinations"
          className="group inline-flex items-center gap-2 font-semibold text-primary-900 border-b-2 border-saffron pb-1 hover:gap-3 transition-all"
        >
          View all {PLACES.length} destinations
          <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}

function DestinationTile({ place, index, large }: { place: PlaceInfo; index: number; large?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [6, -6]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(px, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 });
  const glowX = useTransform(px, (v) => `${v * 100}%`);
  const glowY = useTransform(py, (v) => `${v * 100}%`);
  const spotlight = useTransform(
    [glowX, glowY],
    ([x, y]) => `radial-gradient(400px circle at ${x} ${y}, rgba(255,190,41,0.25), transparent 45%)`
  );

  const onMove = (e: React.PointerEvent) => {
    if (!ref.current || e.pointerType !== 'mouse') return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };

  return (
    <MotionLink
      ref={ref}
      href={`/destinations/${place.slug}`}
      onPointerMove={onMove}
      onPointerLeave={() => {
        px.set(0.5);
        py.set(0.5);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className="group relative block h-full rounded-3xl overflow-hidden shadow-lg shadow-primary-900/10 bg-primary-900"
    >
      {place.image && (
        <Image
          src={place.image}
          alt={`${place.name}, Sri Lanka`}
          fill
          sizes={large ? '(max-width: 1024px) 100vw, 50vw' : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'}
          className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
        />
      )}
      <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-transparent transition-opacity duration-500 group-hover:from-black/90 group-hover:via-black/40" />

      {/* Cursor spotlight */}
      <motion.div
        aria-hidden
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: spotlight }}
      />

      {/* Index */}
      <span className="absolute top-5 left-5 font-display text-sm text-white/70 tracking-widest">
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white transition-all duration-500 group-hover:bg-saffron group-hover:text-primary-900 group-hover:rotate-45">
        <ArrowUpRight size={18} />
      </span>

      <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
        <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-saffron mb-2">
          <MapPin size={12} /> {place.region}
        </p>
        <h3 className={cn('font-display font-bold text-white leading-tight', large ? 'text-4xl md:text-5xl' : 'text-2xl md:text-3xl')}>
          {place.name}
        </h3>
        <p className="text-white/80 text-sm mt-1">{place.tagline}</p>

        {/* Reveal on hover */}
        <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-out">
          <div className="overflow-hidden">
            <p className={cn('text-white/75 text-sm mt-3 leading-relaxed', !large && 'line-clamp-3')}>
              {place.description}
            </p>
            <p className="inline-flex items-center gap-1.5 mt-3 text-xs font-semibold text-white bg-white/15 backdrop-blur-md rounded-full px-3 py-1.5">
              <CalendarDays size={12} /> Best: {place.bestTime}
            </p>
          </div>
        </div>
      </div>
    </MotionLink>
  );
}
