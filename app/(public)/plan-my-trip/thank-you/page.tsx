import type { Metadata } from 'next';
import Link from 'next/link';
import { Plane } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Request Sent',
};

export default function ThankYouPage() {
  return (
    <div className="section-padding container-tight text-center max-w-xl mx-auto">
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
        style={{ backgroundColor: 'var(--color-primary-100)' }}
      >
        <Plane size={28} className="text-primary-700" />
      </div>
      <h1 className="text-3xl font-bold mb-4" style={{ color: 'var(--color-text-primary)' }}>
        Request received!
      </h1>
      <p className="text-base mb-8" style={{ color: 'var(--color-text-muted)' }}>
        Thank you for reaching out. We&apos;ll review your trip details and send you a custom
        itinerary and quotation within 24–48 hours.
      </p>
      <Link href="/" className="btn-primary">
        Back to home
      </Link>
    </div>
  );
}

