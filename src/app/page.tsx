"use client";

import React from "react";
import dynamic from "next/dynamic";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { SponsorMarqueeSection } from "@/components/home/SponsorMarqueeSection";
import { EventsTimelineSection } from "@/components/home/EventsTimelineSection";
import { GuestTalksSection } from "@/components/home/GuestTalksSection";
import { FeaturedPhotosPinboard } from "@/components/home/FeaturedPhotosPinboard";
import { FaqSection } from "@/components/home/FaqSection";
import { FilmStripDivider } from "@/components/ui/FilmStripDivider";
import { CinemaIntroOverlay } from "@/components/cinema/CinemaIntroOverlay";
import { FilmScrollRail } from "@/components/cinema/FilmScrollRail";
import { CinemaHUD } from "@/components/cinema/CinemaHUD";

const CinemaWorldCanvas = dynamic(
  () =>
    import("@/components/three/CinemaWorldCanvas").then(
      (mod) => mod.CinemaWorldCanvas
    ),
  { ssr: false }
);

export default function HomePage() {
  return (
    <div className="relative">
      {/* Persistent Full-Viewport Scroll & Mouse-Driven 3D Cinema World */}
      <CinemaWorldCanvas />

      {/* Opening Curtain + 35mm Countdown */}
      <CinemaIntroOverlay />

      {/* Scrolling 35mm Film Sprocket Rails & Story Chapter HUD */}
      <FilmScrollRail />

      {/* Projectionist 3D Controls & 70mm Letterbox Framing */}
      <CinemaHUD />

      {/* Foreground Story Chapters floating over the 3D Theatre World */}
      <div className="relative z-10">
        <HeroSection />
        <FilmStripDivider label="ACT I • THE SCRIPT & THE EMPIRE (IIIT SRI CITY)" />
        <AboutSection />
        <FilmStripDivider label="ACT II • STUDIO PATRONS & PREVIOUS SPONSORS" />
        <SponsorMarqueeSection />
        <FilmStripDivider label="ACT III • DOUBLE FEATURE (TECH & NON-TECH)" />
        <EventsTimelineSection />
        <FilmStripDivider label="ACT IV • INTERVAL & GUEST LEGENDS" />
        <GuestTalksSection />
        <FilmStripDivider label="DIRECTOR'S CUT • FEATURED PHOTOS PINBOARD" />
        <FeaturedPhotosPinboard />
        <FilmStripDivider label="FINALE • BOX OFFICE FAQ & CREDITS" />
        <FaqSection />
      </div>
    </div>
  );
}
