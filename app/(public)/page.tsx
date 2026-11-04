import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Home',
  description:
    'Personalised Sri Lanka travel plans for every budget. No booking needed — get a free custom quote today.',
};

export default function HomePage() {
  return (
    <div className="bg-background">
      {/* TODO: Hero section */}
      <section className="section-padding container-tight text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-text-primary mb-4">
          Explore more. Spend smarter.
        </h1>
        <p className="text-lg text-text-muted mb-8 max-w-2xl mx-auto">
          Personalised journeys for every budget. Tell us your plans and we build
          your perfect Sri Lanka trip.
        </p>
        <a href="/plan-my-trip" className="btn-primary text-base px-8 py-4">
          Plan my Sri Lanka trip
        </a>
      </section>
      {/* TODO: Three-step process, Featured destinations, Travel plans, Testimonials, CTA banner */}
    </div>
  );
}

