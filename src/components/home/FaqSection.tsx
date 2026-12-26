"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FEST_FAQS } from "@/data/fest";
import { MarqueeBanner } from "@/components/ui/MarqueeBanner";
import { StoryReveal } from "@/components/cinema/StoryReveal";
import { Tilt3DCard } from "@/components/cinema/Tilt3DCard";
import { ChevronDown, Sparkles, ArrowRight } from "lucide-react";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FEST_FAQS[0].id);

  return (
    <section
      id="faqs"
      className="relative py-28 bg-gradient-to-b from-[#160B09]/20 to-[#110706]/80"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
        <StoryReveal variant="curtain">
          <MarqueeBanner
            title="ACT V • BOX OFFICE FAQ"
            subtitle="Everything you need to know before the curtain rises on March 11th, 2027."
          />
        </StoryReveal>

        <StoryReveal variant="tiltUp" className="space-y-3.5">
          {FEST_FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-xl border border-marquee-gold/40 bg-cinema-velvet/55 backdrop-blur-md overflow-hidden transition shadow-lg"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-cinema-maroon/40 transition"
                >
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-marquee-amber mb-0.5">
                      {faq.category}
                    </span>
                    <span className="font-display text-base sm:text-lg font-bold text-parchment-50">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-marquee-amber shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 pt-1 font-serif text-sm sm:text-base text-parchment-200/90 leading-relaxed border-t border-marquee-gold/15">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </StoryReveal>

        <StoryReveal variant="reel" className="mt-14">
          <Tilt3DCard intensity={8} className="rounded-2xl">
            <div className="rounded-2xl marquee-frame p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1.5 text-center md:text-left">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-marquee-amber">
                  <Sparkles className="h-3.5 w-3.5" />
                  Explore More Reels
                </span>
                <h3 className="font-display text-2xl font-extrabold text-parchment-50">
                  Grab Merch, Meet the Crew &amp; Browse the &apos;26 Archive
                </h3>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  href="/merch"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-marquee-amber px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-cinema-dark hover:brightness-110 transition"
                >
                  Merch Store
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/archive"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-marquee-gold/60 bg-cinema-dark/70 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-parchment-50 hover:bg-cinema-maroon transition"
                >
                  &apos;26 Archive
                </Link>
                <Link
                  href="/team"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-marquee-gold/60 bg-cinema-dark/70 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-parchment-50 hover:bg-cinema-maroon transition"
                >
                  Credits &amp; Team
                </Link>
              </div>
            </div>
          </Tilt3DCard>
        </StoryReveal>
      </div>
    </section>
  );
}
