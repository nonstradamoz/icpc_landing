import React from "react";
import { CampusProvider } from "@/context/CampusContext";
import { CampusGate } from "@/components/ui/CampusGate";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { Header } from "@/components/sections/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { HighlightsSection } from "@/components/sections/HighlightsSection";
import { ScheduleSection } from "@/components/sections/ScheduleSection";
import { VenueSection } from "@/components/sections/VenueSection";
import { SponsorsSection } from "@/components/sections/SponsorsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <CampusProvider>
      <LoadingScreen />
      <Header />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <CampusGate>
          <AboutSection />
          <HighlightsSection />
          <ScheduleSection />
          <VenueSection />
          <SponsorsSection />
          <FaqSection />
        </CampusGate>
      </main>
      <CampusGate>
        <Footer />
      </CampusGate>
    </CampusProvider>
  );
}
