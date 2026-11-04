'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Send, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CtaBanner() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    arrivalDate: '',
    departureDate: '',
    travellers: '',
    budget: '',
    interests: '',
    comfort: 'mid-range',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Send to our backend enquiry API
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.contact.includes('@') ? formData.contact : 'contact@tourist.lk',
          whatsapp: formData.contact.includes('@') ? '' : formData.contact,
          arrival_date: formData.arrivalDate || undefined,
          departure_date: formData.departureDate || undefined,
          adults: parseInt(formData.travellers) || 2,
          budget_per_person: parseFloat(formData.budget.replace(/[^0-9.]/g, '')) || undefined,
          comfort_level: formData.comfort,
          notes: `Interests: ${formData.interests}`,
        }),
      });

      if (res.ok) {
        setSubmitted(true);
        setTimeout(() => {
          router.push('/plan-my-trip/thank-you');
        }, 1200);
      } else {
        router.push('/plan-my-trip/thank-you');
      }
    } catch {
      router.push('/plan-my-trip/thank-you');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="py-20 md:py-28 relative overflow-hidden border-t border-gray-200/60"
      style={{ backgroundColor: 'var(--color-background)' }}
    >
      <div className="container-tight max-w-4xl mx-auto px-4 sm:px-6">
        {/* Section Heading with FadeIn */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-left"
        >
          <h2
            className="text-3xl md:text-5xl font-extrabold tracking-tight mb-3"
            style={{ color: 'var(--color-primary-900)' }}
          >
            Plan your Sri Lankan escape
          </h2>
          <p className="text-sm md:text-base" style={{ color: 'var(--color-text-muted)' }}>
            Tell us your travel ideas and we will prepare a custom itinerary and quotation for you.
          </p>
        </motion.div>

        {/* White Form Card matching design concept with smooth entrance */}
        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="rounded-3xl p-6 sm:p-10 md:p-12 shadow-md border border-gray-200/80 hover:shadow-xl transition-shadow duration-300"
          style={{ backgroundColor: 'var(--color-surface)' }}
        >
          {submitted ? (
            <div className="py-12 text-center">
              <CheckCircle2 size={56} className="text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Request received!</h3>
              <p className="text-sm text-gray-600">
                Redirecting you to our confirmation page...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* Form Title */}
              <div className="mb-8">
                <h3
                  className="text-lg md:text-xl font-extrabold uppercase tracking-wider mb-1.5"
                  style={{ color: 'var(--color-primary-800)' }}
                >
                  GET MY PERSONALISED TRIP PLAN
                </h3>
                <p className="text-xs md:text-sm text-gray-500">
                  No instant payment. We prepare a custom quotation for you.
                </p>
              </div>

              {/* Form Fields Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-7">
                {/* Your name */}
                <div>
                  <label className="block text-xs md:text-sm font-bold text-gray-900 mb-2">
                    Your name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-xl border-0 bg-gray-100/80 px-4 py-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:bg-white focus:ring-2 focus:ring-primary-500 transition-all outline-none"
                  />
                </div>

                {/* Email / WhatsApp */}
                <div>
                  <label className="block text-xs md:text-sm font-bold text-gray-900 mb-2">
                    Email / WhatsApp
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contact details"
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    className="w-full rounded-xl border-0 bg-gray-100/80 px-4 py-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:bg-white focus:ring-2 focus:ring-primary-500 transition-all outline-none"
                  />
                </div>

                {/* Arrival date */}
                <div>
                  <label className="block text-xs md:text-sm font-bold text-gray-900 mb-2">
                    Arrival date
                  </label>
                  <input
                    type="date"
                    value={formData.arrivalDate}
                    onChange={(e) => setFormData({ ...formData, arrivalDate: e.target.value })}
                    className="w-full rounded-xl border-0 bg-gray-100/80 px-4 py-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:bg-white focus:ring-2 focus:ring-primary-500 transition-all outline-none"
                  />
                </div>

                {/* Departure date */}
                <div>
                  <label className="block text-xs md:text-sm font-bold text-gray-900 mb-2">
                    Departure date
                  </label>
                  <input
                    type="date"
                    min={formData.arrivalDate || undefined}
                    value={formData.departureDate}
                    onChange={(e) => setFormData({ ...formData, departureDate: e.target.value })}
                    className="w-full rounded-xl border-0 bg-gray-100/80 px-4 py-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:bg-white focus:ring-2 focus:ring-primary-500 transition-all outline-none"
                  />
                </div>

                {/* Number of travellers */}
                <div>
                  <label className="block text-xs md:text-sm font-bold text-gray-900 mb-2">
                    Number of travellers
                  </label>
                  <input
                    type="text"
                    placeholder="Adults / children"
                    value={formData.travellers}
                    onChange={(e) => setFormData({ ...formData, travellers: e.target.value })}
                    className="w-full rounded-xl border-0 bg-gray-100/80 px-4 py-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:bg-white focus:ring-2 focus:ring-primary-500 transition-all outline-none"
                  />
                </div>

                {/* Budget per person */}
                <div>
                  <label className="block text-xs md:text-sm font-bold text-gray-900 mb-2">
                    Budget per person
                  </label>
                  <input
                    type="text"
                    placeholder="USD or preferred currency"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full rounded-xl border-0 bg-gray-100/80 px-4 py-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:bg-white focus:ring-2 focus:ring-primary-500 transition-all outline-none"
                  />
                </div>

                {/* Travel interests */}
                <div>
                  <label className="block text-xs md:text-sm font-bold text-gray-900 mb-2">
                    Travel interests
                  </label>
                  <input
                    type="text"
                    placeholder="Wildlife, beaches, culture..."
                    value={formData.interests}
                    onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
                    className="w-full rounded-xl border-0 bg-gray-100/80 px-4 py-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:bg-white focus:ring-2 focus:ring-primary-500 transition-all outline-none"
                  />
                </div>

                {/* Preferred comfort */}
                <div>
                  <label className="block text-xs md:text-sm font-bold text-gray-900 mb-2">
                    Preferred comfort
                  </label>
                  <select
                    value={formData.comfort}
                    onChange={(e) => setFormData({ ...formData, comfort: e.target.value })}
                    className="w-full rounded-xl border-0 bg-gray-100/80 px-4 py-3.5 text-sm text-gray-900 focus:bg-white focus:ring-2 focus:ring-primary-500 transition-all outline-none cursor-pointer"
                  >
                    <option value="budget">Budget (Guesthouses / scenic trains)</option>
                    <option value="mid-range">Mid-range (3-4 star hotels & private AC car)</option>
                    <option value="premium">Premium (Luxury villas & boutique resorts)</option>
                  </select>
                </div>
              </div>

              {/* Submit Button */}
              <div className="mt-8 pt-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full px-9 py-4 text-xs md:text-sm font-extrabold uppercase tracking-widest text-white shadow-md hover:shadow-xl transition cursor-pointer"
                  style={{ backgroundColor: 'var(--color-primary-900)' }}
                >
                  {loading ? (
                    'Preparing...'
                  ) : (
                    <>
                      REQUEST MY CUSTOM ITINERARY
                      <Send size={15} />
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
