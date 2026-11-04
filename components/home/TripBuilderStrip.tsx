'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Users, DollarSign, Compass, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TripBuilderStrip() {
  const router = useRouter();

  const [arrivalDate, setArrivalDate] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [adults, setAdults] = useState('2');
  const [budget, setBudget] = useState('');
  const [travelStyle, setTravelStyle] = useState('Nature + culture');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (arrivalDate) params.set('arrival', arrivalDate);
    if (departureDate) params.set('departure', departureDate);
    if (adults) params.set('adults', adults);
    if (budget) params.set('budget', budget);
    if (travelStyle) params.set('style', travelStyle);

    router.push(`/plan-my-trip?${params.toString()}`);
  };

  return (
    <section
      className="border-b border-gray-200/70 py-16 md:py-24 shadow-sm"
      style={{ backgroundColor: 'var(--color-surface)' }}
    >
      <div className="container-tight">
        {/* Section Header with FadeIn */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="mb-10 md:mb-12"
        >
          <p
            className="text-sm md:text-base font-extrabold uppercase tracking-widest mb-2"
            style={{ color: 'var(--color-primary-700)' }}
          >
            Start Your Journey
          </p>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight"
            style={{ color: 'var(--color-text-primary)' }}
          >
            BUILD YOUR PERFECT HOLIDAY
          </h2>
          <p className="text-sm md:text-base mt-2" style={{ color: 'var(--color-text-muted)' }}>
            Tell us your preferred dates, budget, and travel style to receive a tailor-made quotation.
          </p>
        </motion.div>

        {/* Input Strip Form with Animated entrance & interactive depth */}
        <motion.form
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
          onSubmit={handleSubmit}
          className="rounded-2xl p-6 sm:p-8 border border-gray-200/80 shadow-md hover:shadow-lg transition-shadow duration-300"
          style={{ backgroundColor: 'var(--color-background)' }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 1. Travel Dates */}
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-700">
                <Calendar size={15} style={{ color: 'var(--color-primary-700)' }} />
                Travel dates
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={arrivalDate}
                  onChange={(e) => setArrivalDate(e.target.value)}
                  placeholder="Arrival"
                  className="w-full text-xs sm:text-sm font-medium rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  title="Arrival Date"
                />
                <input
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  min={arrivalDate || undefined}
                  placeholder="Departure"
                  className="w-full text-xs sm:text-sm font-medium rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  title="Departure Date"
                />
              </div>
            </div>

            {/* 2. Travellers */}
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-700">
                <Users size={15} style={{ color: 'var(--color-primary-700)' }} />
                Travellers
              </label>
              <select
                value={adults}
                onChange={(e) => setAdults(e.target.value)}
                className="w-full text-xs sm:text-sm font-medium rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="1">1 adult</option>
                <option value="2">2 adults</option>
                <option value="5">5 adults</option>
                <option value="10">10 adults</option>
                <option value="above_10">Above 10 adults (Group)</option>
              </select>
            </div>

            {/* 3. Budget */}
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-700">
                <DollarSign size={15} style={{ color: 'var(--color-primary-700)' }} />
                Budget (USD / Person)
              </label>
              <input
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="e.g. $800 - $1,200"
                className="w-full text-xs sm:text-sm font-medium rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 placeholder:text-gray-400"
              />
            </div>

            {/* 4. Travel style */}
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-700">
                <Compass size={15} style={{ color: 'var(--color-primary-700)' }} />
                Travel style
              </label>
              <select
                value={travelStyle}
                onChange={(e) => setTravelStyle(e.target.value)}
                className="w-full text-xs sm:text-sm font-medium rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="Nature + culture">Nature + culture</option>
                <option value="Beaches + relaxation">Beaches + relaxation</option>
                <option value="Wildlife safaris">Wildlife safaris</option>
                <option value="Adventure + hiking">Adventure + hiking</option>
                <option value="Backpackers">Backpackers</option>
                <option value="Romantic getaways">Romantic getaways (Couples)</option>
                <option value="Family holiday">Easy family holiday</option>
                <option value="Premium luxury">Premium luxury</option>
              </select>
            </div>
          </div>

          {/* Submit Action */}
          <div className="mt-8 pt-6 border-t border-gray-200/80 flex justify-start">
            <button
              type="submit"
              className="btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm md:text-base font-bold shadow-md hover:shadow-lg transition cursor-pointer"
            >
              Start planning your trip
              <ArrowRight size={18} />
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
