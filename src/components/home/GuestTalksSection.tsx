"use client";

import React from "react";
import { GUEST_SPEAKERS } from "@/data/fest";
import { MarqueeBanner } from "@/components/ui/MarqueeBanner";
import { Tilt3DCard } from "@/components/cinema/Tilt3DCard";
import { StoryReveal } from "@/components/cinema/StoryReveal";
import { Mic2 } from "lucide-react";

export function GuestTalksSection() {
  return (
    <section
      id="talks"
      className="relative py-28 bg-[#180B0A]/20 border-t border-marquee-gold/25"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <StoryReveal variant="curtain">
          <MarqueeBanner
            title="ACT IV • LAST EDITION GUEST TALKS"
            subtitle="Visionaries from IISER Tirupati, ISRO SHAR, Station S, Tabhi Middle East & academia who graced Abhisarga '26."
          />
        </StoryReveal>

        <StoryReveal variant="tiltUp">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {GUEST_SPEAKERS.map((speaker) => (
              <Tilt3DCard key={speaker.id} intensity={13} className="rounded-2xl h-full">
                <div className="h-full rounded-2xl parchment-surface border-2 border-marquee-gold/80 p-5 text-center flex flex-col items-center shadow-xl">
                  <div className="relative h-24 w-24 rounded-full overflow-hidden border-[3px] border-cinema-maroon shadow-[0_0_0_3px_#E5B44B] mb-4 bg-cinema-dark">
                    <img
                      src={speaker.image}
                      alt={speaker.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-cinema-maroon leading-snug">
                    {speaker.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-cinema-dark/90">
                    {speaker.role}
                  </p>
                  <div className="mt-3 pt-3 border-t border-cinema-maroon/20 w-full flex items-center justify-center gap-1.5 text-[11px] font-serif text-cinema-sepia">
                    <Mic2 className="h-3.5 w-3.5 text-cinema-maroon shrink-0" />
                    <span>{speaker.topic}</span>
                  </div>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </StoryReveal>
      </div>
    </section>
  );
}
