import React from "react";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { Header } from "@/components/sections/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { HighlightsSection } from "@/components/sections/HighlightsSection";
import { ScheduleSection } from "@/components/sections/ScheduleSection";
import { VenueSection } from "@/components/sections/VenueSection";
import { SponsorsSection } from "@/components/sections/SponsorsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { FaqSection } from "@/components/sections/FaqSection";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <LoadingScreen />
      <Header />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <HighlightsSection />
        <ScheduleSection />
        <VenueSection />
        <SponsorsSection />
        <GallerySection />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
