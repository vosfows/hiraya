import React from "react";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { SceneryStage } from "@/components/scenery/SceneryStage";
import { Preloader } from "@/components/Preloader";
import { Navigation } from "@/components/Navigation";
import { TimeIndicator } from "@/components/TimeIndicator";
import { SceneryNavigator } from "@/components/SceneryNavigator";
import { AmbientSound } from "@/components/AmbientSound";
import { CustomCursor } from "@/components/CustomCursor";
import { HeroSection } from "@/components/sections/HeroSection";
import { StorySection } from "@/components/sections/StorySection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { MenuSection } from "@/components/sections/MenuSection";
import { HarvestSection } from "@/components/sections/HarvestSection";
import { GoldenHourSection } from "@/components/sections/GoldenHourSection";
import { SunsetToEveningSection } from "@/components/sections/SunsetToEveningSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { ReservationSection } from "@/components/sections/ReservationSection";
import { FooterSection } from "@/components/sections/FooterSection";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <Preloader />
      <CustomCursor />

      {/* Persistent full-viewport Banaue scenery transitioning 5:30 AM -> 7:30 PM */}
      <SceneryStage />

      {/* Fixed interface chrome */}
      <Navigation />
      <TimeIndicator />
      <SceneryNavigator />
      <AmbientSound />

      {/* Scroll-driven editorial narrative */}
      <main id="main-content" className="relative z-10">
        <HeroSection />
        <StorySection />
        <ExperienceSection />
        <MenuSection />
        <HarvestSection />
        <GoldenHourSection />
        <SunsetToEveningSection />
        <GallerySection />
        <ReservationSection />
      </main>

      <FooterSection />
    </SmoothScrollProvider>
  );
}
