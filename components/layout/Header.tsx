'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import PlanTripButton from '@/components/ui/PlanTripButton';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/destinations', label: 'Destinations' },
  { href: '/plans', label: 'Itineraries' },
  { href: '/#route-map', label: 'Route Map' },
  { href: '/testimonials', label: 'Testimonials' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40));

  // Transparent over full-bleed photo heroes, solid glass everywhere else
  const darkHero = pathname === '/' || /^\/(plans|destinations)\/[^/]+$/.test(pathname);
  const transparent = darkHero && !scrolled && !open;

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-all duration-500',
        transparent
          ? 'bg-transparent'
          : 'bg-white/85 backdrop-blur-xl shadow-[0_1px_0_rgba(15,30,46,0.06),0_8px_30px_-12px_rgba(15,30,46,0.18)]'
      )}
    >
      {/* Scroll progress */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left"
        style={{
          scaleX: scrollYProgress,
          background: 'linear-gradient(90deg, #FFBE29, #E57200, #8D153A)',
        }}
      />

      <div className="container-wide flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" aria-label="Budget Roam home" className="group flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-saffron to-lanka-orange text-primary-900 shadow-md transition-transform duration-500 group-hover:rotate-[360deg]">
            <span className="font-display text-lg font-bold leading-none">B</span>
          </span>
          <span className="flex items-baseline">
            <span
              className={cn(
                'text-xl font-bold tracking-tight transition-colors',
                transparent ? 'text-white' : 'text-primary-900'
              )}
            >
              Budget
            </span>
            <span className="text-xl font-bold tracking-tight text-saffron">Roam</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const active = link.href !== '/#route-map' && pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative text-[13px] font-semibold uppercase tracking-[0.08em] transition-colors py-1',
                  transparent ? 'text-white/90 hover:text-white' : 'text-primary-900/80 hover:text-primary-900',
                  'after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:bg-saffron after:transition-all after:duration-300',
                  active ? 'after:w-full' : 'after:w-0 hover:after:w-full'
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <PlanTripButton href="/plan-my-trip" size="sm" label="Plan My Trip" />
        </nav>

        {/* Mobile hamburger */}
        <button
          className={cn('lg:hidden p-2 rounded-lg', transparent ? 'text-white' : 'text-primary-900')}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden border-t border-gray-100 bg-white"
          >
            <div className="px-4 py-6 flex flex-col gap-5">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ x: -16, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={link.href}
                    className="text-base font-semibold uppercase tracking-wide text-primary-900"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div onClick={() => setOpen(false)}>
                <PlanTripButton href="/plan-my-trip" size="md" label="Plan My Trip" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
