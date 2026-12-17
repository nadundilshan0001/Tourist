'use client';

import Link from 'next/link';
import { ArrowRight, Quote, Star } from 'lucide-react';
import { motion } from 'framer-motion';

// Placeholder testimonials — replaced by DB data once Supabase is connected
const testimonials = [
  {
    id: '1',
    name: 'Sarah M.',
    country: 'United Kingdom',
    rating: 5,
    message:
      'Absolutely incredible trip. Every detail was sorted — from the airport pickup to the last safari. We just had to show up and enjoy.',
    initials: 'SM',
  },
  {
    id: '2',
    name: 'Jonas & Lisa',
    country: 'Germany',
    rating: 5,
    message:
      'Budget Roam planned our honeymoon in Sri Lanka perfectly. The itinerary balanced adventure and relaxation exactly how we asked.',
    initials: 'JL',
  },
  {
    id: '3',
    name: 'David R.',
    country: 'Australia',
    rating: 5,
    message:
      'Best value for money. We got a fully custom two-week itinerary and paid far less than a package tour would have cost.',
    initials: 'DR',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="section-padding bg-primary-50">
      <div className="container-wide">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3 text-lanka-orange">
              <span className="h-px w-8 bg-lanka-orange" /> Testimonials
            </p>
            <h2 className="font-display text-4xl font-bold leading-[1.1] text-primary-900 md:text-5xl">
              Travellers who made the most of Sri Lanka
            </h2>
            <p className="mt-3 text-text-muted">Real trips. Real people. Real savings.</p>
          </div>
          <Link
            href="/testimonials"
            className="group inline-flex items-center gap-2 self-start border-b-2 border-saffron pb-1 font-semibold text-primary-900 md:self-auto"
          >
            Read more reviews <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      size={16}
                      className={s < t.rating ? 'text-amber-400' : 'text-gray-200'}
                      fill="currentColor"
                    />
                  ))}
                </div>
                <Quote size={24} className="text-primary-200" aria-hidden />
              </div>

              <blockquote className="flex-1 text-[15px] leading-relaxed text-primary-900">{t.message}</blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-700 text-xs font-bold text-white">
                  {t.initials}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-primary-900">{t.name}</span>
                  <span className="block text-xs text-text-muted">{t.country}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
