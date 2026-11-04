'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const styles = [
  {
    slug: 'backpackers',
    label: 'Backpackers',
    sub: 'Affordable routes',
    image: '/images/styles/backpackers.jpg',
  },
  {
    slug: 'couples',
    label: 'Couples',
    sub: 'Romantic getaways',
    image: '/images/styles/couples.jpg',
  },
  {
    slug: 'families',
    label: 'Families',
    sub: 'Fun for all ages',
    image: '/images/styles/families.jpg',
  },
  {
    slug: 'groups',
    label: 'Groups',
    sub: 'Shared adventures',
    image: '/images/styles/groups.jpg',
  },
];

const inclusions = [
  'Airport transfers and private transport',
  'Accommodation comparison and coordination',
  'Local guides, excursions and wildlife safaris',
  'Day-by-day itineraries and transparent budgets',
];

export default function TravelStylesSection() {
  return (
    <section
      className="section-padding"
      style={{ backgroundColor: 'var(--color-background)' }}
    >
      <div className="container-tight">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <h2
            className="text-3xl md:text-4xl font-bold mb-3"
            style={{ color: 'var(--color-text-primary)' }}
          >
            Holidays for every traveller
          </h2>
          <p style={{ color: 'var(--color-text-muted)' }}>
            From budget adventures to comfortable private escapes.
          </p>
        </motion.div>

        {/* Top 3 style cards with stagger */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.12 },
            },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6"
        >
          {styles.slice(0, 3).map((s) => (
            <motion.div
              key={s.slug}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] },
                },
              }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
            >
              <StyleCard {...s} />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom row: Groups card + All-in-one panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Groups */}
          <motion.div whileHover={{ y: -6, transition: { duration: 0.25 } }}>
            <StyleCard {...styles[3]} />
          </motion.div>

          {/* All-in-one panel */}
          <div
            className="rounded-2xl p-8 flex flex-col justify-center border border-primary-200/50 shadow-sm"
            style={{ backgroundColor: 'var(--color-primary-100)' }}
          >
            <p
              className="text-xs font-bold uppercase tracking-widest mb-4"
              style={{ color: 'var(--color-primary-700)' }}
            >
              All-in-one Travel Planning
            </p>
            <ul className="space-y-3">
              {inclusions.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div
                    className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shadow-xs"
                    style={{ backgroundColor: 'var(--color-primary-700)' }}
                  >
                    <Check size={11} className="text-white" strokeWidth={3} />
                  </div>
                  <span
                    className="text-sm font-medium"
                    style={{ color: 'var(--color-text-primary)' }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* How it works */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="mt-20"
        >
          <h3
            className="text-2xl font-bold mb-8"
            style={{ color: 'var(--color-text-primary)' }}
          >
            How it works
          </h3>
          <div className="space-y-6">
            {[
              {
                title: 'Share your budget',
                desc: 'Tell us dates, travellers and interests.',
              },
              {
                title: 'We compare options',
                desc: 'Review a tailored itinerary and quotation.',
              },
              {
                title: 'Choose your plan',
                desc: 'Confirm what suits you best.',
              },
            ].map(({ title, desc }) => (
              <div
                key={title}
                className="flex items-baseline gap-6 pb-6 border-b border-gray-200 last:border-0"
              >
                <span
                  className="font-bold text-sm w-44 flex-shrink-0"
                  style={{ color: 'var(--color-text-primary)' }}
                >
                  {title}
                </span>
                <span
                  className="text-sm"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {desc}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StyleCard({
  slug,
  label,
  sub,
  image,
}: {
  slug: string;
  label: string;
  sub: string;
  image: string;
}) {
  return (
    <Link
      href={`/plans?category=${slug}`}
      className="group relative block rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300"
      style={{ minHeight: '230px' }}
    >
      <Image
        src={image}
        alt={label}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

      {/* Text + arrow */}
      <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between">
        <div>
          <p className="text-white font-bold text-lg leading-tight transition-transform duration-300 group-hover:translate-x-1">
            {label}
          </p>
          <p className="text-white/80 text-xs mt-0.5">{sub}</p>
        </div>
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-115 group-hover:translate-x-1 shadow-md"
          style={{ backgroundColor: 'var(--color-accent)' }}
        >
          <ChevronRight
            size={18}
            style={{ color: 'var(--color-primary-900)' }}
            strokeWidth={2.4}
          />
        </div>
      </div>
    </Link>
  );
}
