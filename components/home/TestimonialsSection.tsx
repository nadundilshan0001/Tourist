'use client';

import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

// Placeholder testimonials — replaced by DB data once Supabase is connected
const testimonials = [
  {
    id: '1',
    name: 'Sarah M.',
    country: 'United Kingdom',
    rating: 5 as const,
    message:
      'Absolutely incredible trip. Every detail was sorted — from the airport pickup to the last safari. We just had to show up and enjoy.',
    initials: 'SM',
  },
  {
    id: '2',
    name: 'Jonas & Lisa',
    country: 'Germany',
    rating: 5 as const,
    message:
      'Tourist planned our honeymoon in Sri Lanka perfectly. The itinerary balanced adventure and relaxation exactly how we asked.',
    initials: 'JL',
  },
  {
    id: '3',
    name: 'David R.',
    country: 'Australia',
    rating: 5 as const,
    message:
      'Best value for money. We got a fully custom two-week itinerary and paid far less than a package tour would have cost.',
    initials: 'DR',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="section-padding" style={{ backgroundColor: 'var(--color-primary-50)' }}>
      <div className="container-tight">
        {/* Header with FadeIn */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: 'var(--color-text-primary)' }}>
            Travellers who made the most of Sri Lanka
          </h2>
          <p style={{ color: 'var(--color-text-muted)' }}>
            Real trips. Real people. Real savings.
          </p>
        </motion.div>

        {/* Cards with staggered entrance & interactive hover */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] },
                },
              }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className="card p-7 flex flex-col gap-4 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
              style={{ backgroundColor: 'var(--color-surface)' }}
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={17}
                    fill="currentColor"
                    className="text-amber-400"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm leading-relaxed flex-1 italic" style={{ color: 'var(--color-text-primary)' }}>
                &ldquo;{t.message}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                {/* Avatar initials */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 shadow-sm"
                  style={{ backgroundColor: 'var(--color-primary-700)' }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-bold" style={{ color: 'var(--color-text-primary)' }}>
                    {t.name}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    {t.country}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Link to all testimonials */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <a
            href="/testimonials"
            className="text-sm font-semibold transition-opacity hover:opacity-75 inline-flex items-center gap-1.5"
            style={{ color: 'var(--color-primary-700)' }}
          >
            Read more reviews →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
