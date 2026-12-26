"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Clapperboard,
  Ticket,
  Cpu,
  ArrowRight,
  ChevronDown,
  FileDown,
  Film,
} from "lucide-react";
import { FEST_INFO } from "@/data/fest";
import { Tilt3DCard } from "@/components/cinema/Tilt3DCard";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen pt-28 pb-20 overflow-hidden flex items-center"
    >
      {/* Open right/center vignette so the 3D Projector, Screen & Mascot shine clearly */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_70%_42%,transparent_18%,rgba(22,11,9,0.42)_65%,rgba(22,11,9,0.8)_98%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 film-grain-overlay" />

      <motion.div
        style={{ y: contentY, scale: contentScale, opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-6">
            <div className="hero-stagger inline-flex items-center gap-3 rounded-full bg-cinema-maroon/85 backdrop-blur-md border border-marquee-gold/60 pl-2 pr-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-marquee-amber shadow-[0_0_24px_rgba(229,180,75,0.3)]">
              <img
                src="/images/iiit-logo.png"
                alt="IIIT Sri City Logo"
                className="h-6 w-6 rounded-full object-cover bg-parchment-50 p-0.5"
              />
              <Clapperboard className="h-3.5 w-3.5" />
              <span>{FEST_INFO.instituteShort} Presents • Full 3D Story</span>
            </div>

            <div className="hero-stagger space-y-2">
              <p className="font-poster tracking-[0.32em] text-sm sm:text-base text-parchment-100 uppercase drop-shadow">
                ★ Annual Techno-Cultural Fest ★
              </p>
              <h1 className="font-display text-5xl sm:text-7xl xl:text-8xl font-black tracking-tight text-parchment-50 leading-[0.95] drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)]">
                ABHISARGA{" "}
                <span className="block sm:inline text-transparent bg-clip-text bg-gradient-to-r from-marquee-amber via-marquee-glow to-marquee-gold">
                  2027
                </span>
              </h1>
            </div>

            {/* 3D Tilting Marquee Ticket Plate */}
            <div className="hero-stagger">
              <Tilt3DCard intensity={12} className="inline-block rounded-xl">
                <div className="inline-flex flex-wrap items-center gap-4 rounded-xl marquee-frame px-5 py-3.5 backdrop-blur-md">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.25em] text-marquee-glow">
                      Theme Feature
                    </span>
                    <span className="font-display text-lg sm:text-xl font-bold text-parchment-50">
                      {FEST_INFO.theme}
                    </span>
                  </div>
                  <span className="hidden sm:block h-8 w-[1px] bg-marquee-gold/40" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.25em] text-marquee-glow">
                      Premiere Dates
                    </span>
                    <span className="font-poster text-xl tracking-wider text-marquee-amber">
                      {FEST_INFO.dates}
                    </span>
                  </div>
                </div>
              </Tilt3DCard>
            </div>

            <p className="hero-stagger max-w-xl font-serif text-base sm:text-lg text-parchment-100/95 leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              {FEST_INFO.aboutFest}
            </p>

            <div className="hero-stagger flex flex-wrap gap-3 pt-2">
              <Link
                href="/#events"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-marquee-gold to-marquee-amber px-5 py-3.5 text-sm font-extrabold uppercase tracking-wider text-cinema-dark shadow-[0_0_26px_rgba(245,196,81,0.45)] hover:brightness-110 transition"
              >
                <Ticket className="h-4 w-4" />
                Explore Showtimes
              </Link>
              <Link
                href="/hackathon"
                className="inline-flex items-center gap-2 rounded-lg bg-cinema-maroon/85 backdrop-blur-md border border-marquee-gold/60 px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-parchment-50 hover:bg-cinema-crimson transition"
              >
                <Cpu className="h-4 w-4 text-marquee-amber" />
                Hackathons
              </Link>
              <Link
                href="/sponsors"
                className="inline-flex items-center gap-1.5 rounded-lg border border-parchment-200/40 bg-cinema-dark/70 backdrop-blur-md px-4 py-3.5 text-sm font-semibold text-parchment-100 hover:border-marquee-gold hover:text-marquee-amber transition"
              >
                Sponsors
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="/brochure/Abhisarga-2027-Sponsorship-Brochure.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-marquee-gold/45 bg-cinema-velvet/75 backdrop-blur-md px-4 py-3.5 text-sm font-semibold text-marquee-amber hover:bg-cinema-maroon transition"
              >
                <FileDown className="h-4 w-4" />
                Brochure PDF
              </a>
            </div>
          </div>

          {/* Right-Bottom 3D Mascot & Live Retro Reel Viewfinder (leaves upper-right open for 3D Projector) */}
          <div className="hero-stagger lg:col-span-5 flex justify-start lg:justify-end">
            <Tilt3DCard intensity={13} className="relative w-full max-w-sm rounded-2xl">
              {/* Mascot Phoenix perched dynamically at top-right */}
              <img
                src="/images/mascot-phoenix.png"
                alt="Abhisarga 2027 Phoenix Cinema Mascot"
                className="pointer-events-none absolute -top-14 -right-6 z-30 h-32 w-32 sm:h-36 sm:w-36 object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.85)]"
              />

              <div className="rounded-2xl marquee-frame p-3 backdrop-blur-md bg-cinema-dark/80 shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
                <div className="flex items-center justify-between px-1.5 pb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-marquee-amber">
                  <span className="inline-flex items-center gap-1.5">
                    <Film className="h-3.5 w-3.5" />
                    35mm Premiere Reel
                  </span>
                  <span className="pr-14 text-parchment-200/80">ABHISARGA &apos;27</span>
                </div>

                <div className="relative aspect-video rounded-xl overflow-hidden border border-marquee-gold/50 bg-cinema-dark">
                  <video
                    src="/videos/retro-film-reel-clean.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cinema-dark/65 via-transparent to-transparent" />
                  <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[10px] font-poster tracking-widest text-marquee-glow">
                    <span>RETRO &amp; INDIAN CINEMA</span>
                    <span>IIIT SRI CITY</span>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </motion.div>

      {/* Scroll Down Story Cue */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-[11px] font-bold uppercase tracking-[0.25em] text-marquee-amber/90 hover:text-marquee-glow transition"
      >
        <span>Scroll to Fly Through the 3D Reels</span>
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
}
