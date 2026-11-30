'use client';

import Image from '@/components/ui/SiteImage';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Clock, Gift, ShieldCheck } from 'lucide-react';
import PlanTripButton from '@/components/ui/PlanTripButton';
import { IMG } from '@/lib/data/photos';

const PROMISES = [
  { icon: Gift, text: 'Free, no-obligation quote' },
  { icon: Clock, text: 'Custom itinerary in 24–48 hours' },
  { icon: ShieldCheck, text: 'No payment to enquire' },
];

export default function CtaBanner() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  return (
    <section ref={ref} className="relative overflow-hidden py-28 md:py-40 bg-primary-950">
      <motion.div className="absolute inset-[-15%_0]" style={{ y }}>
        <Image src={IMG['couples']} alt="" fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-linear-to-r from-primary-950/95 via-primary-950/75 to-primary-950/40" />

      <div className="container-wide relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="eyebrow text-saffron mb-4">
            <span className="h-px w-8 bg-saffron" /> Your island is waiting
          </p>
          <h2 className="font-display text-5xl md:text-7xl font-bold text-white leading-[1.02] mb-6">
            Plan your <span className="italic text-gradient-gold">Sri Lankan</span> escape
          </h2>
          <p className="text-white/75 text-lg mb-10 max-w-lg">
            Tell us your dates, budget and dream places. Our local team turns it into a day-by-day itinerary
            with a transparent quotation — made just for you.
          </p>
          <PlanTripButton href="/plan-my-trip" size="lg" label="Plan My Trip" sublabel="Takes about 2 minutes" />
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {PROMISES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2 text-sm text-white/80">
                <Icon size={16} className="text-saffron" /> {text}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
