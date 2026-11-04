'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import React from 'react';

// Single element fade up as it enters viewport
export function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.6,
  yOffset = 24,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
} & HTMLMotionProps<'div'>) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// Container that staggers its direct children
export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.12,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
} & HTMLMotionProps<'div'>) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// Child item to be used inside StaggerContainer
export function StaggerItem({
  children,
  className,
  yOffset = 24,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  yOffset?: number;
} & HTMLMotionProps<'div'>) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: yOffset },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

