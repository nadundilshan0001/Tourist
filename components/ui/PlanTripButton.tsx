'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { Plane, Sparkle } from 'lucide-react';
import { cn } from '@/lib/utils';

type Size = 'sm' | 'md' | 'lg';

interface BaseProps {
  label?: string;
  sublabel?: string;
  size?: Size;
  className?: string;
}

type Props =
  | (BaseProps & { href: string; type?: never; disabled?: never; onClick?: never })
  | (BaseProps & { href?: never; type?: 'button' | 'submit'; disabled?: boolean; onClick?: () => void });

const SIZES: Record<Size, { pad: string; text: string; icon: number; plane: string }> = {
  sm: { pad: 'px-5 py-2.5', text: 'text-xs', icon: 15, plane: 'w-7 h-7' },
  md: { pad: 'px-7 py-3.5', text: 'text-sm', icon: 17, plane: 'w-9 h-9' },
  lg: { pad: 'pl-8 pr-3 py-3 sm:pl-10', text: 'text-sm sm:text-base', icon: 20, plane: 'w-11 h-11 sm:w-12 sm:h-12' },
};

// Fixed sparkle positions (deterministic → no hydration mismatch)
const SPARKLES = [
  { x: '8%', y: '-30%', d: 0 },
  { x: '35%', y: '120%', d: 0.15 },
  { x: '62%', y: '-35%', d: 0.3 },
  { x: '88%', y: '115%', d: 0.1 },
  { x: '96%', y: '-20%', d: 0.25 },
];

/**
 * The signature call-to-action: a magnetic, glowing pill with a rotating
 * flag-coloured border, a shimmer sweep and a plane that takes off on hover.
 */
export default function PlanTripButton({
  label = 'Plan My Trip',
  sublabel,
  size = 'md',
  className,
  ...rest
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 15, mass: 0.4 });
  const y = useSpring(my, { stiffness: 220, damping: 15, mass: 0.4 });
  const s = SIZES[size];

  const onMove = (e: React.PointerEvent) => {
    if (reduce || !ref.current || e.pointerType !== 'mouse') return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
    setHover(false);
  };

  const inner = (
    <>
      {/* Rotating conic border */}
      <span aria-hidden className="absolute inset-0 rounded-full overflow-hidden">
        <span
          className="absolute -inset-[150%] animate-spin-slow"
          style={{
            background:
              'conic-gradient(from 0deg, #FFBE29, #E57200, #8D153A, #00534E, #2E91D6, #FFBE29)',
          }}
        />
      </span>

      {/* Body */}
      <span
        className={cn(
          'relative flex items-center gap-3 rounded-full overflow-hidden font-extrabold uppercase tracking-[0.12em] text-primary-900',
          s.pad,
          s.text
        )}
        style={{ background: 'linear-gradient(120deg, #FFD978 0%, #FFBE29 45%, #F59E0B 100%)' }}
      >
        {/* Shimmer sweep */}
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 w-1/3 animate-shimmer"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.75), transparent)' }}
        />

        <span className="relative flex flex-col items-start leading-none">
          <span>{label}</span>
          {sublabel && (
            <span className="mt-1 text-[10px] sm:text-[11px] font-semibold normal-case tracking-normal text-primary-900/70">
              {sublabel}
            </span>
          )}
        </span>

        {/* Plane badge */}
        <span
          className={cn(
            'relative flex items-center justify-center rounded-full bg-primary-900 text-saffron overflow-hidden shrink-0',
            size === 'lg' ? s.plane : size === 'md' ? 'w-7 h-7 -mr-2' : 'w-6 h-6 -mr-2'
          )}
        >
          <motion.span
            className="absolute"
            animate={
              hover && !reduce
                ? { x: [0, 26, -26, 0], y: [0, -26, 26, 0], opacity: [1, 0, 0, 1] }
                : { x: 0, y: 0, opacity: 1 }
            }
            transition={
              hover && !reduce
                ? { duration: 0.9, times: [0, 0.4, 0.41, 1], ease: 'easeInOut' }
                : { duration: 0.3 }
            }
          >
            <Plane size={s.icon} strokeWidth={2.4} className="rotate-0" />
          </motion.span>
        </span>
      </span>

      {/* Sparkles */}
      {SPARKLES.map((sp, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute pointer-events-none text-saffron text-xs"
          style={{ left: sp.x, top: sp.y }}
          initial={false}
          animate={hover && !reduce ? { scale: [0, 1.2, 0], opacity: [0, 1, 0], rotate: [0, 90] } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.9, delay: sp.d, repeat: hover ? Infinity : 0, repeatDelay: 0.4 }}
        >
          <Sparkle size={10} fill="currentColor" />
        </motion.span>
      ))}
    </>
  );

  const wrapperClass =
    'relative inline-flex p-[2.5px] rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-saffron/60 disabled:opacity-60 disabled:cursor-wait';

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onPointerMove={onMove}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={onLeave}
      whileTap={{ scale: 0.95 }}
      className={cn('relative inline-flex group', className)}
    >
      {/* Pulsing glow */}
      <motion.span
        aria-hidden
        className="absolute -inset-2 rounded-full blur-xl"
        style={{ background: 'radial-gradient(closest-side, rgba(255,190,41,0.65), rgba(229,114,0,0.25), transparent)' }}
        animate={reduce ? undefined : { opacity: hover ? 1 : [0.45, 0.85, 0.45], scale: hover ? 1.12 : [1, 1.06, 1] }}
        transition={{ duration: hover ? 0.3 : 2.4, repeat: hover ? 0 : Infinity, ease: 'easeInOut' }}
      />
      {'href' in rest && rest.href ? (
        <Link href={rest.href} className={wrapperClass}>
          {inner}
        </Link>
      ) : (
        <button
          type={rest.type ?? 'button'}
          disabled={rest.disabled}
          onClick={rest.onClick}
          className={wrapperClass}
        >
          {inner}
        </button>
      )}
    </motion.div>
  );
}
