'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from '@/components/ui/SiteImage';
import { creditFor } from '@/lib/photo-credits';

const DANCERS = '/images/culture/perahera-dancers.jpg';
const MASKS = '/images/culture/raksha-masks.jpg';

const DANCE_FACTS = [
  { value: '18', label: 'Vannams', desc: 'Classical dance pieces, each inspired by an animal or story — the elephant, peacock, eagle and more.' },
  { value: '64', label: 'Ornaments', desc: 'Adorn the sacred Ves costume, worn only by dancers who have been ritually initiated.' },
  { value: 'Esala', label: 'Perahera', desc: 'Every July–August, Kandy’s great procession of dancers, drummers and elephants fills the streets.' },
];

const MASK_TYPES = [
  { name: 'Raksha', desc: 'Fierce demon masks of festivals and the Raksha dance — the cobra-crowned Naga Raksha and the bird-like Gurulu Raksha.' },
  { name: 'Sanni', desc: 'Eighteen masks of the Sanni Yakuma, a night-long healing ritual where each mask embodies an illness to be driven out.' },
  { name: 'Kolam', desc: 'Kings, villagers and comic characters of the Kolam, a masked folk drama of the southern coast.' },
];

function Credit({ src, prefix }: { src: string; prefix: string }) {
  const c = creditFor(src);
  if (!c) return null;
  return (
    <a href={c.source} target="_blank" rel="noopener noreferrer" className="hover:underline">
      {prefix} {c.author} · {c.license}
    </a>
  );
}

export default function KandyanTradition() {
  return (
    <section
      className="relative overflow-hidden text-white"
      style={{ background: 'radial-gradient(120% 90% at 20% 0%, #4A0C22 0%, #3D0818 40%, #1E0710 100%)' }}
      aria-labelledby="kandyan-title"
    >
      <div className="container-wide relative py-20 md:py-28">
        {/* ── Kandyan dance ─────────────────────────────────────────────── */}
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          {/* Photo: Kandyan dancers in the Esala Perahera */}
          <motion.figure
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
              <Image
                src={DANCERS}
                alt="Kandyan dancers in traditional costume performing in the night procession of the Esala Perahera in Kandy, lit by a fire torch"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-white/50">
              <span className="text-sm text-white/75">Kandyan dancers in the Esala Perahera, Kandy</span>
              <span className="text-[11px]">
                <Credit src={DANCERS} prefix="Photo:" />
              </span>
            </figcaption>
          </motion.figure>

          {/* Story */}
          <div>
            <p className="eyebrow mb-4 text-saffron">
              <span className="h-px w-8 bg-saffron" /> Living tradition
            </p>
            <h2 id="kandyan-title" className="font-display mb-5 text-4xl font-bold leading-[1.05] md:text-5xl">
              The rhythm of the <span className="italic text-gold">Kandyan dance</span>
            </h2>
            <p className="mb-8 max-w-xl leading-relaxed text-white/75">
              Born from the ancient Kohomba Kankariya ritual of the hill kingdom, the Kandyan dance is Sri Lanka’s
              national dance — leaps, spins and the thunder of the <em>geta bera</em> drum, performed in a shimmering
              silver headdress called the <em>ves thattuwa</em>.
            </p>

            <dl className="divide-y divide-white/10 border-y border-white/10">
              {DANCE_FACTS.map((f) => (
                <div key={f.label} className="grid grid-cols-[6.5rem_1fr] gap-4 py-4">
                  <dt>
                    <span className="block font-display text-2xl font-bold leading-none text-gold">{f.value}</span>
                    <span className="mt-1 block text-[11px] font-bold uppercase tracking-widest text-white/60">
                      {f.label}
                    </span>
                  </dt>
                  <dd className="text-sm leading-relaxed text-white/70">{f.desc}</dd>
                </div>
              ))}
            </dl>

            <Link
              href="/plan-my-trip?places=kandy&interests=culture"
              className="group mt-8 inline-flex items-center gap-2 border-b border-gold/60 pb-1 text-sm font-semibold text-gold transition-colors hover:text-white"
            >
              Add a Kandyan dance evening to my trip
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* ── Ves muhunu (traditional masks) ────────────────────────────── */}
        <div className="mt-24 grid items-center gap-12 border-t border-white/10 pt-20 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div className="lg:order-1">
            <p className="eyebrow mb-4 text-saffron">
              <span className="h-px w-8 bg-saffron" /> Ves muhunu · Traditional masks
            </p>
            <h3 className="font-display mb-5 text-3xl font-bold leading-[1.1] md:text-4xl">
              Faces carved from <span className="italic text-gold">kaduru</span> wood
            </h3>
            <p className="mb-8 max-w-xl leading-relaxed text-white/75">
              For centuries, Sri Lankan carvers have shaped light kaduru wood into masks for ritual, healing and
              theatre. Each is painted by hand, and the craft still thrives in Ambalangoda on the south coast.
            </p>
            <ul className="space-y-4">
              {MASK_TYPES.map((m) => (
                <li key={m.name} className="flex gap-4">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                  <p className="text-sm leading-relaxed text-white/70">
                    <span className="font-semibold text-white">{m.name} masks — </span>
                    {m.desc}
                  </p>
                </li>
              ))}
            </ul>
            <Link
              href="/plan-my-trip?places=south-coast&interests=culture"
              className="group mt-8 inline-flex items-center gap-2 border-b border-gold/60 pb-1 text-sm font-semibold text-gold transition-colors hover:text-white"
            >
              Visit the mask carvers of Ambalangoda
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <motion.figure
            className="lg:order-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative aspect-[5/3] overflow-hidden rounded-2xl ring-1 ring-white/10">
              <Image
                src={MASKS}
                alt="Six hand-painted traditional Sri Lankan Raksha masks, several crowned with carved cobras"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-white/50">
              <span className="text-sm text-white/75">Hand-painted Raksha masks</span>
              <span className="text-[11px]">
                <Credit src={MASKS} prefix="Photo:" />
              </span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
