'use client';

import { Plane, BedDouble, Car, Map } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  { icon: Plane, label: 'Airport Transfers', sub: 'Hassle-free arrivals' },
  { icon: BestBedIcon, label: 'Best Accommodation', sub: 'Options for every budget' },
  { icon: Car, label: 'Private Transport', sub: 'Trusted drivers & vehicles' },
  { icon: Map, label: 'Custom Itineraries', sub: 'Tailored to your interests' },
];

function BestBedIcon(props: React.ComponentProps<typeof BedDouble>) {
  return <BedDouble {...props} />;
}

export default function ServicesStrip() {
  return (
    <section
      className="py-6 md:py-7 border-b border-primary-800/60 shadow-sm"
      style={{ backgroundColor: 'var(--color-primary-900)' }}
    >
      <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Responsive flex / grid with sleek compact height */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.1 },
            },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 divide-y sm:divide-y-0 lg:divide-x divide-primary-800/70"
        >
          {services.map(({ icon: Icon, label, sub }, index) => (
            <motion.div
              key={label}
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              whileHover={{ y: -2 }}
              className={`flex items-center justify-start lg:justify-center gap-3.5 py-2 cursor-default ${
                index === 0
                  ? 'lg:pr-8'
                  : index === 3
                  ? 'lg:pl-8'
                  : 'lg:px-8'
              }`}
            >
              {/* White Icon */}
              <div className="flex-shrink-0 transition-transform duration-300 hover:scale-110">
                <Icon
                  size={30}
                  className="text-white"
                  strokeWidth={1.8}
                />
              </div>

              {/* White Typography */}
              <div className="min-w-0">
                <p className="text-[15px] md:text-base font-bold leading-tight whitespace-nowrap text-white">
                  {label}
                </p>
                <p className="text-xs mt-0.5 whitespace-nowrap leading-tight text-white/75">
                  {sub}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
