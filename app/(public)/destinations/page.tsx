import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Destinations',
  description: 'Explore Sri Lanka\'s most beautiful destinations — from Sigiriya to the South Coast.',
};

export default function DestinationsPage() {
  return (
    <div className="section-padding container-tight">
      <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--color-text-primary)' }}>
        Destinations worth the journey
      </h1>
      <p style={{ color: 'var(--color-text-muted)' }}>
        Inspiration for personalised Sri Lankan itineraries. — Coming soon.
      </p>
    </div>
  );
}

