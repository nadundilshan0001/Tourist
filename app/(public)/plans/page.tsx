import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Travel Plans',
  description: 'Browse Sri Lanka travel plans for backpackers, couples, families, groups and premium travellers.',
};

export default function PlansPage() {
  return (
    <div className="section-padding container-tight">
      <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--color-text-primary)' }}>
        Holidays for every traveller
      </h1>
      <p style={{ color: 'var(--color-text-muted)' }}>
        Browse our curated travel plans. — Coming soon.
      </p>
    </div>
  );
}

