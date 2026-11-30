'use client';

import { useRef, useState } from 'react';
import Image from '@/components/ui/SiteImage';
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { CINEMATIC_SCENES, type MediaScene } from '@/lib/data/media';

/**
 * Scroll-driven film reel: the section pins to the viewport while each scene
 * (video or photo) cross-fades into the next as the visitor scrolls.
 */
export default function CinematicFades() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [active, setActive] = useState(0);
  const n = CINEMATIC_SCENES.length;

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setActive(Math.min(n - 1, Math.max(0, Math.floor(v * n))));
  });

  return (
    <section ref={ref} className="relative bg-primary-950" style={{ height: `${n * 90 + 10}vh` }} aria-label="Sri Lanka in motion">
      <div className="sticky top-0 h-[100svh] overflow-hidden grain">
        {CINEMATIC_SCENES.map((scene, i) => (
          <SceneLayer key={scene.place} scene={scene} index={i} total={n} progress={scrollYProgress} />
        ))}

        {/* Top label */}
        <div className="absolute top-24 left-0 right-0 z-10">
          <div className="container-wide flex items-center justify-between">
            <p className="eyebrow text-saffron">
              <span className="h-px w-8 bg-saffron" /> Sri Lanka in motion
            </p>
            <p className="font-display text-white/70 text-sm tabular-nums">
              <span className="text-white text-2xl">{String(active + 1).padStart(2, '0')}</span> / {String(n).padStart(2, '0')}
            </p>
          </div>
        </div>

        {/* Side progress */}
        <div className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-10 hidden md:flex flex-col gap-4">
          {CINEMATIC_SCENES.map((s, i) => (
            <div key={s.place} className="flex items-center justify-end gap-3">
              <span
                className={`text-xs font-semibold uppercase tracking-widest transition-all duration-500 ${
                  i === active ? 'text-white opacity-100' : 'text-white/40 opacity-0 lg:opacity-100'
                }`}
              >
                {s.place}
              </span>
              <span
                className={`block rounded-full transition-all duration-500 ${
                  i === active ? 'w-3 h-3 bg-saffron shadow-[0_0_12px_#FFBE29]' : 'w-2 h-2 bg-white/40'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Bottom progress bar */}
        <motion.div
          className="absolute bottom-0 left-0 h-1 z-10 origin-left w-full"
          style={{ scaleX: scrollYProgress, background: 'linear-gradient(90deg,#FFBE29,#E57200,#8D153A)' }}
        />
      </div>
    </section>
  );
}

/**
 * Clamp input offsets into [0, 1], interpolating outputs at the clamp points,
 * and drop any offset that doesn't strictly increase.
 */
function clampRange(input: number[], output: number[]): [number[], number[]] {
  const at = (x: number) => {
    for (let i = 0; i < input.length - 1; i++) {
      if (x >= input[i] && x <= input[i + 1]) {
        const t = (x - input[i]) / (input[i + 1] - input[i] || 1);
        return output[i] + t * (output[i + 1] - output[i]);
      }
    }
    return x < input[0] ? output[0] : output[output.length - 1];
  };
  const inp: number[] = [];
  const out: number[] = [];
  const push = (x: number, y: number) => {
    if (!inp.length || x > inp[inp.length - 1]) {
      inp.push(x);
      out.push(y);
    }
  };
  push(Math.max(0, input[0]), at(Math.max(0, input[0])));
  input.forEach((x, i) => x > 0 && x < 1 && push(x, output[i]));
  push(Math.min(1, input[input.length - 1]), at(Math.min(1, input[input.length - 1])));
  return [inp, out];
}

function SceneLayer({
  scene,
  index,
  total,
  progress,
}: {
  scene: MediaScene;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const seg = 1 / total;
  const start = index * seg;
  const end = start + seg;
  const fade = seg * 0.35;
  const isFirst = index === 0;
  const isLast = index === total - 1;

  // Ranges must stay inside [0, 1] and strictly increase: framer accelerates
  // scroll-linked opacity via the Web Animations API, which rejects anything else.
  const opacity = useTransform(
    progress,
    ...clampRange([start - fade, start + fade * 0.4, end - fade * 0.4, end + fade], [isFirst ? 1 : 0, 1, 1, isLast ? 1 : 0])
  );
  const scale = useTransform(progress, ...clampRange([start - fade, end + fade], [1.18, 1]));
  const textY = useTransform(progress, ...clampRange([start - fade, start + fade, end - fade, end + fade], [80, 0, 0, -80]));
  const textOpacity = useTransform(
    progress,
    ...clampRange([start, start + fade, end - fade, end], [isFirst ? 1 : 0, 1, 1, isLast ? 1 : 0])
  );
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <motion.div className="absolute inset-0" style={{ opacity }}>
      <motion.div className="absolute inset-0" style={{ scale }}>
        <Image src={scene.image} alt={`${scene.place}, Sri Lanka`} fill sizes="100vw" className="object-cover" />
        {scene.video && !videoFailed && (
          <motion.video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover"
            animate={{ opacity: videoReady ? 1 : 0 }}
            transition={{ duration: 1.5 }}
            onPlaying={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
          >
            <source src={scene.video} type="video/mp4" onError={() => setVideoFailed(true)} />
          </motion.video>
        )}
      </motion.div>
      <div className="absolute inset-0 bg-linear-to-t from-primary-950 via-primary-950/30 to-primary-950/50" />
      <div className="absolute inset-0 bg-linear-to-r from-primary-950/70 via-transparent to-transparent" />

      <motion.div className="absolute inset-x-0 bottom-20 md:bottom-28" style={{ y: textY, opacity: textOpacity }}>
        <div className="container-wide">
          <p className="font-display italic text-saffron text-lg md:text-xl mb-3">{scene.place}</p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-[1.05] max-w-4xl">
            {scene.title}
          </h2>
          <p className="mt-5 text-white/80 text-base md:text-lg max-w-xl">{scene.caption}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
