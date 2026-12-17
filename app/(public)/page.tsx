import type { Metadata } from 'next';
import HeroSection from '@/components/home/HeroSection';
import TripBuilderStrip from '@/components/home/TripBuilderStrip';
import ServicesStrip from '@/components/home/ServicesStrip';
import FeaturedDestinations from '@/components/home/FeaturedDestinations';
import CinematicFades from '@/components/home/CinematicFades';
import RouteMapSection from '@/components/home/RouteMapSection';
import SampleItineraries from '@/components/home/SampleItineraries';
import KandyanTradition from '@/components/culture/KandyanTradition';
import HowItWorksSection from '@/components/home/HowItWorksSection';
import TravelStylesSection from '@/components/home/TravelStylesSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import CtaBanner from '@/components/home/CtaBanner';

export const metadata: Metadata = {
  title: 'Budget Roam | Personalised Sri Lanka Travel',
  description:
    'Custom Sri Lanka itineraries for every budget. Tell us your plans and we build your perfect trip — no booking required, just a free quote.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TripBuilderStrip />
      <ServicesStrip />
      <FeaturedDestinations />
      <CinematicFades />
      <RouteMapSection />
      <SampleItineraries />
      <KandyanTradition />
      <HowItWorksSection />
      <TravelStylesSection />
      <TestimonialsSection />
      <CtaBanner />
    </>
  );
}
