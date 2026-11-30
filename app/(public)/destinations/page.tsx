import type { Metadata } from 'next';
import DestinationExplorer from '@/components/destinations/DestinationExplorer';

export const metadata: Metadata = {
  title: 'Destinations',
  description: 'Explore Sri Lanka\'s most beautiful destinations — from Sigiriya to the South Coast — and build your route on the map.',
};

export default function DestinationsPage() {
  return (
    <div className="bg-sand">
      <div className="container-wide pt-12 md:pt-16 pb-24">
        <p className="eyebrow text-lanka-orange mb-3">
          <span className="h-px w-8 bg-lanka-orange" /> Explore the island
        </p>
        <h1 className="font-display text-4xl md:text-6xl font-bold text-primary-900 leading-[1.05] mb-4 max-w-3xl">
          Destinations worth <span className="italic text-lanka-orange">the journey</span>
        </h1>
        <p className="text-text-muted text-lg max-w-2xl mb-12">
          Ancient capitals, cloud forests, leopard country and surf towns — add places to your trip and watch the
          route draw itself on the map.
        </p>
        <DestinationExplorer />
      </div>
    </div>
  );
}
