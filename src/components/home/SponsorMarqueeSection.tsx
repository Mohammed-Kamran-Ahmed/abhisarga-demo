"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PREVIOUS_SPONSORS, PreviousSponsor } from "@/data/sponsors";
import { MarqueeBanner } from "@/components/ui/MarqueeBanner";
import { StoryReveal } from "@/components/cinema/StoryReveal";
import { Tilt3DCard } from "@/components/cinema/Tilt3DCard";
import { ArrowRight, Award, Film, LayoutGrid, FileDown, ChevronLeft, ChevronRight } from "lucide-react";

function FilmstripSponsorFrame({ sponsor }: { sponsor: PreviousSponsor }) {
  return (
    <div className="shrink-0 w-56 h-36 rounded-sm bg-[#E8B84E] border-2 border-[#1A100C] px-4 py-3 flex flex-col items-center justify-center text-center shadow-inner relative overflow-hidden group">
      {/* Subtle vintage grain highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,245,210,0.28),transparent_65%)]"
      />
      <div className="relative z-10 flex items-center gap-2.5">
        <span className="h-9 w-9 rounded-full bg-[#1C120E] text-[#E8B84E] flex items-center justify-center font-poster text-base tracking-wider shrink-0 shadow">
          {sponsor.monogram}
        </span>
        <span className="font-display text-lg font-black text-[#1C120E] leading-tight group-hover:scale-105 transition-transform">
          {sponsor.name}
        </span>
      </div>
      <span className="relative z-10 mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#4A2511]/85">
        {sponsor.sector}
      </span>
    </div>
  );
}

function SponsorLobbyCard({ sponsor }: { sponsor: PreviousSponsor }) {
  return (
    <div className="shrink-0 w-56 rounded-xl parchment-surface border-2 border-marquee-gold/75 px-4 py-3.5 flex items-center gap-3.5 shadow-xl hover:scale-[1.05] hover:-rotate-1 transition-transform">
      <div
        className="h-11 w-11 rounded-lg flex items-center justify-center font-poster text-lg tracking-wider text-white shrink-0 shadow-inner"
        style={{ backgroundColor: sponsor.accent }}
      >
        {sponsor.monogram}
      </div>
      <div className="min-w-0">
        <p className="font-display text-sm font-extrabold text-cinema-dark truncate">
          {sponsor.name}
        </p>
        <p className="text-[10px] font-bold uppercase tracking-widest text-cinema-maroon">
          {sponsor.sector}
        </p>
      </div>
    </div>
  );
}

export function SponsorMarqueeSection() {
  const [viewMode, setViewMode] = useState<"filmstrip" | "blueprint">("filmstrip");
  const [pageIdx, setPageIdx] = useState(0);

  const rowOne = PREVIOUS_SPONSORS.slice(0, 14);
  const rowTwo = PREVIOUS_SPONSORS.slice(14);

  const pageSize = 5;
  const totalPages = Math.ceil(PREVIOUS_SPONSORS.length / pageSize);
  const blueprintSponsors = PREVIOUS_SPONSORS.slice(
    pageIdx * pageSize,
    pageIdx * pageSize + pageSize
  );

  return (
    <section
      id="sponsors"
      className="relative py-28 bg-[#140908]/25 overflow-hidden border-y border-marquee-gold/25"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <StoryReveal variant="curtain">
          <MarqueeBanner
            title="ACT II • STUDIO SPONSORS & PARTNERS"
            subtitle="Trusted by national banks, global engineering leaders, cloud pioneers, and beloved campus brands."
          />
        </StoryReveal>

        {/* Golden Studio Stage — Integrating Both "WE WORK WITH SPONSORS" Aesthetics */}
        <StoryReveal variant="tiltUp">
          <Tilt3DCard intensity={5} className="rounded-2xl">
            <div className="relative rounded-2xl bg-gradient-to-br from-[#ECC15A] via-[#E5B44B] to-[#D9A234] text-[#1C120E] border-2 border-[#FFE18B]/70 shadow-[0_28px_70px_rgba(0,0,0,0.65)] overflow-hidden py-10 px-4 sm:px-8">
              {/* Top Header + Mode Switcher */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
                <div className="text-center sm:text-left">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.28em] text-[#4A2511]/80">
                    Abhisarga Legacy Patrons
                  </p>
                  <h3 className="font-sans text-xl sm:text-2xl font-black uppercase tracking-[0.16em] text-[#1C120E]">
                    WE WORK WITH SPONSORS
                  </h3>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#1C120E]/12 border border-[#1C120E]/25 p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode("filmstrip")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition ${
                      viewMode === "filmstrip"
                        ? "bg-[#1C120E] text-[#F5C451] shadow"
                        : "text-[#1C120E]/80 hover:text-[#1C120E]"
                    }`}
                  >
                    <Film className="h-3.5 w-3.5" />
                    35mm Filmstrip
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("blueprint")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition ${
                      viewMode === "blueprint"
                        ? "bg-[#1C120E] text-[#F5C451] shadow"
                        : "text-[#1C120E]/80 hover:text-[#1C120E]"
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    Blueprint (01–05)
                  </button>
                </div>
              </div>

              {viewMode === "filmstrip" ? (
                /* 35mm Black Perforated Celluloid Filmstrip Band */
                <div className="relative -mx-4 sm:-mx-8 bg-[#120A07] border-y-4 border-[#120A07] py-2 shadow-2xl">
                  {/* Top Film Sprocket Holes */}
                  <div
                    aria-hidden="true"
                    className="h-4 w-full mb-2 bg-[repeating-linear-gradient(to_right,transparent_0px,transparent_12px,#E8B84E_12px,#E8B84E_28px,transparent_28px,transparent_44px)] opacity-90"
                  />
                  <div className="overflow-hidden">
                    <div className="marquee-track flex w-max gap-3 animate-marquee-slow px-3">
                      {[...rowOne, ...rowOne].map((s, idx) => (
                        <FilmstripSponsorFrame key={`film-${s.id}-${idx}`} sponsor={s} />
                      ))}
                    </div>
                  </div>
                  {/* Bottom Film Sprocket Holes */}
                  <div
                    aria-hidden="true"
                    className="h-4 w-full mt-2 bg-[repeating-linear-gradient(to_right,transparent_0px,transparent_12px,#E8B84E_12px,#E8B84E_28px,transparent_28px,transparent_44px)] opacity-90"
                  />
                </div>
              ) : (
                /* Architectural Bracket Grid (01) .. (05) with Crosshairs */
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-0 border-y border-[#1C120E]/30">
                    {blueprintSponsors.map((s, idx) => {
                      const num = String(pageIdx * pageSize + idx + 1).padStart(2, "0");
                      return (
                        <div
                          key={s.id}
                          className="relative px-5 py-8 flex flex-col items-center justify-center text-center border-b sm:border-b-0 sm:border-r last:border-r-0 border-[#1C120E]/25 group"
                        >
                          {/* Corner Architectural Brackets & '+' Crosshair */}
                          <span
                            aria-hidden="true"
                            className="hidden lg:block absolute -right-2 top-1/2 -translate-y-1/2 text-xs font-mono text-[#1C120E]/60 bg-[#E5B44B] px-0.5"
                          >
                            +
                          </span>
                          <span className="text-xs font-mono font-semibold tracking-widest text-[#1C120E]/75 mb-3">
                            ( {num} )
                          </span>
                          <p className="font-display text-xl font-black tracking-tight text-[#1C120E] group-hover:scale-105 transition-transform">
                            {s.name}
                          </p>
                          <span className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#4A2511]/80">
                            {s.sector}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Pagination Controls */}
                  <div className="flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setPageIdx((p) => (p - 1 + totalPages) % totalPages)
                      }
                      aria-label="Previous sponsors reel"
                      className="h-8 w-8 rounded-full border border-[#1C120E]/40 flex items-center justify-center hover:bg-[#1C120E] hover:text-[#E5B44B] transition"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <span className="text-xs font-mono font-bold tracking-widest">
                      REEL {pageIdx + 1} / {totalPages}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPageIdx((p) => (p + 1) % totalPages)}
                      aria-label="Next sponsors reel"
                      className="h-8 w-8 rounded-full border border-[#1C120E]/40 flex items-center justify-center hover:bg-[#1C120E] hover:text-[#E5B44B] transition"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Bottom subtle sparkle + total count */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#3B1F11]/80">
                <span>★ {PREVIOUS_SPONSORS.length}+ Verified Past Sponsors</span>
                <span>✦ Abhisarga &apos;27 Tiers Open: ₹1L – ₹25L</span>
              </div>
            </div>
          </Tilt3DCard>
        </StoryReveal>
      </div>

      {/* 3D Perspective Reverse Marquee Track for Remaining Partners */}
      <div style={{ perspective: "1100px" }} className="pt-8 pb-2">
        <div
          style={{ transform: "rotateX(-4deg)" }}
          className="relative w-full overflow-hidden py-3"
        >
          <div className="marquee-track flex w-max gap-5 animate-marquee-reverse">
            {[...rowTwo, ...rowTwo].map((s, idx) => (
              <SponsorLobbyCard key={`r2-${s.id}-${idx}`} sponsor={s} />
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          href="/sponsors"
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-marquee-gold to-marquee-amber px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-cinema-dark shadow-[0_0_26px_rgba(245,196,81,0.38)] hover:brightness-110 transition"
        >
          <Award className="h-4 w-4" />
          Open Call for Sponsors &apos;27 Portal
          <ArrowRight className="h-4 w-4" />
        </Link>
        <a
          href="/brochure/Abhisarga-2027-Sponsorship-Brochure.pdf"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-marquee-gold/60 bg-cinema-maroon/75 px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-parchment-50 hover:bg-cinema-crimson transition"
        >
          <FileDown className="h-4 w-4 text-marquee-amber" />
          Download Brochure PDF
        </a>
      </div>
    </section>
  );
}
