// Placeholder layout components — will be fleshed out in subsequent phases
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
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-sm shadow-sm">
      <div className="container-tight flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="text-primary-700 font-bold text-xl tracking-tight">
          Tourist
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-primary hover:text-primary-700 transition"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/plan-my-trip" className="btn-primary">
            Plan a Trip
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg text-text-primary"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-surface px-4 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-primary"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/plan-my-trip" className="btn-primary w-full text-center" onClick={() => setOpen(false)}>
            Plan a Trip
          </Link>
        </div>
      )}
    </header>
  );
}
