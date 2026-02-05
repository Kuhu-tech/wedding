"use client";

import {
  HeroSection,
  OurStorySection,
  GallerySection,
  EventsSection,
  RsvpSection,
  WishesSection,
} from "@/components/wedding";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-50 via-amber-50/30 to-stone-50">
      <HeroSection />
      <OurStorySection />
      <GallerySection />
      <EventsSection />
      <RsvpSection />
      <WishesSection />
    </main>
  );
}
