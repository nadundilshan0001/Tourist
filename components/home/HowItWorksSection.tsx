'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Tell us your plans',
    description: 'Dates, budget and interests',
  },
  {
    number: '02',
    title: 'Get a custom itinerary',
    description: 'Compare routes and costs',
  },
  {
    number: '03',
    title: 'Travel with confidence',
    description: 'Local support along the way',
  },
];

export default function HowItWorksSection() {
  return (
    <section className="section-padding" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="container-tight">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: 'var(--color-text-primary)' }}>
            One island. Every kind of traveller.
          </h2>
          <p className="text-base" style={{ color: 'var(--color-text-muted)' }}>
            A local team planning the details so you can enjoy the experience.
          </p>
        </motion.div>

        {/* Steps with staggered scroll reveal */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.18 },
            },
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
        >
          {steps.map((step) => (
            <motion.div
              key={step.number}
              variants={{
                hidden: { opacity: 0, y: 28 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
                },
              }}
              whileHover={{ y: -4 }}
              className="flex flex-col gap-3 group cursor-default"
            >
              <span
                className="text-5xl font-bold leading-none transition-colors duration-300 group-hover:text-primary-400"
                style={{ color: 'var(--color-primary-200)' }}
              >
                {step.number}
              </span>
              <h3 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>
                {step.title}
              </h3>
              <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                {step.description}
              </p>
              {/* Animated accent line */}
              <div
                className="mt-2 h-0.5 w-12 rounded-full transition-all duration-300 group-hover:w-20"
                style={{ backgroundColor: 'var(--color-primary-400)' }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

