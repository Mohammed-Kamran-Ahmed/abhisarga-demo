"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Tilt3DCard } from "@/components/cinema/Tilt3DCard";
import { StoryReveal } from "@/components/cinema/StoryReveal";
import { Film, Clapperboard, Sparkles, X, ArrowRight } from "lucide-react";

interface PinboardPhoto {
  id: string;
  title: string;
  handwritten: string;
  image: string;
  frameCode: string;
  tilt: string;
  clip: "wood" | "binder";
  tall?: boolean;
}

const PINBOARD_PHOTOS: PinboardPhoto[] = [
  {
    id: "band-raag",
    title: "Band Raag Pro-Night",
    handwritten: "Band Raag Live!",
    image: "/images/archive/real-band-raag.jpg",
    frameCode: "REEL 26 • FR 01",
    tilt: "-rotate-2",
    clip: "wood",
  },
  {
    id: "violin-recital",
    title: "Midnight Violin Recital",
    handwritten: "What a Vibe ♥",
    image: "/images/archive/real-violin.jpg",
    frameCode: "REEL 26 • FR 04",
    tilt: "rotate-1",
    clip: "binder",
    tall: true,
  },
  {
    id: "classical-dance",
    title: "Tandava & Classical Fusion",
    handwritten: "Stage Magic",
    image: "/images/archive/real-classical-dance.jpg",
    frameCode: "REEL 26 • FR 08",
    tilt: "rotate-2",
    clip: "wood",
  },
  {
    id: "agentica-winners",
    title: "Agentica 2.0 ₹2L Winners",
    handwritten: "60-Hr Champions!",
    image: "/images/archive/real-agentica-winners.jpg",
    frameCode: "REEL 26 • FR 12",
    tilt: "-rotate-1",
    clip: "wood",
  },
  {
    id: "pro-crowd",
    title: "3000+ Students at Open-Air Ground",
    handwritten: "Abhisarga '26 Crowd",
    image: "/images/archive/real-crowd.jpg",
    frameCode: "REEL 26 • FR 19",
    tilt: "rotate-2",
    clip: "binder",
  },
  {
    id: "drums-live",
    title: "Sur Sangam Battle of Bands",
    handwritten: "Encore! Encore!",
    image: "/images/archive/real-drums.jpg",
    frameCode: "REEL 26 • FR 23",
    tilt: "-rotate-2",
    clip: "wood",
  },
];

