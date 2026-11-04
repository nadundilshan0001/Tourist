import type { Metadata } from 'next';
import HeroSection from '@/components/home/HeroSection';
import ServicesStrip from '@/components/home/ServicesStrip';
import TripBuilderStrip from '@/components/home/TripBuilderStrip';
import HowItWorksSection from '@/components/home/HowItWorksSection';
import FeaturedDestinations from '@/components/home/FeaturedDestinations';
import TravelStylesSection from '@/components/home/TravelStylesSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import CtaBanner from '@/components/home/CtaBanner';

export const metadata: Metadata = {
  title: 'Tourist | Personalised Sri Lanka Travel',
  description:
    'Custom Sri Lanka itineraries for every budget. Tell us your plans and we build your perfect trip — no booking required, just a free quote.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection videoUrl="https://ltoydyxidcoiwokaounc.supabase.co/storage/v1/object/public/media/sri-lanka-hero.mp4" />
      <ServicesStrip />
      <TripBuilderStrip />
      <HowItWorksSection />
      <FeaturedDestinations />
      <TravelStylesSection />
      <TestimonialsSection />
      <CtaBanner />
    </>
  );
}
