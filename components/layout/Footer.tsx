import Link from 'next/link';
import { Mail, MessageCircle } from 'lucide-react';
import { POPULAR_PLACES } from '@/lib/data/destinations';

const explore = [
  { href: '/destinations', label: 'Destinations' },
  { href: '/plans', label: 'Sample itineraries' },
  { href: '/#route-map', label: 'Route planner' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/plan-my-trip', label: 'Plan my trip' },
];

/** "94771234567" → "+94 77 123 4567" (falls back to +digits for other formats) */
function formatPhone(digits: string) {
  if (/^94\d{9}$/.test(digits)) return `+94 ${digits.slice(2, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
  return `+${digits}`;
}

const EMAIL = 'hello@tourist.lk';

export default function Footer() {
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '94771234567';
  const year = new Date().getFullYear();

  const heading = 'mb-4 text-xs font-bold uppercase tracking-[0.18em] text-white/50';
  const link = 'text-sm text-white/75 transition-colors hover:text-saffron';

  return (
    <footer className="mt-auto border-t border-white/10 bg-primary-950 text-white">
      <div className="container-wide grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr] lg:gap-12">
        {/* Brand */}
        <div>
          <Link href="/" aria-label="Budget Roam home" className="mb-4 inline-flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-saffron to-lanka-orange text-primary-900 shadow-md">
              <span className="font-display text-lg font-bold leading-none">B</span>
            </span>
            <span className="text-xl font-bold tracking-tight">
              Budget<span className="text-saffron">Roam</span>
            </span>
          </Link>
          <p className="mb-6 max-w-xs text-sm leading-relaxed text-white/65">
            Custom Sri Lanka itineraries for every budget. No booking, no commitment — just a free, personalised
            quote from our local team.
          </p>
          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1ebe5b]"
          >
            <MessageCircle size={16} /> Chat on WhatsApp
          </a>
        </div>

        {/* Explore */}
        <nav aria-label="Explore">
          <p className={heading}>Explore</p>
          <ul className="space-y-2.5">
            {explore.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={link}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Destinations */}
        <nav aria-label="Popular destinations">
          <p className={heading}>Popular destinations</p>
          <ul className="space-y-2.5">
            {POPULAR_PLACES.map((p) => (
              <li key={p.slug}>
                <Link href={`/destinations/${p.slug}`} className={link}>
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <p className={heading}>Contact</p>
          <ul className="space-y-4">
            <li>
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-saffron">
                  <MessageCircle size={16} />
                </span>
                <span>
                  <span className="block text-xs text-white/50">WhatsApp</span>
                  <span className="block text-sm text-white/85 transition-colors group-hover:text-saffron">
                    {formatPhone(whatsapp)}
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="group flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-saffron">
                  <Mail size={16} />
                </span>
                <span>
                  <span className="block text-xs text-white/50">Email</span>
                  <span className="block text-sm text-white/85 transition-colors group-hover:text-saffron">{EMAIL}</span>
                </span>
              </a>
            </li>
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-white/50">We reply to every enquiry within 24–48 hours.</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-wide flex flex-col gap-2 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} Budget Roam. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="/credits" className="transition-colors hover:text-white">
              Photo credits
            </Link>
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
