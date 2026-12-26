"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { ARCHIVE_PHOTOS, ArchiveCategory, ArchivePhoto } from "@/data/archive";
import { MarqueeBanner } from "@/components/ui/MarqueeBanner";
import { FilmStripDivider } from "@/components/ui/FilmStripDivider";
import { Tilt3DCard } from "@/components/cinema/Tilt3DCard";
import { FeaturedPhotosPinboard } from "@/components/home/FeaturedPhotosPinboard";
import { Sparkles, X, Maximize2 } from "lucide-react";

const ArchiveReelCanvas = dynamic(
  () =>
    import("@/components/three/ArchiveReelCanvas").then(
      (mod) => mod.ArchiveReelCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="relative h-full w-full flex items-center justify-center rounded-2xl border border-marquee-gold/30 bg-cinema-dark overflow-hidden">
        <video
          src="/videos/retro-film-reel-loader.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover opacity-80"
        />
      </div>
    ),
  }
);

const CATEGORIES: ArchiveCategory[] = [
  "All",
  "Cultural",
  "Hackathons",
  "Guest Talks",
  "Campus",
];

export default function ArchivePage() {
  const [category, setCategory] = useState<ArchiveCategory>("All");
  const [lightbox, setLightbox] = useState<ArchivePhoto | null>(null);

  const filtered = ARCHIVE_PHOTOS.filter(
    (p) => category === "All" || p.category === category
  );

  return (
    <div className="pt-28 pb-20 bg-cinema-dark min-h-screen">
      {/* Top Interactive 3D Film Reel Carousel */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-12">
        <MarqueeBanner
          title="THE ARCHIVE • REWIND TO ABHISARGA '26"
          subtitle="Relive the Band Raag nights, classical fusion dances, Agentica 2.0 finales, and unforgettable campus moments."
        />

        <div className="relative h-[300px] sm:h-[360px] rounded-2xl border border-marquee-gold/35 bg-gradient-to-b from-cinema-velvet/35 to-cinema-dark/85 overflow-hidden shadow-2xl">
          <ArchiveReelCanvas />
          <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex justify-between px-3 py-1.5 rounded-lg bg-cinema-dark/75 border border-marquee-gold/25 text-[11px] text-parchment-200">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-marquee-amber" />
              Interactive 3D Film Reel • Drag to spin archival frames
            </span>
            <span className="font-poster tracking-widest text-marquee-amber">
              ABHISARGA &apos;26 ARCHIVES
            </span>
          </div>
        </div>
      </section>

      <FilmStripDivider label="DIRECTOR'S CUT • INTERACTIVE PINBOARD" />
      <FeaturedPhotosPinboard compact />
      <FilmStripDivider label="35MM PHOTO GALLERY" />

      {/* Category Filter + Polaroid / Celluloid Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12">
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider border transition ${
                category === cat
                  ? "bg-gradient-to-r from-marquee-gold to-marquee-amber text-cinema-dark border-marquee-amber shadow-lg"
                  : "bg-cinema-velvet/50 text-parchment-200 border-marquee-gold/30 hover:border-marquee-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((photo) => (
            <Tilt3DCard key={photo.id} intensity={12} className="rounded-2xl h-full">
              <button
                type="button"
                onClick={() => setLightbox(photo)}
                className="w-full h-full group text-left rounded-2xl parchment-surface border-2 border-marquee-gold/80 p-3.5 shadow-xl"
              >
                <div className="relative aspect-[16/11] w-full rounded-xl overflow-hidden bg-cinema-dark border border-cinema-maroon/40">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded bg-cinema-dark/85 px-2.5 py-1 font-poster text-xs tracking-widest text-marquee-amber border border-marquee-gold/40">
                    {photo.frameCode}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 rounded-full bg-cinema-dark/80 p-1.5 text-marquee-amber opacity-0 group-hover:opacity-100 transition">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>

                <div className="mt-3 px-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-cinema-maroon">
                    {photo.category} • {photo.edition}
                  </span>
                  <h3 className="font-display text-lg font-extrabold text-cinema-dark mt-0.5">
                    {photo.title}
                  </h3>
                  <p className="mt-1 font-serif text-xs text-cinema-ink/85 leading-relaxed">
                    {photo.caption}
                  </p>
                </div>
              </button>
            </Tilt3DCard>
          ))}
        </div>
      </section>

      {/* Cinema Screen Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl parchment-surface border-2 border-marquee-gold p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-10 rounded-full bg-cinema-maroon p-2 text-parchment-50 hover:bg-cinema-crimson"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="rounded-xl overflow-hidden bg-cinema-dark border border-cinema-maroon/50">
              <img
                src={lightbox.image}
                alt={lightbox.title}
                className="w-full max-h-[65vh] object-contain mx-auto"
              />
            </div>
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-cinema-maroon">
                  {lightbox.frameCode} • {lightbox.category}
                </span>
                <h3 className="font-display text-2xl font-extrabold text-cinema-dark">
                  {lightbox.title}
                </h3>
                <p className="font-serif text-sm text-cinema-ink/90 mt-1">
                  {lightbox.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
