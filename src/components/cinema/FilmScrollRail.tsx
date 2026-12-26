"use client";

import React, { useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";

const CHAPTERS = [
  { id: "hero", label: "01 • Premiere" },
  { id: "about", label: "02 • Legacy" },
  { id: "sponsors", label: "03 • Studios" },
  { id: "events", label: "04 • Showtimes" },
  { id: "talks", label: "05 • Guests" },
  { id: "featured-photos", label: "06 • Pinboard" },
  { id: "faqs", label: "07 • Box Office" },
];

export function FilmScrollRail() {
  const { scrollYProgress } = useScroll();
  const sprocketY = useTransform(scrollYProgress, [0, 1], ["0px", "-420px"]);
  const scaleY = useTransform(scrollYProgress, [0, 1], [0.05, 1]);
  const [activeIdx, setActiveIdx] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      CHAPTERS.length - 1,
      Math.max(0, Math.floor(latest * CHAPTERS.length))
    );
    setActiveIdx(idx);
  });

  return (
    <>
      {/* Left & Right 35mm Scrolling Film Sprocket Borders (Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-0 z-30 hidden xl:block w-5 bg-[#0D0504]/90 border-r border-marquee-gold/25 overflow-hidden"
      >
        <motion.div
          style={{ y: sprocketY }}
          className="h-[200%] w-full bg-[repeating-linear-gradient(to_bottom,transparent_0px,transparent_12px,#E5B44B_12px,#E5B44B_24px,transparent_24px,transparent_40px)] opacity-45"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 right-0 z-30 hidden xl:block w-5 bg-[#0D0504]/90 border-l border-marquee-gold/25 overflow-hidden"
      >
        <motion.div
          style={{ y: sprocketY }}
          className="h-[200%] w-full bg-[repeating-linear-gradient(to_bottom,transparent_0px,transparent_12px,#E5B44B_12px,#E5B44B_24px,transparent_24px,transparent_40px)] opacity-45"
        />
      </div>

      {/* Right Story Chapter HUD */}
      <aside className="fixed right-7 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-2.5">
        <div className="relative h-44 w-1 rounded-full bg-parchment-200/15 overflow-hidden mb-1">
          <motion.div
            style={{ scaleY, transformOrigin: "top" }}
            className="h-full w-full bg-gradient-to-b from-marquee-amber via-marquee-glow to-cinema-crimson"
          />
        </div>
        {CHAPTERS.map((chap, idx) => {
          const active = idx === activeIdx;
          return (
            <a
              key={chap.id}
              href={`#${chap.id}`}
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest transition-all border ${
                active
                  ? "bg-cinema-maroon border-marquee-amber text-marquee-glow shadow-[0_0_12px_rgba(245,196,81,0.45)] scale-105"
                  : "bg-cinema-dark/70 border-marquee-gold/20 text-parchment-300/65 hover:text-marquee-amber"
              }`}
            >
              {chap.label}
            </a>
          );
        })}
      </aside>
    </>
  );
}
