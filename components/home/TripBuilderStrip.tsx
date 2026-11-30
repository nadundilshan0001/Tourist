'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Users, Wallet, Minus, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import PlanTripButton from '@/components/ui/PlanTripButton';

/** Glass quick-start planner that floats over the bottom of the hero. */
export default function TripBuilderStrip() {
  const router = useRouter();
  const [arrival, setArrival] = useState('');
  const [departure, setDeparture] = useState('');
  const [travellers, setTravellers] = useState(2);
  const [budget, setBudget] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (arrival) params.set('arrival', arrival);
    if (departure) params.set('departure', departure);
    params.set('adults', String(travellers));
    const b = budget.replace(/[^0-9]/g, '');
    if (b) params.set('budget', b);
    router.push(`/plan-my-trip?${params.toString()}`);
  };

  const fieldLabel = 'flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-primary-900/60 mb-2';
  const fieldInput =
    'w-full bg-transparent text-sm md:text-base font-semibold text-primary-900 focus:outline-none placeholder:text-primary-900/35';

  return (
    // Transparent where it overlaps the hero, then continues the hero's navy into the services strip
    <section className="relative z-20 -mt-24 md:-mt-28 pb-10 bg-[linear-gradient(to_bottom,transparent_6rem,#081523_6rem)] md:bg-[linear-gradient(to_bottom,transparent_7rem,#081523_7rem)]">
      <div className="container-wide">
        <motion.form
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
          onSubmit={handleSubmit}
          className="rounded-3xl bg-white/95 backdrop-blur-xl shadow-[0_30px_80px_-20px_rgba(8,21,35,0.45)] border border-white p-3 md:p-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.8fr_1fr_auto] gap-2 items-stretch">
            <label className="rounded-2xl px-5 py-3.5 hover:bg-primary-50 transition-colors cursor-text">
              <span className={fieldLabel}>
                <Calendar size={13} className="text-lanka-orange" /> Arrival
              </span>
              <input type="date" value={arrival} onChange={(e) => setArrival(e.target.value)} className={fieldInput} />
            </label>

            <label className="rounded-2xl px-5 py-3.5 hover:bg-primary-50 transition-colors cursor-text lg:border-l border-gray-100">
              <span className={fieldLabel}>
                <Calendar size={13} className="text-lanka-orange" /> Departure
              </span>
              <input
                type="date"
                value={departure}
                min={arrival || undefined}
                onChange={(e) => setDeparture(e.target.value)}
                className={fieldInput}
              />
            </label>

            <div className="rounded-2xl px-5 py-3.5 hover:bg-primary-50 transition-colors lg:border-l border-gray-100">
              <span className={fieldLabel}>
                <Users size={13} className="text-lanka-orange" /> Travellers
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Fewer travellers"
                  onClick={() => setTravellers((t) => Math.max(1, t - 1))}
                  className="w-7 h-7 rounded-full border border-primary-900/15 flex items-center justify-center hover:bg-primary-900 hover:text-white transition-colors"
                >
                  <Minus size={13} />
                </button>
                <motion.span
                  key={travellers}
                  initial={{ y: -8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="text-base font-bold text-primary-900 w-6 text-center"
                >
                  {travellers}
                </motion.span>
                <button
                  type="button"
                  aria-label="More travellers"
                  onClick={() => setTravellers((t) => Math.min(50, t + 1))}
                  className="w-7 h-7 rounded-full border border-primary-900/15 flex items-center justify-center hover:bg-primary-900 hover:text-white transition-colors"
                >
                  <Plus size={13} />
                </button>
              </div>
            </div>

            <label className="rounded-2xl px-5 py-3.5 hover:bg-primary-50 transition-colors cursor-text lg:border-l border-gray-100">
              <span className={fieldLabel}>
                <Wallet size={13} className="text-lanka-orange" /> Total budget (USD)
              </span>
              <div className="flex items-center gap-1">
                <span className="font-semibold text-primary-900/50">$</span>
                <input
                  inputMode="numeric"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value.replace(/[^0-9,]/g, ''))}
                  placeholder="3,000"
                  className={fieldInput}
                />
              </div>
            </label>

            <div className="flex items-center justify-center p-2 sm:col-span-2 lg:col-span-1">
              <PlanTripButton type="submit" size="md" label="Plan My Trip" />
            </div>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
