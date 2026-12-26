"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FEST_EVENTS,
  EventCategory,
  FestDay,
  FestEvent,
} from "@/data/events";
import { MarqueeBanner } from "@/components/ui/MarqueeBanner";
import { Tilt3DCard } from "@/components/cinema/Tilt3DCard";
import { StoryReveal } from "@/components/cinema/StoryReveal";
import { submitHackathonPreReg } from "@/lib/services/dataAdapter";
import {
  Cpu,
  Music,
  Clock,
  MapPin,
  Trophy,
  Users,
  Ticket,
  X,
  CheckCircle2,
} from "lucide-react";

const DAYS: ("All Days" | FestDay)[] = [
  "All Days",
  "Day 1 • Mar 11",
  "Day 2 • Mar 12",
  "Day 3 • Mar 13",
];

export function EventsTimelineSection() {
  const [category, setCategory] = useState<EventCategory>("Tech");
  const [selectedDay, setSelectedDay] = useState<"All Days" | FestDay>("All Days");
  const [bookingEvent, setBookingEvent] = useState<FestEvent | null>(null);
  const [formState, setFormState] = useState({
    teamName: "",
    leaderName: "",
    email: "",
    college: "",
    teamSize: "2",
  });
  const [passCode, setPassCode] = useState<string | null>(null);

  const filteredEvents = FEST_EVENTS.filter((ev) => {
    const matchCategory = ev.category === category;
    const matchDay = selectedDay === "All Days" || ev.day === selectedDay;
    return matchCategory && matchDay;
  });

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    if (!bookingEvent) return;
    const res = await submitHackathonPreReg({
      ...formState,
      track: bookingEvent.title,
    });
    if (res.ok) {
      setPassCode(res.passCode);
    }
  }

  function closeModal() {
    setBookingEvent(null);
    setPassCode(null);
    setFormState({
      teamName: "",
      leaderName: "",
      email: "",
      college: "",
      teamSize: "2",
    });
  }

  return (
    <section
      id="events"
      className="relative py-28 bg-[#160B09]/20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <StoryReveal variant="curtain">
          <MarqueeBanner
            title="ACT III • SHOWTIMES (TECH & NON-TECH)"
            subtitle="Pick your reel! Separate Technical and Cultural (Non-Tech) lineups running across three blockbuster days."
          />
        </StoryReveal>

        {/* Category Switcher (Tech vs Non-Tech) */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 mb-10 bg-cinema-velvet/60 backdrop-blur-md border border-marquee-gold/35 rounded-2xl p-4 shadow-xl">
          <div className="flex items-center gap-2 p-1 rounded-xl bg-cinema-dark/85 border border-marquee-gold/25 w-full md:w-auto">
            <button
              type="button"
              onClick={() => setCategory("Tech")}
              className={`flex-1 md:flex-initial inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold uppercase tracking-wider transition ${
                category === "Tech"
                  ? "bg-gradient-to-r from-marquee-gold to-marquee-amber text-cinema-dark shadow-lg"
                  : "text-parchment-200 hover:text-marquee-amber"
              }`}
            >
              <Cpu className="h-4 w-4" />
              Tech Reel
            </button>
            <button
              type="button"
              onClick={() => setCategory("Non-Tech")}
              className={`flex-1 md:flex-initial inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold uppercase tracking-wider transition ${
                category === "Non-Tech"
                  ? "bg-gradient-to-r from-marquee-gold to-marquee-amber text-cinema-dark shadow-lg"
                  : "text-parchment-200 hover:text-marquee-amber"
              }`}
            >
              <Music className="h-4 w-4" />
              Non-Tech &amp; Cultural
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {DAYS.map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider border transition ${
                  selectedDay === day
                    ? "bg-cinema-maroon border-marquee-amber text-marquee-glow"
                    : "bg-cinema-dark/70 border-parchment-300/20 text-parchment-200 hover:border-marquee-gold/50"
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Flip/Tilt Showtime Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${category}-${selectedDay}`}
            initial={{ opacity: 0, rotateX: 10, y: 20 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            exit={{ opacity: 0, rotateX: -8, y: -14 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            style={{ perspective: "1200px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredEvents.map((ev) => (
              <Tilt3DCard key={ev.id} intensity={11} className="rounded-2xl h-full">
                <article className="h-full flex flex-col justify-between rounded-2xl parchment-surface border-2 border-marquee-gold/80 p-6 shadow-[0_18px_42px_rgba(0,0,0,0.6)]">
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-cinema-maroon/20">
                      <span className="rounded bg-cinema-maroon px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-parchment-50">
                        {ev.day}
                      </span>
                      <span className="font-poster tracking-widest text-sm text-cinema-maroon">
                        {ev.showType}
                      </span>
                    </div>

                    <div className="mt-4">
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cinema-sepia/80">
                        {ev.cinemaSubtitle}
                      </p>
                      <h3 className="font-display text-2xl font-extrabold text-cinema-dark mt-0.5">
                        {ev.title}
                      </h3>
                    </div>

                    <p className="mt-3 font-serif text-sm text-cinema-ink/85 leading-relaxed">
                      {ev.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-dashed border-cinema-maroon/30 space-y-2.5">
                    <div className="grid grid-cols-2 gap-2 text-xs text-cinema-ink">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Clock className="h-3.5 w-3.5 text-cinema-maroon shrink-0" />
                        {ev.time}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-bold text-cinema-maroon">
                        <Trophy className="h-3.5 w-3.5 shrink-0" />
                        {ev.prizePool}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-medium col-span-2">
                        <MapPin className="h-3.5 w-3.5 text-cinema-maroon shrink-0" />
                        {ev.venue}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-cinema-sepia">
                        <Users className="h-3.5 w-3.5" />
                        {ev.teamSize}
                      </span>
                      <button
                        type="button"
                        onClick={() => setBookingEvent(ev)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-cinema-maroon px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-marquee-glow hover:bg-cinema-crimson transition"
                      >
                        <Ticket className="h-3.5 w-3.5" />
                        Reserve Pass
                      </button>
                    </div>
                  </div>
                </article>
              </Tilt3DCard>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Showtime Pre-Registration Modal */}
      {bookingEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-md rounded-2xl parchment-surface border-2 border-marquee-gold p-6 sm:p-7 shadow-2xl">
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close reservation modal"
              className="absolute top-4 right-4 rounded-full bg-cinema-maroon/15 p-1.5 text-cinema-maroon hover:bg-cinema-maroon hover:text-parchment-50 transition"
            >
              <X className="h-5 w-5" />
            </button>

            {passCode ? (
              <div className="text-center py-4 space-y-4">
                <CheckCircle2 className="h-12 w-12 text-emerald-700 mx-auto" />
                <h3 className="font-display text-2xl font-extrabold text-cinema-dark">
                  Seat Reserved!
                </h3>
                <p className="text-sm font-serif text-cinema-ink/85">
                  Your provisional box-office pass for{" "}
                  <strong>{bookingEvent.title}</strong> is saved locally
                  (ready for Firebase sync).
                </p>
                <div className="rounded-xl bg-cinema-dark text-marquee-amber py-3 px-4 font-poster text-2xl tracking-[0.2em]">
                  {passCode}
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  className="w-full rounded-lg bg-cinema-maroon py-2.5 text-sm font-bold uppercase tracking-wider text-parchment-50"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-cinema-maroon">
                    {bookingEvent.day} • {bookingEvent.showType}
                  </span>
                  <h3 className="font-display text-2xl font-extrabold text-cinema-dark">
                    {bookingEvent.title}
                  </h3>
                </div>

                <div className="space-y-3">
                  <input
                    required
                    type="text"
                    placeholder="Team / Participant Name"
                    value={formState.teamName}
                    onChange={(e) =>
                      setFormState({ ...formState, teamName: e.target.value })
                    }
                    className="w-full rounded-lg border border-cinema-maroon/30 bg-parchment-50 px-3.5 py-2.5 text-sm text-cinema-dark focus:border-cinema-maroon focus:outline-none"
                  />
                  <input
                    required
                    type="text"
                    placeholder="Team Leader Full Name"
                    value={formState.leaderName}
                    onChange={(e) =>
                      setFormState({ ...formState, leaderName: e.target.value })
                    }
                    className="w-full rounded-lg border border-cinema-maroon/30 bg-parchment-50 px-3.5 py-2.5 text-sm text-cinema-dark focus:border-cinema-maroon focus:outline-none"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Institute / Personal Email"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    className="w-full rounded-lg border border-cinema-maroon/30 bg-parchment-50 px-3.5 py-2.5 text-sm text-cinema-dark focus:border-cinema-maroon focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      required
                      type="text"
                      placeholder="College / Institute"
                      value={formState.college}
                      onChange={(e) =>
                        setFormState({ ...formState, college: e.target.value })
                      }
                      className="w-full rounded-lg border border-cinema-maroon/30 bg-parchment-50 px-3.5 py-2.5 text-sm text-cinema-dark focus:border-cinema-maroon focus:outline-none"
                    />
                    <input
                      required
                      type="number"
                      min={1}
                      max={15}
                      placeholder="Team Size"
                      value={formState.teamSize}
                      onChange={(e) =>
                        setFormState({ ...formState, teamSize: e.target.value })
                      }
                      className="w-full rounded-lg border border-cinema-maroon/30 bg-parchment-50 px-3.5 py-2.5 text-sm text-cinema-dark focus:border-cinema-maroon focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-cinema-maroon py-3 text-sm font-extrabold uppercase tracking-wider text-marquee-glow hover:bg-cinema-crimson transition"
                >
                  Confirm Pre-Registration
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
