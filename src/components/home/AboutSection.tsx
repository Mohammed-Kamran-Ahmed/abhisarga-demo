"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Ticket, Users, Building2, Trophy, Film } from "lucide-react";
import { FEST_INFO, IMPACT_STATS, StatMetric } from "@/data/fest";
import { MarqueeBanner } from "@/components/ui/MarqueeBanner";
import { Tilt3DCard } from "@/components/cinema/Tilt3DCard";
import { StoryReveal } from "@/components/cinema/StoryReveal";

gsap.registerPlugin(ScrollTrigger);

function renderStatIcon(icon: StatMetric["icon"]) {
  const cls = "h-6 w-6 text-cinema-maroon";
  switch (icon) {
    case "ticket":
      return <Ticket className={cls} />;
    case "crowd":
      return <Users className={cls} />;
    case "campus":
      return <Building2 className={cls} />;
    case "trophy":
      return <Trophy className={cls} />;
    case "reel":
      return <Film className={cls} />;
  }
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".stat-ticket", {
        y: 34,
        rotateX: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".stats-grid",
          start: "top 86%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-28 bg-cinema-dark/20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <StoryReveal variant="curtain">
          <MarqueeBanner
            title="ACT I • ABOUT US & LEGACY"
            subtitle="From an Institute of National Importance to one of South India's most vibrant techno-cultural premieres."
          />
        </StoryReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          <StoryReveal variant="tiltUp" className="lg:col-span-7">
            <Tilt3DCard intensity={7} className="rounded-2xl">
              <div className="parchment-surface rounded-2xl p-6 sm:p-9 border-2 border-marquee-gold/80 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-cinema-maroon px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-parchment-50">
                  <span>{FEST_INFO.instituteShort}</span>
                  <span>•</span>
                  <span>{FEST_INFO.programs}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-cinema-maroon">
                  {FEST_INFO.institute}
                </h3>

                <p className="font-serif text-cinema-ink/90 leading-relaxed text-sm sm:text-base">
                  {FEST_INFO.aboutInstitute}
                </p>

                <div className="border-l-4 border-cinema-maroon pl-4 py-1 bg-cinema-maroon/5 rounded-r-lg">
                  <p className="font-serif text-cinema-ink/95 leading-relaxed text-sm sm:text-base">
                    {FEST_INFO.previousEdition.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <span className="rounded-md bg-cinema-dark text-marquee-amber px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider">
                    {FEST_INFO.crewCount} Student Organizers
                  </span>
                  <span className="rounded-md bg-cinema-maroon text-parchment-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider">
                    3 Days • Tech + Culture + Pro-Shows
                  </span>
                </div>
              </div>
            </Tilt3DCard>
          </StoryReveal>

          <StoryReveal variant="reel" className="lg:col-span-5">
            <Tilt3DCard intensity={12} className="rounded-2xl">
              <div className="relative rounded-2xl overflow-hidden border-2 border-marquee-gold/75 bg-cinema-velvet/90 p-3 shadow-[0_25px_60px_rgba(0,0,0,0.7)]">
                <div className="relative overflow-hidden rounded-xl border border-marquee-gold/40 bg-cinema-dark">
                  <img
                    src="/images/iiit-sricity-real.jpg"
                    alt="IIIT Sri City Campus Academic Block"
                    className="w-full h-56 sm:h-64 object-cover"
                  />
                  <img
                    src="/images/iiit-logo.png"
                    alt="IIIT Sri City Crest"
                    className="absolute top-2.5 right-2.5 h-11 w-11 rounded-full bg-parchment-50/95 p-0.5 shadow-lg border border-marquee-gold"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-2 text-xs text-parchment-200">
                  <span className="font-semibold text-marquee-amber">
                    IIIT Sri City Campus
                  </span>
                  <span className="text-parchment-300/80">
                    50 km North of Chennai
                  </span>
                </div>
              </div>
            </Tilt3DCard>
          </StoryReveal>
        </div>

        <div className="text-center mb-8">
          <span className="font-poster tracking-[0.28em] text-sm uppercase text-marquee-amber drop-shadow">
            ★ Box Office Reach &amp; Impact (Abhisarga &apos;26 Benchmark) ★
          </span>
        </div>

        <div className="stats-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {IMPACT_STATS.map((stat) => (
            <Tilt3DCard key={stat.id} intensity={14} className="stat-ticket rounded-xl">
              <div className="ticket-notch parchment-surface rounded-xl px-5 py-6 border-2 border-cinema-maroon/65 text-center flex flex-col items-center justify-center h-full">
                <div className="mb-3 h-12 w-12 rounded-full bg-marquee-gold/25 border border-cinema-maroon/30 flex items-center justify-center">
                  {renderStatIcon(stat.icon)}
                </div>
                <p className="font-poster text-4xl tracking-wide text-cinema-maroon">
                  {stat.value}
                </p>
                <p className="font-display text-sm font-extrabold uppercase tracking-wider text-cinema-dark mt-1">
                  {stat.label}
                </p>
                <p className="text-[11px] font-medium text-cinema-sepia/80 mt-0.5">
                  {stat.subtitle}
                </p>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
}
