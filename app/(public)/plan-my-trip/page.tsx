import type { Metadata } from 'next';
import { Suspense } from 'react';
import PlanTripWizard from '@/components/plan/PlanTripWizard';

export const metadata: Metadata = {
  title: 'Plan My Trip',
  description: 'Tell us your plans and we\'ll build a free custom Sri Lanka itinerary for you.',
};

export default function PlanMyTripPage() {
  return (
    <div className="relative overflow-hidden bg-sand min-h-screen">
      <div aria-hidden className="absolute -top-40 -right-40 w-[36rem] h-[36rem] rounded-full bg-saffron/20 blur-3xl" />
      <div aria-hidden className="absolute top-96 -left-40 w-[30rem] h-[30rem] rounded-full bg-primary-300/25 blur-3xl" />

      <div className="container-wide relative pt-12 md:pt-16 pb-24">
        <div className="max-w-2xl mb-10">
          <p className="eyebrow text-lanka-orange mb-3">
            <span className="h-px w-8 bg-lanka-orange" /> Free custom itinerary
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-primary-900 leading-[1.05] mb-4">
            Plan your <span className="italic text-lanka-orange">Sri Lankan</span> escape
          </h1>
          <p className="text-text-muted text-lg">
            Five quick steps. No payment, no commitment — just a day-by-day plan and an honest quote from our local team.
          </p>
        </div>

        <Suspense fallback={<div className="h-[560px] rounded-[2rem] bg-white/60 animate-pulse" />}>
          <PlanTripWizard />
        </Suspense>
      </div>
    </div>
  );
}
