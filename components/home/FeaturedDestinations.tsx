'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

// Curated Sri Lanka destination imagery (can be replaced with Supabase or local assets)
const destinations = [
  {
    slug: 'sigiriya',
    name: 'Sigiriya',
    tagline: 'Ancient wonders',
    image: '/images/destinations/sigiriya.jpg',
  },
  {
    slug: 'ella',
    name: 'Ella',
    tagline: 'Mountains and railways',
    image: '/images/destinations/ella.jpg',
  },
  {
    slug: 'kandy',
    name: 'Kandy',
    tagline: 'Culture and heritage',
    image: '/images/destinations/kandy.jpg',
  },
  {
    slug: 'south-coast',
    name: 'South Coast',
    tagline: 'Beaches and relaxation',
    image: '/images/destinations/south-coast.jpg',
  },
  {
    slug: 'yala',
    name: 'Yala',
    tagline: 'Wildlife safaris',
    image: '/images/destinations/yala.jpg',
  },
  {
    slug: 'hill-country',
    name: 'Hill Country',
    tagline: 'Tea trails and scenery',
    image: '/images/destinations/hill-country.jpg',
  },
];

export default function FeaturedDestinations() {
  return (
    <section className="section-padding" style={{ backgroundColor: 'var(--color-surface)' }}>
      <div className="container-tight">
        {/* Header with FadeIn */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: 'var(--color-text-primary)' }}>
            Destinations worth the journey
          </h2>
          <p style={{ color: 'var(--color-text-muted)' }}>
            Inspiration for personalised Sri Lankan itineraries.
          </p>
        </motion.div>

        {/* Grid with staggered card appearances & interactive hover */}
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
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {destinations.map((dest) => (
            <motion.div
              key={dest.slug}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] },
                },
              }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className="h-full"
            >
              <Link
                href={`/destinations/${dest.slug}`}
                className="group block card h-full border border-gray-100/70 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                {/* Image with zoom effect */}
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  {/* Name overlay at bottom of image */}
                  <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 via-black/30 to-transparent">
                    <p className="text-white font-bold text-lg leading-tight transition-transform duration-300 group-hover:translate-x-1">
                      {dest.name}
                    </p>
                    <p className="text-white/80 text-xs mt-0.5">{dest.tagline}</p>
                  </div>
                </div>

                {/* Below-image label */}
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <p
                      className="text-xs font-bold uppercase tracking-wider"
                      style={{ color: 'var(--color-primary-700)' }}
                    >
                      {dest.name}
                    </p>
                    <p className="text-sm mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
                      {dest.tagline}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-primary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Explore →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* View all link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Link
            href="/destinations"
            className="btn-outline inline-flex hover:scale-105 transition-transform"
          >
            View all destinations
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
