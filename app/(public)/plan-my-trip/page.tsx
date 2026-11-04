import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Plan My Trip',
  description: 'Tell us your plans and we\'ll build a free custom Sri Lanka itinerary for you.',
};

export default function PlanMyTripPage() {
  return (
    <div className="section-padding container-tight">
      <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--color-text-primary)' }}>
        Plan your Sri Lankan escape
      </h1>
      <p style={{ color: 'var(--color-text-muted)' }}>
        Enquiry form — Coming soon.
      </p>
    </div>
  );
}

