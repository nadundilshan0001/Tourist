'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/destinations', label: 'Destinations' },
  { href: '/plans', label: 'Travel Plans' },
  { href: '/testimonials', label: 'Testimonials' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 shadow-sm"
      style={{ backgroundColor: 'var(--color-surface)' }}
    >
      <div className="container-tight flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-baseline gap-0.5">
          <span
            className="text-xl font-bold tracking-tight"
            style={{ color: 'var(--color-primary-900)' }}
          >
            tourist
          </span>
          <span
            className="text-xl font-bold"
            style={{ color: 'var(--color-primary-500)' }}
          >
            .
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold uppercase tracking-wide transition-colors hover:opacity-70"
              style={{ color: 'var(--color-text-primary)', letterSpacing: '0.06em' }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/plan-my-trip"
            className="btn-primary"
            style={{ letterSpacing: '0.04em', fontWeight: 700, fontSize: '0.75rem' }}
          >
            PLAN A TRIP
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg"
          style={{ color: 'var(--color-text-primary)' }}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden border-t border-gray-100 px-4 py-5 flex flex-col gap-5"
          style={{ backgroundColor: 'var(--color-surface)' }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold uppercase tracking-wide"
              style={{ color: 'var(--color-text-primary)' }}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/plan-my-trip"
            className="btn-primary text-center"
            onClick={() => setOpen(false)}
          >
            PLAN A TRIP
          </Link>
        </div>
      )}
    </header>
  );
}
