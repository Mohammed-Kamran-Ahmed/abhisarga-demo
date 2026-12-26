"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { FLAGSHIP_HACKATHONS, HACKATHON_TIMELINE } from "@/data/hackathons";
import { MarqueeBanner } from "@/components/ui/MarqueeBanner";
import { FilmStripDivider } from "@/components/ui/FilmStripDivider";
import { Tilt3DCard } from "@/components/cinema/Tilt3DCard";
import { StoryReveal } from "@/components/cinema/StoryReveal";
import { submitHackathonPreReg } from "@/lib/services/dataAdapter";
import { Trophy, Users, Clock, Cpu, CheckCircle2, Sparkles } from "lucide-react";

const AmbientCinemaBackdropCanvas = dynamic(
  () =>
    import("@/components/three/AmbientCinemaBackdropCanvas").then(
      (mod) => mod.AmbientCinemaBackdropCanvas
    ),
  { ssr: false }
);

const HackathonStageCanvas = dynamic(
  () =>
    import("@/components/three/HackathonStageCanvas").then(
      (mod) => mod.HackathonStageCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="relative h-full w-full flex items-center justify-center rounded-2xl border border-marquee-gold/30 bg-cinema-dark overflow-hidden">
        <video
          src="/videos/retro-yellow-loader.mp4"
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

export default function HackathonPage() {
  const [selectedTrack, setSelectedTrack] = useState("Agentica 3.0 (AI)");
  const [form, setForm] = useState({
    teamName: "",
    leaderName: "",
    email: "",
    college: "",
    teamSize: "3",
  });
  const [passCode, setPassCode] = useState<string | null>(null);

  async function handlePreReg(e: React.FormEvent) {
    e.preventDefault();
    const res = await submitHackathonPreReg({
      ...form,
      track: selectedTrack,
    });
    if (res.ok) setPassCode(res.passCode);
  }

  return (
    <div className="relative pt-28 pb-20 bg-cinema-dark min-h-screen">
      <AmbientCinemaBackdropCanvas />
      {/* Hero Split with 3D Retro Terminal & Cosmix Satellite */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-cinema-maroon border border-marquee-gold/50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-marquee-amber">
              <Cpu className="h-3.5 w-3.5" />
              Abhisarga &apos;27 Technical Flagships
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-black text-parchment-50 leading-tight">
              60 Hours of{" "}
              <span className="text-marquee-amber">AI, Space-Tech</span> &amp;
              Venture Building
            </h1>
            <p className="font-serif text-base text-parchment-200/90 leading-relaxed">
              Building on Abhisarga &apos;26&apos;s record{" "}
              <strong className="text-marquee-amber">₹4,30,000+</strong> combined
              hackathon prize pools across Agentica 2.0, IdeaVerse, and Cosmix,
              Abhisarga 2027 raises the curtain on an even bigger national-level
              engineering marathon at IIIT Sri City.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#hackathon-reg"
                className="rounded-lg bg-gradient-to-r from-marquee-gold to-marquee-amber px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-cinema-dark shadow-lg hover:brightness-110 transition"
              >
                Pre-Register Your Squad
              </a>
              <a
                href="#tracks"
                className="rounded-lg border border-marquee-gold/50 bg-cinema-maroon/50 px-5 py-3 text-sm font-bold uppercase tracking-wider text-parchment-50 hover:bg-cinema-maroon transition"
              >
                Explore 3 Flagship Tracks
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-[360px] sm:h-[420px] rounded-2xl border border-marquee-gold/35 bg-gradient-to-b from-cinema-velvet/30 to-cinema-dark/80 overflow-hidden shadow-2xl">
              <HackathonStageCanvas />
              <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex justify-between px-3 py-1.5 rounded-lg bg-cinema-dark/75 border border-marquee-gold/25 text-[11px] text-parchment-200">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-marquee-amber" />
                  Drag to inspect 3D Retro Terminal &amp; Cosmix Orbiter
                </span>
                <span className="font-poster tracking-widest text-marquee-amber">
                  MARCH 11–13, 2027
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FilmStripDivider label="FLAGSHIP HACKATHON TRACKS" />

      {/* 3 Flagship Hackathons */}
      <section id="tracks" className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <MarqueeBanner
          title="THE TRILOGY OF HACKATHONS"
          subtitle="From brochure records to the 2027 grand finale — choose your arena."
        />

        <StoryReveal variant="tiltUp">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {FLAGSHIP_HACKATHONS.map((hack) => (
              <Tilt3DCard key={hack.id} intensity={11} className="rounded-2xl h-full">
                <div className="h-full parchment-surface rounded-2xl border-2 border-marquee-gold p-6 flex flex-col justify-between shadow-xl">
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-cinema-maroon/20">
                      <span className="rounded bg-cinema-maroon px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-parchment-50">
                        {hack.duration}
                      </span>
                      <span className="inline-flex items-center gap-1 font-poster text-2xl text-cinema-maroon">
                        <Trophy className="h-4 w-4" />
                        {hack.prizePool}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-extrabold text-cinema-dark">
                      {hack.name}
                    </h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-cinema-maroon mt-0.5">
                      {hack.tagline}
                    </p>

                    <p className="mt-3 font-serif text-sm text-cinema-ink/90 leading-relaxed">
                      {hack.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {hack.domains.map((dom) => (
                        <span
                          key={dom}
                          className="rounded-full bg-cinema-maroon/10 border border-cinema-maroon/25 px-2.5 py-1 text-[11px] font-semibold text-cinema-maroon"
                        >
                          {dom}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-4 space-y-1.5 text-xs text-cinema-ink/85">
                      {hack.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="text-cinema-maroon font-bold">★</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-cinema-maroon/20 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-bold text-cinema-sepia">
                      <Users className="h-3.5 w-3.5" />
                      {hack.participants}
                    </span>
                    <a
                      href="#hackathon-reg"
                      onClick={() => setSelectedTrack(hack.name)}
                      className="rounded-lg bg-cinema-maroon px-3.5 py-2 font-bold uppercase tracking-wider text-marquee-glow hover:bg-cinema-crimson transition"
                    >
                      Select Track
                    </a>
                  </div>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </StoryReveal>

        {/* 3-Phase Timeline */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-5">
          {HACKATHON_TIMELINE.map((step) => (
            <div
              key={step.phase}
              className="rounded-xl marquee-frame p-5 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-poster text-xl tracking-wider text-marquee-amber">
                  {step.phase}
                </span>
                <Clock className="h-4 w-4 text-marquee-glow" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-parchment-100">
                {step.window}
              </p>
              <p className="font-serif text-sm text-parchment-200/85">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Hackathon Pre-Registration Form */}
      <section
        id="hackathon-reg"
        className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-6"
      >
        <div className="parchment-surface rounded-2xl border-2 border-marquee-gold p-6 sm:p-8 shadow-2xl">
          {passCode ? (
            <div className="text-center py-6 space-y-4">
              <CheckCircle2 className="h-12 w-12 text-emerald-700 mx-auto" />
              <h3 className="font-display text-2xl font-extrabold text-cinema-dark">
                Hackathon Squad Logged!
              </h3>
              <p className="font-serif text-sm text-cinema-ink/85">
                Track: <strong>{selectedTrack}</strong>. Saved locally (ready for
                Firebase Firestore sync).
              </p>
              <div className="inline-block rounded-xl bg-cinema-dark px-6 py-3 font-poster text-2xl tracking-[0.2em] text-marquee-amber">
                {passCode}
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setPassCode(null)}
                  className="rounded-lg bg-cinema-maroon px-5 py-2 text-xs font-bold uppercase tracking-wider text-parchment-50"
                >
                  Register Another Team
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handlePreReg} className="space-y-4">
              <h3 className="font-display text-2xl font-extrabold text-cinema-maroon">
                Early-Bird Hackathon Pre-Registration
              </h3>
              <p className="font-serif text-sm text-cinema-ink/80">
                Reserve priority notifications when problem statements drop for
                Abhisarga 2027.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  type="text"
                  placeholder="Team Name"
                  value={form.teamName}
                  onChange={(e) => setForm({ ...form, teamName: e.target.value })}
                  className="rounded-lg border border-cinema-maroon/30 bg-parchment-50 px-3.5 py-2.5 text-sm text-cinema-dark focus:border-cinema-maroon focus:outline-none"
                />
                <input
                  required
                  type="text"
                  placeholder="Team Leader Name"
                  value={form.leaderName}
                  onChange={(e) => setForm({ ...form, leaderName: e.target.value })}
                  className="rounded-lg border border-cinema-maroon/30 bg-parchment-50 px-3.5 py-2.5 text-sm text-cinema-dark focus:border-cinema-maroon focus:outline-none"
                />
                <input
                  required
                  type="email"
                  placeholder="Leader Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="rounded-lg border border-cinema-maroon/30 bg-parchment-50 px-3.5 py-2.5 text-sm text-cinema-dark focus:border-cinema-maroon focus:outline-none"
                />
                <input
                  required
                  type="text"
                  placeholder="Institute / College"
                  value={form.college}
                  onChange={(e) => setForm({ ...form, college: e.target.value })}
                  className="rounded-lg border border-cinema-maroon/30 bg-parchment-50 px-3.5 py-2.5 text-sm text-cinema-dark focus:border-cinema-maroon focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <select
                  value={selectedTrack}
                  onChange={(e) => setSelectedTrack(e.target.value)}
                  className="rounded-lg border border-cinema-maroon/30 bg-parchment-50 px-3.5 py-2.5 text-sm text-cinema-dark focus:border-cinema-maroon focus:outline-none"
                >
                  <option value="Agentica 3.0 (AI)">
                    Agentica 3.0 — AI Hackathon (₹2,00,000/-)
                  </option>
                  <option value="IdeaVerse '27">
                    IdeaVerse &apos;27 — Pitch Challenge (₹1,80,000/-)
                  </option>
                  <option value="Cosmix '27">
                    Cosmix — Space-Tech Sprint (₹50,000/-)
                  </option>
                </select>
                <select
                  value={form.teamSize}
                  onChange={(e) => setForm({ ...form, teamSize: e.target.value })}
                  className="rounded-lg border border-cinema-maroon/30 bg-parchment-50 px-3.5 py-2.5 text-sm text-cinema-dark focus:border-cinema-maroon focus:outline-none"
                >
                  <option value="1">Solo (1 Member)</option>
                  <option value="2">Duo (2 Members)</option>
                  <option value="3">Trio (3 Members)</option>
                  <option value="4">Squad (4 Members)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-cinema-maroon py-3 text-sm font-extrabold uppercase tracking-wider text-marquee-glow hover:bg-cinema-crimson transition"
              >
                Generate Provisional Team Pass
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
