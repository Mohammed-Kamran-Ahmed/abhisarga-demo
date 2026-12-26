"use client";

import React, { useState } from "react";
import { cinemaSharedState, CinemaPalette } from "@/lib/cinemaState";
import { Film, Sparkles, Maximize2, RotateCcw } from "lucide-react";

export function CinemaHUD() {
  const [palette, setPalette] = useState<CinemaPalette>("gold");
  const [letterbox, setLetterbox] = useState(true);

  function pickPalette(next: CinemaPalette) {
    setPalette(next);
    cinemaSharedState.palette = next;
    cinemaSharedState.reelBoost = 1.8;
  }

  function toggleLetterbox() {
    const next = !letterbox;
    setLetterbox(next);
    cinemaSharedState.letterbox = next;
  }

  return (
    <>
      {/* 2.39:1 CinemaScope Letterbox Framing */}
      {letterbox && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 right-0 h-3 bg-black/85 z-40 border-b border-marquee-gold/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed bottom-0 left-0 right-0 h-3 bg-black/85 z-40 border-t border-marquee-gold/20"
          />
        </>
      )}

      {/* Projectionist 3D Controls Pill */}
      <div className="fixed bottom-5 left-5 z-40 hidden sm:flex items-center gap-2 rounded-full bg-cinema-dark/85 backdrop-blur-md border border-marquee-gold/45 px-3.5 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.75)]">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-marquee-amber pr-2 border-r border-marquee-gold/25">
          <Film className="h-3.5 w-3.5" />
          3D Projector
        </span>

        {(
          [
            { id: "gold", label: "90s Gold", dot: "#F5C451" },
            { id: "crimson", label: "Velvet", dot: "#DC2626" },
            { id: "technicolor", label: "Technicolor", dot: "#38BDF8" },
          ] as const
        ).map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => pickPalette(opt.id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition ${
              palette === opt.id
                ? "bg-cinema-maroon text-marquee-glow border border-marquee-amber"
                : "text-parchment-200/80 hover:text-parchment-50"
            }`}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: opt.dot }}
            />
            {opt.label}
          </button>
        ))}

        <button
          type="button"
          onClick={toggleLetterbox}
          title="Toggle 70mm CinemaScope Bars"
          className={`ml-1 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider border transition ${
            letterbox
              ? "border-marquee-gold/60 text-marquee-amber bg-cinema-velvet/70"
              : "border-parchment-300/25 text-parchment-300/70"
          }`}
        >
          <Maximize2 className="h-3 w-3" />
          70mm
        </button>

        <button
          type="button"
          onClick={() => {
            cinemaSharedState.reelBoost = 3.5;
          }}
          title="Spin Reels Boost"
          className="inline-flex items-center gap-1 rounded-full bg-marquee-amber/20 border border-marquee-amber/50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-marquee-amber hover:bg-marquee-amber hover:text-cinema-dark transition"
        >
          <Sparkles className="h-3 w-3" />
          Spin
        </button>

        <button
          type="button"
          onClick={() => {
            window.dispatchEvent(new CustomEvent("abhisarga:replay-intro"));
          }}
          title="Replay Curtain Intro Reel"
          className="inline-flex items-center gap-1 rounded-full border border-marquee-gold/40 bg-cinema-velvet/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-parchment-100 hover:border-marquee-amber hover:text-marquee-amber transition"
        >
          <RotateCcw className="h-3 w-3" />
          Intro
        </button>
      </div>
    </>
  );
}
