"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function HeroSection({
  videoUrl = "/videos/hero-bg.mp4",
}: {
  videoUrl?: string;
}) {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-primary-950">
      {/* Background Video */}
      <div className="absolute inset-0 -z-10 bg-primary-950">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-105 transition-transform duration-1000"
        >
          <source src={videoUrl} type="video/mp4" />
        </video>

        {/* Dark/Blue Overlay: very subtle, light left-to-right fade so video is bright and natural */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to right, rgba(10, 25, 47, 0.55) 0%, rgba(10, 25, 47, 0.38) 25%, rgba(10, 25, 47, 0.16) 48%, transparent 70%, transparent 100%)',
          }}
          aria-hidden="true"
        />
      </div>

      {/* Hero content — animated cascade */}
      <div className="relative w-full flex items-center">
        <div className="container-tight w-full py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            {/* Pre-heading */}
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-accent text-xs font-semibold uppercase tracking-widest mb-4 inline-block px-3 py-1 rounded-full bg-accent/10 border border-accent/20 backdrop-blur-sm"
            >
              Welcome to Sri Lanka
            </motion.p>

            {/* Main headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.35,
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6 drop-shadow-sm"
            >
              Explore more.
              <br />
              Spend smarter.
            </motion.h1>

            {/* Sub-text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="drop-shadow-sm"
            >
              <p className="text-white text-lg mb-2 font-medium drop-shadow-sm">
                Personalised journeys for every budget.
              </p>
              <p className="text-primary-100 text-base mb-10 drop-shadow-sm">
                From airport arrival to your final adventure.
              </p>
            </motion.div>

            {/* Primary CTA */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.65, duration: 0.5 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              className="inline-block"
            >
              <Link
                href="/plan-my-trip"
                className="btn-accent text-base px-9 py-4 inline-flex shadow-xl shadow-accent/10 hover:shadow-accent/20 transition-all"
                style={{ fontWeight: 700, letterSpacing: "0.03em" }}
              >
                PLAN MY SRI LANKA TRIP
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
