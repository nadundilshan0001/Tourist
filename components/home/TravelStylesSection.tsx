'use client';

import Link from 'next/link';
import Image from '@/components/ui/SiteImage';
import { motion } from 'framer-motion';
import { ArrowRight, BedDouble, Binoculars, ClipboardList, PlaneLanding } from 'lucide-react';
import { IMG } from '@/lib/data/photos';

// Each style links to the closest matching sample itinerary or a prefilled trip form
const styles = [
  {
    label: 'Backpackers',
    sub: 'Affordable routes by train and bus',
    image: IMG['backpackers'],
    href: '/plans/backpacker-loop-10-days',
  },
  {
    label: 'Couples',
    sub: 'Romantic stays and quiet beaches',
    image: IMG['couples'],
    href: '/plans/honeymoon-hills-to-beaches-9-days',
  },
  {
    label: 'Families',
    sub: 'Easy pacing and fun for all ages',
    image: IMG['families'],
    href: '/plans/grand-island-explorer-14-days',
  },
  {
    label: 'Groups',
    sub: 'Shared adventures for friends',
    image: IMG['groups'],
    href: '/plan-my-trip?adults=6',
  },
];

const inclusions = [
  { icon: PlaneLanding, text: 'Airport transfers and private transport' },
  { icon: BedDouble, text: 'Accommodation comparison and coordination' },
  { icon: Binoculars, text: 'Local guides, excursions and wildlife safaris' },
  { icon: ClipboardList, text: 'Day-by-day itineraries and transparent budgets' },
];

export default function TravelStylesSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-wide">
        <div className="mb-10 max-w-2xl">
          <p className="eyebrow mb-3 text-lanka-orange">
            <span className="h-px w-8 bg-lanka-orange" /> Travel styles
          </p>
          <h2 className="font-display text-4xl font-bold leading-[1.1] text-primary-900 md:text-5xl">
            Holidays for every traveller
          </h2>
          <p className="mt-3 text-text-muted">From budget adventures to comfortable private escapes.</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {styles.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link
                href={s.href}
                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-primary-900 shadow-sm"
              >
                <Image
                  src={s.image}
                  alt={s.label}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <h3 className="text-xl font-bold">{s.label}</h3>
                  <p className="mt-1 text-sm text-white/80">{s.sub}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-saffron">
                    Explore <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* What every trip includes */}
        <div className="mt-10 rounded-2xl border border-gray-200 bg-background p-6 md:p-8">
          <p className="mb-5 text-xs font-bold uppercase tracking-widest text-primary-700">All-in-one travel planning</p>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {inclusions.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-primary-700 shadow-sm">
                  <Icon size={18} strokeWidth={1.75} />
                </span>
                <span className="pt-2 text-sm font-medium leading-snug text-primary-900">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