export function FeaturedPhotosPinboard({ compact = false }: { compact?: boolean }) {
  const [likes, setLikes] = useState(835);
  const [justLiked, setJustLiked] = useState(false);
  const [activePhoto, setActivePhoto] = useState<PinboardPhoto | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("abhisarga27_pinboard_likes");
      if (saved) {
        const parsed = parseInt(saved, 10);
        if (!Number.isNaN(parsed) && parsed >= 835) setLikes(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  function handleApplause() {
    const next = likes + 1;
    setLikes(next);
    setJustLiked(true);
    window.setTimeout(() => setJustLiked(false), 450);
    try {
      window.localStorage.setItem("abhisarga27_pinboard_likes", String(next));
    } catch {
      // Ignore storage errors
    }
  }

  const fairyBulbs = Array.from({ length: 22 });

  return (
    <section
      id="featured-photos"
      className={`relative overflow-hidden ${
        compact ? "py-14" : "py-24"
      } bg-gradient-to-b from-[#3A070C]/90 via-[#4A090B]/95 to-[#1E0607] border-y border-marquee-gold/30`}
    >
      {/* Subtle Top Corner Stage Spotlight Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-8 h-64 w-64 rounded-full bg-marquee-amber/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-8 h-64 w-64 rounded-full bg-marquee-amber/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Marquee Header matching "Featured Photos" aesthetic */}
        <StoryReveal variant="curtain">
          <div className="text-center mb-10">
            <span className="inline-block font-poster tracking-[0.3em] text-xs text-marquee-amber uppercase mb-1">
              ★ Director&apos;s Cut • Memories From Abhisarga &apos;26 ★
            </span>
            <h2 className="font-display italic text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-[#FFF3C4] via-[#F5C451] to-[#C98A1E] drop-shadow-[0_6px_20px_rgba(0,0,0,0.75)]">
              Featured Photos
            </h2>
          </div>
        </StoryReveal>

        {/* 3D Brass Wire-Grid Pinboard Frame */}
        <StoryReveal variant="tiltUp">
          <div className="relative rounded-2xl border-[3px] border-[#DFC086]/80 bg-[#2C0609]/85 p-5 sm:p-8 lg:p-10 shadow-[0_32px_90px_rgba(0,0,0,0.85)]">
            {/* Wire Mesh Grid Pattern */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-xl opacity-45"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(229,180,75,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(229,180,75,0.45) 1px, transparent 1px)",
                backgroundSize: "42px 42px",
              }}
            />

            {/* Top & Bottom Twinkling Fairy String Lights */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-2 left-6 right-6 flex justify-between"
            >
              {fairyBulbs.map((_, i) => (
                <span
                  key={`top-fairy-${i}`}
                  style={{ animationDelay: `${(i % 5) * 0.3}s` }}
                  className="h-2.5 w-2.5 rounded-full bg-[#FFE89E] shadow-[0_0_12px_#F5C451] animate-bulb-pulse"
                />
              ))}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 left-6 right-6 flex justify-between"
            >
              {fairyBulbs.map((_, i) => (
                <span
                  key={`bot-fairy-${i}`}
                  style={{ animationDelay: `${((i + 2) % 5) * 0.3}s` }}
                  className="h-2 w-2 rounded-full bg-[#FFE89E] shadow-[0_0_10px_#F5C451] animate-bulb-pulse"
                />
              ))}
            </div>

            {/* Phoenix Mascot Perched Top-Left */}
            <img
              src="/images/mascot-phoenix.png"
              alt="Abhisarga Mascot"
              className="pointer-events-none hidden md:block absolute -top-12 -left-8 z-30 h-32 w-32 object-contain -rotate-6 drop-shadow-[0_14px_24px_rgba(0,0,0,0.8)]"
            />

            {/* Cinema Clapperboard Prop Top-Right */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:flex flex-col absolute -top-6 right-10 z-30 w-36 rounded-md bg-[#18100E] border border-marquee-gold/60 shadow-2xl rotate-6 overflow-hidden"
            >
              <div className="h-4 bg-[repeating-linear-gradient(125deg,#18100E_0px,#18100E_10px,#F4E6C8_10px,#F4E6C8_20px)] border-b border-marquee-gold/50" />
              <div className="p-2 text-[9px] font-mono text-parchment-100 leading-tight">
                <div className="flex justify-between font-bold text-marquee-amber">
                  <span>SCENE: 26</span>
                  <span>TAKE: 01</span>
                </div>
                <div className="mt-1 text-parchment-200/80">ABHISARGA &apos;27</div>
              </div>
            </div>

            {/* Pinboard Grid Content */}
            <div className="relative z-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 items-center py-4">
              {/* Column 1: Photo + Sticky Note */}
              <div className="space-y-6">
                <PolaroidCard photo={PINBOARD_PHOTOS[0]} onOpen={setActivePhoto} />
                <StickyParchmentNote
                  title="Director's Cut"
                  lines={["3 Days of Cinema", "AI + Culture + Music", "IIIT Sri City"]}
                  tilt="rotate-2"
                />
              </div>

              {/* Column 2: Sticky Note + Photo + Checklist */}
              <div className="space-y-6">
                <StickyParchmentNote
                  title="Life in Frames"
                  lines={[
                    "✓ 3500+ Registrations",
                    "✓ 3000+ Footfalls",
                    "✓ 70+ Institutes",
                    "✓ 8+ Lakhs Prizes",
                  ]}
                  tilt="-rotate-2"
                />
                <PolaroidCard photo={PINBOARD_PHOTOS[3]} onOpen={setActivePhoto} />
              </div>

              {/* Column 3: Tall Feature Polaroid + Crowd Polaroid */}
              <div className="space-y-6">
                <PolaroidCard photo={PINBOARD_PHOTOS[1]} onOpen={setActivePhoto} />
                <PolaroidCard photo={PINBOARD_PHOTOS[4]} onOpen={setActivePhoto} />
              </div>

              {/* Column 4: Classical Dance + Drums + Tickets */}
              <div className="space-y-6">
                <PolaroidCard photo={PINBOARD_PHOTOS[2]} onOpen={setActivePhoto} />
                <PolaroidCard photo={PINBOARD_PHOTOS[5]} onOpen={setActivePhoto} />
              </div>
            </div>

            {/* Bottom Row: Cinema Ticket Badge + Interactive Film Canister Counter */}
            <div className="relative z-30 mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-marquee-gold/25">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-lg bg-cinema-dark/80 border border-marquee-gold/40 px-3.5 py-2 text-xs font-serif text-parchment-200">
                  <Clapperboard className="h-4 w-4 text-marquee-amber" />
                  Click any Polaroid frame to open the 35mm preview screen
                </span>
                <Link
                  href="/archive"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-cinema-maroon border border-marquee-gold/60 px-4 py-2 text-xs font-bold uppercase tracking-wider text-marquee-glow hover:bg-cinema-crimson transition"
                >
                  Open Full 3D Archive Reel
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Golden Film Canister Applause Counter Badge (like bottom-right "835" in reference) */}
              <motion.button
                type="button"
                onClick={handleApplause}
                whileTap={{ scale: 0.92 }}
                animate={justLiked ? { scale: [1, 1.14, 1] } : {}}
                className="inline-flex items-center gap-3 rounded-xl bg-[#140B09] border-2 border-marquee-gold px-4 py-2.5 shadow-[0_0_25px_rgba(245,196,81,0.35)] hover:border-marquee-glow transition cursor-pointer"
              >
                <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-marquee-amber to-marquee-brass flex items-center justify-center text-cinema-dark shadow-inner">
                  <Film className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-marquee-amber">
                    Encore Applause
                  </span>
                  <span className="font-poster text-2xl leading-none tracking-wider text-parchment-50">
                    {likes}
                  </span>
                </div>
                <Sparkles className="h-4 w-4 text-marquee-glow" />
              </motion.button>
            </div>
          </div>
        </StoryReveal>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl parchment-surface border-2 border-marquee-gold p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 rounded-full bg-cinema-maroon p-2 text-parchment-50 hover:bg-cinema-crimson"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="rounded-xl overflow-hidden bg-cinema-dark border border-cinema-maroon/50">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="w-full max-h-[65vh] object-contain mx-auto"
              />
            </div>
            <div className="mt-4">
              <span className="text-[11px] font-bold uppercase tracking-widest text-cinema-maroon">
                {activePhoto.frameCode}
              </span>
              <h3 className="font-display text-2xl font-extrabold text-cinema-dark">
                {activePhoto.title}
              </h3>
              <p className="font-serif italic text-sm text-cinema-sepia mt-0.5">
                &ldquo;{activePhoto.handwritten}&rdquo;
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function PolaroidCard({
  photo,
  onOpen,
}: {
  photo: PinboardPhoto;
  onOpen: (p: PinboardPhoto) => void;
}) {
  return (
    <Tilt3DCard intensity={14} className={`rounded-sm ${photo.tilt}`}>
      <button
        type="button"
        onClick={() => onOpen(photo)}
        className="relative w-full text-left bg-[#F6E8CC] p-2.5 pb-4 rounded-sm shadow-[0_14px_30px_rgba(0,0,0,0.6)] border border-[#D4B47A] group"
      >
        {/* Clothespin / Binder Clip */}
        {photo.clip === "wood" ? (
          <span
            aria-hidden="true"
            className="absolute -top-3 left-1/2 -translate-x-1/2 h-5 w-3 rounded-sm bg-gradient-to-b from-[#D5A35D] to-[#8C5B23] border border-[#4E2F0E] shadow-md z-20"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute -top-2.5 left-1/2 -translate-x-1/2 h-4 w-5 rounded-t-sm bg-[#1A1615] border border-[#524945] shadow-md z-20"
          />
        )}

        <div
          className={`relative w-full ${
            photo.tall ? "aspect-[3/4]" : "aspect-[4/3]"
          } overflow-hidden bg-cinema-dark`}
        >
          <img
            src={photo.image}
            alt={photo.title}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Subtle Polaroid corner brackets */}
          <span className="pointer-events-none absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t border-l border-parchment-50/75" />
          <span className="pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b border-r border-parchment-50/75" />
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
          <span className="font-serif italic text-sm font-semibold text-[#2C1810]">
            {photo.handwritten}
          </span>
          <span className="text-[9px] font-mono font-bold text-cinema-maroon/80">
            {photo.frameCode.replace("REEL 26 • ", "")}
          </span>
        </div>
      </button>
    </Tilt3DCard>
  );
}

function StickyParchmentNote({
  title,
  lines,
  tilt,
}: {
  title: string;
  lines: string[];
  tilt: string;
}) {
  return (
    <Tilt3DCard intensity={10} className={`rounded-sm ${tilt}`}>
      <div className="relative bg-gradient-to-br from-[#F3D899] to-[#E2BA6C] text-[#231410] p-4 rounded-sm shadow-[0_12px_25px_rgba(0,0,0,0.5)] border border-[#B8893A]">
        <span
          aria-hidden="true"
          className="absolute -top-3 left-1/2 -translate-x-1/2 h-5 w-3 rounded-sm bg-gradient-to-b from-[#D5A35D] to-[#8C5B23] border border-[#4E2F0E] shadow-md"
        />
        <p className="font-display italic text-lg font-extrabold text-cinema-maroon border-b border-cinema-maroon/25 pb-1 mb-2">
          {title}
        </p>
        <ul className="space-y-1 font-serif text-xs font-semibold text-[#2E1A11]">
          {lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
    </Tilt3DCard>
  );
}
