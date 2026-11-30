'use client';

import { useEffect, useRef, useState } from 'react';
import Image from '@/components/ui/SiteImage';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { MapPin, Route } from 'lucide-react';
import PlanTripButton from '@/components/ui/PlanTripButton';
import { HERO_SLIDES, HERO_VIDEO } from '@/lib/data/media';
import { creditFor } from '@/lib/photo-credits';

const SLIDE_MS = 6500;

const HEADLINE = ['Explore', 'more.'];
const HEADLINE_2 = ['Spend', 'smarter.'];

export default function HeroSection({ videoUrl = HERO_VIDEO }: { videoUrl?: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  // Cycle the photo slideshow (also the fallback for the video)
  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % HERO_SLIDES.length), SLIDE_MS);
    return () => clearInterval(t);
  }, []);

  // Scroll-linked fade: the video/slides sink back and fade as you scroll away
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.25]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const slide = HERO_SLIDES[index];
  const credit = creditFor(slide.image);
  const showVideo = !!videoUrl && !videoFailed;

  return (
    <section
      ref={sectionRef}
      className="relative -mt-16 min-h-[100svh] flex items-center overflow-hidden bg-primary-950 grain"
    >
      {/* ── Background: slideshow + optional video that fades in ─────────── */}
      <motion.div className="absolute inset-0" style={{ scale: bgScale, opacity: bgOpacity }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.image}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: 'easeInOut' }}
          >
            <Image
              src={slide.image}
              alt={`${slide.place}, Sri Lanka`}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover ken-burns"
            />
          </motion.div>
        </AnimatePresence>

        {showVideo && (
          <motion.video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: videoReady ? 1 : 0 }}
            transition={{ duration: 2, ease: 'easeOut' }}
            onPlaying={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
          >
            <source src={videoUrl} type="video/mp4" onError={() => setVideoFailed(true)} />
          </motion.video>
        )}

        {/* Overlays */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgba(8,21,35,0.85) 0%, rgba(8,21,35,0.55) 35%, rgba(8,21,35,0.15) 65%, rgba(8,21,35,0.35) 100%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-primary-950 to-transparent" />
      </motion.div>

      {/* ── Content ───────────────────────────────────────────────────────── */}
      <motion.div className="relative w-full" style={{ y: contentY, opacity: contentOpacity }}>
        <div className="container-wide w-full pt-32 pb-40 md:pt-40 md:pb-48">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="eyebrow text-saffron mb-6 px-4 py-2 rounded-full bg-white/10 border border-white/15 backdrop-blur-md"
            >
              Ayubowan — Welcome to Sri Lanka
            </motion.p>

            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold text-white leading-[1.02] mb-6">
              <span className="block overflow-hidden">
                {HEADLINE.map((w, i) => (
                  <motion.span
                    key={w}
                    className="inline-block mr-[0.25em]"
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.25 + i * 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {w}
                  </motion.span>
                ))}
              </span>
              <span className="block overflow-hidden pb-2">
                {HEADLINE_2.map((w, i) => (
                  <motion.span
                    key={w}
                    className={`inline-block mr-[0.25em] ${i === 1 ? 'italic text-gradient-gold' : ''}`}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.5 + i * 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {w}
                  </motion.span>
                ))}
              </span>
            </h1>

            {/* Rotating theme line synced with the slideshow */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="flex items-center gap-3 mb-3 h-8"
            >
              <span className="h-px w-10 bg-saffron" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={slide.title}
                  initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -14, filter: 'blur(6px)' }}
                  transition={{ duration: 0.5 }}
                  className="text-xl md:text-2xl font-display italic text-white"
                >
                  {slide.title}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="text-white/80 text-base md:text-lg mb-10 max-w-lg"
            >
              Personalised journeys for every budget — from airport arrival to your final adventure.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 1.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4"
            >
              <PlanTripButton href="/plan-my-trip" size="lg" label="Plan My Sri Lanka Trip" sublabel="Free custom itinerary in 24h" />
              <a href="#route-map" className="btn-ghost-light">
                <Route size={16} /> Draw my route
              </a>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* ── Slide indicator ───────────────────────────────────────────────── */}
      <div className="absolute bottom-28 md:bottom-32 right-4 sm:right-8 lg:right-12 z-10 flex flex-col items-end gap-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.place}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
            className="hidden sm:flex items-center gap-2 rounded-full bg-black/30 backdrop-blur-md border border-white/15 px-4 py-2 text-white"
          >
            <MapPin size={14} className="text-saffron" />
            <span className="text-sm font-semibold">{slide.place}</span>
            <span className="text-xs text-white/60">· {slide.caption}</span>
            {credit && (
              <a
                href={credit.authorUrl ?? credit.source}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-white/45 hover:text-white/80"
              >
                · Photo: {credit.author}
              </a>
            )}
          </motion.div>
        </AnimatePresence>
        <div className="flex gap-1.5">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.image}
              onClick={() => setIndex(i)}
              aria-label={`Show ${s.place}`}
              className="relative h-1.5 rounded-full overflow-hidden bg-white/25 transition-all duration-500"
              style={{ width: i === index ? 40 : 14 }}
            >
              {i === index && (
                <motion.span
                  key={`p-${index}`}
                  className="absolute inset-y-0 left-0 bg-saffron"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: SLIDE_MS / 1000, ease: 'linear' }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-28 md:bottom-32 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-white/60">
        <span className="w-6 h-10 rounded-full border-2 border-white/40 flex justify-center pt-2">
          <span className="w-1 h-2 rounded-full bg-white scroll-cue-dot" />
        </span>
      </div>
    </section>
  );
}
