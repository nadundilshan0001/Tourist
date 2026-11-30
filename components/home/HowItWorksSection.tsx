'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, Headset, MessageSquareText } from 'lucide-react';

const steps = [
  {
    icon: MessageSquareText,
    title: 'Tell us your plans',
    description: 'Share your dates, budget, places and interests in our short trip form. It takes about two minutes.',
  },
  {
    icon: FileText,
    title: 'Get a custom itinerary',
    description: 'Within 24–48 hours we send a day-by-day plan with a clear quotation. Adjust it until it feels right.',
  },
  {
    icon: Headset,
    title: 'Travel with confidence',
    description: 'From airport pickup to departure, our local team is on WhatsApp whenever you need us.',
  },
];

export default function HowItWorksSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container-wide">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3 text-lanka-orange">
              <span className="h-px w-8 bg-lanka-orange" /> How it works
            </p>
            <h2 className="font-display text-4xl font-bold leading-[1.1] text-primary-900 md:text-5xl">
              One island. Every kind of traveller.
            </h2>
            <p className="mt-3 text-text-muted">A local team planning the details so you can enjoy the experience.</p>
          </div>
          <Link
            href="/plan-my-trip"
            className="group inline-flex items-center gap-2 self-start border-b-2 border-saffron pb-1 font-semibold text-primary-900 md:self-auto"
          >
            Start planning <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <ol className="relative grid gap-6 md:grid-cols-3">
          {/* Connector line between the steps (desktop) */}
          <span aria-hidden className="absolute left-[16.66%] right-[16.66%] top-10 hidden h-px bg-primary-900/10 md:block" />
          {steps.map(({ icon: Icon, title, description }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm"
            >
              <span className="relative mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-primary-900 text-white ring-8 ring-background">
                <Icon size={20} strokeWidth={1.75} />
              </span>
              <p className="mb-1 text-xs font-bold uppercase tracking-widest text-lanka-orange">Step {i + 1}</p>
              <h3 className="mb-2 text-lg font-bold text-primary-900">{title}</h3>
              <p className="text-sm leading-relaxed text-text-muted">{description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
