"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { TEAM_MEMBERS, Department } from "@/data/team";
import { FEST_INFO } from "@/data/fest";
import { MarqueeBanner } from "@/components/ui/MarqueeBanner";
import { Tilt3DCard } from "@/components/cinema/Tilt3DCard";
import { StoryReveal } from "@/components/cinema/StoryReveal";
import { Film, Phone, Mail, Clapperboard } from "lucide-react";

const AmbientCinemaBackdropCanvas = dynamic(
  () =>
    import("@/components/three/AmbientCinemaBackdropCanvas").then(
      (mod) => mod.AmbientCinemaBackdropCanvas
    ),
  { ssr: false }
);

const DEPARTMENTS: Department[] = [
  "All",
  "Executive",
  "Sponsorship",
  "Technical",
  "Cultural",
  "Design & Media",
];

export default function TeamPage() {
  const [department, setDepartment] = useState<Department>("All");

  const filtered = TEAM_MEMBERS.filter(
    (m) => department === "All" || m.department === department
  );

  return (
    <div className="relative pt-28 pb-20 bg-cinema-dark min-h-screen">
      <AmbientCinemaBackdropCanvas />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MarqueeBanner
          title="ABHISARGA CREW • PRODUCTION CREDITS"
          subtitle={`Powered by ${FEST_INFO.crewCount} dedicated IIIT Sri City students turning the 2027 Retro & Indian Cinema vision into reality.`}
        />

        {/* Department Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setDepartment(dept)}
              className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider border transition ${
                department === dept
                  ? "bg-gradient-to-r from-marquee-gold to-marquee-amber text-cinema-dark border-marquee-amber shadow-lg"
                  : "bg-cinema-velvet/50 text-parchment-200 border-marquee-gold/30 hover:border-marquee-gold"
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Credits Cards */}
        <StoryReveal variant="tiltUp">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((member) => (
              <Tilt3DCard key={member.id} intensity={11} className="rounded-2xl h-full">
                <article className="h-full rounded-2xl parchment-surface border-2 border-marquee-gold/80 p-6 flex flex-col justify-between shadow-xl">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="h-14 w-14 rounded-full bg-cinema-maroon border-2 border-marquee-gold flex items-center justify-center font-poster text-2xl tracking-wider text-marquee-amber shadow-inner shrink-0">
                          {member.initials}
                        </div>
                        <div>
                          <span className="inline-block rounded bg-cinema-maroon/15 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-cinema-maroon">
                            {member.department}
                          </span>
                          <h3 className="font-display text-xl font-extrabold text-cinema-dark mt-1">
                            {member.name}
                          </h3>
                          <p className="text-xs font-bold text-cinema-maroon">
                            {member.role}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-cinema-maroon/20 space-y-1.5 text-xs text-cinema-ink">
                      <p className="flex items-center gap-2 font-serif">
                        <Clapperboard className="h-3.5 w-3.5 text-cinema-maroon shrink-0" />
                        <span>
                          <strong>Studio Credit:</strong> {member.creditTitle}
                        </span>
                      </p>
                      <p className="flex items-center gap-2 font-serif">
                        <Film className="h-3.5 w-3.5 text-cinema-maroon shrink-0" />
                        <span>
                          <strong>Retro Pick:</strong> {member.favoriteFilm}
                        </span>
                      </p>
                    </div>
                  </div>

                  {(member.phone || member.email) && (
                    <div className="mt-5 pt-3 border-t border-dashed border-cinema-maroon/30 flex flex-wrap gap-3 text-xs">
                      {member.phone && (
                        <a
                          href={`tel:${member.phone}`}
                          className="inline-flex items-center gap-1.5 font-mono font-semibold text-cinema-maroon hover:underline"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          {member.phone}
                        </a>
                      )}
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="inline-flex items-center gap-1.5 font-mono text-cinema-ink hover:text-cinema-maroon"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          Email
                        </a>
                      )}
                    </div>
                  )}
                </article>
              </Tilt3DCard>
            ))}
          </div>
        </StoryReveal>
      </div>
    </div>
  );
}
