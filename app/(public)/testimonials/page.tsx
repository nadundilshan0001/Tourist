import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Testimonials',
  description: 'Read real reviews from travellers who explored Sri Lanka with Budget Roam.',
};

export default function TestimonialsPage() {
  return (
    <div className="section-padding container-tight">
      <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--color-text-primary)' }}>
        What travellers say
      </h1>
      <p style={{ color: 'var(--color-text-muted)' }}>
        Reviews and feedback from our travellers. — Coming soon.
      </p>
    </div>
  );
}

