import Link from 'next/link';

export default function Footer() {
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '94771234567';

  return (
    <footer className="bg-primary-900 text-white mt-auto">
      <div className="container-tight py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <p className="text-xl font-bold mb-2">Tourist</p>
          <p className="text-sm text-primary-200 leading-relaxed">
            Custom Sri Lanka itineraries for every budget. No booking, no commitment —
            just a free, personalised quote.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-300 mb-3">
            Explore
          </p>
          <ul className="space-y-2 text-sm text-primary-200">
            {[
              ['/destinations', 'Destinations'],
              ['/plans', 'Travel Plans'],
              ['/testimonials', 'Testimonials'],
              ['/plan-my-trip', 'Plan My Trip'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:text-white transition">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-300 mb-3">
            Contact
          </p>
          <ul className="space-y-2 text-sm text-primary-200">
            <li>
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                WhatsApp Us
              </a>
            </li>
            <li>
              <a href="mailto:hello@tourist.lk" className="hover:text-white transition">
                hello@tourist.lk
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-800">
        <div className="container-tight py-4 text-xs text-primary-300 flex flex-col sm:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} Tourist. All rights reserved.</span>
          <Link href="/privacy" className="hover:text-white transition">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}

