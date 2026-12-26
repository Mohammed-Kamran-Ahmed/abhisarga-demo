import React from "react";
import Link from "next/link";
import { FEST_INFO } from "@/data/fest";
import { Mail, Phone, MapPin, ArrowUpRight, FileDown } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative bg-[#110706] border-t-2 border-marquee-gold/40 text-parchment-200">
      <div className="h-2.5 w-full filmstrip-edge opacity-65" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-parchment-50 border-2 border-marquee-gold flex items-center justify-center p-1 overflow-hidden">
                <img
                  src="/images/iiit-logo.png"
                  alt="IIIT Sri City Emblem"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-poster text-2xl tracking-wider text-parchment-50">
                  ABHISARGA <span className="text-marquee-amber">2027</span>
                </h3>
                <p className="text-[11px] uppercase tracking-[0.2em] text-marquee-gold">
                  Retro & Indian Cinema
                </p>
              </div>
            </div>
            <p className="text-sm text-parchment-200/80 leading-relaxed font-serif">
              {FEST_INFO.institute} — {FEST_INFO.instituteNote}. Celebrating
              technology, cinema, and culture on{" "}
              <span className="text-marquee-amber font-semibold">
                {FEST_INFO.dates}
              </span>
              .
            </p>
            <div className="flex items-start gap-2 text-xs text-parchment-300/80">
              <MapPin className="h-4 w-4 text-marquee-gold shrink-0 mt-0.5" />
              <span>{FEST_INFO.location}</span>
            </div>
            <a
              href="/brochure/Abhisarga-2027-Sponsorship-Brochure.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-marquee-gold/45 bg-cinema-maroon/40 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-marquee-amber hover:bg-cinema-maroon transition"
            >
              <FileDown className="h-3.5 w-3.5" />
              Sponsorship Brochure (PDF)
            </a>
          </div>

          {/* Box Office Navigation */}
          <div>
            <h4 className="font-display text-base font-bold text-marquee-amber uppercase tracking-widest mb-4">
              Box Office Directory
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: "/", label: "Home — The Grand Premiere" },
                { href: "/#events", label: "Tech & Non-Tech Showtimes" },
                { href: "/hackathon", label: "Hackathons (Agentica • Cosmix)" },
                { href: "/sponsors", label: "Call for Sponsors & Brochure" },
                { href: "/team", label: "Abhisarga Crew & Credits" },
                { href: "/merch", label: "Retro Merch Box Office" },
                { href: "/archive", label: "Abhisarga '26 Photo Archive" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-parchment-200/85 hover:text-marquee-amber transition-colors"
                  >
                    <span>›</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Leads from Brochure */}
          <div>
            <h4 className="font-display text-base font-bold text-marquee-amber uppercase tracking-widest mb-4">
              Direct Intercom
            </h4>
            <ul className="space-y-3 text-sm">
              {FEST_INFO.contact.leads.map((lead) => (
                <li
                  key={lead.phone}
                  className="rounded-lg bg-cinema-velvet/50 border border-marquee-gold/20 px-3.5 py-2.5 flex items-center justify-between"
                >
                  <div>
                    <p className="font-semibold text-parchment-50">{lead.name}</p>
                    <p className="text-[11px] uppercase tracking-wider text-marquee-gold">
                      {lead.role}
                    </p>
                  </div>
                  <a
                    href={`tel:${lead.phone}`}
                    className="inline-flex items-center gap-1 text-xs font-mono text-parchment-100 hover:text-marquee-amber"
                  >
                    <Phone className="h-3.5 w-3.5 text-marquee-amber" />
                    {lead.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Digital Handles */}
          <div>
            <h4 className="font-display text-base font-bold text-marquee-amber uppercase tracking-widest mb-4">
              Studio Channels
            </h4>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${FEST_INFO.contact.email}`}
                className="flex items-center gap-2.5 rounded-lg bg-cinema-maroon/40 border border-marquee-gold/30 p-3 hover:border-marquee-amber transition"
              >
                <Mail className="h-4 w-4 text-marquee-amber shrink-0" />
                <span className="truncate text-parchment-100">
                  {FEST_INFO.contact.email}
                </span>
              </a>

              <div className="grid grid-cols-1 gap-2 pt-1">
                <a
                  href={FEST_INFO.contact.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-md bg-cinema-ink/60 border border-parchment-300/15 px-3 py-2 text-xs hover:border-marquee-gold transition"
                >
                  <span>Instagram: {FEST_INFO.contact.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-marquee-gold" />
                </a>
                <a
                  href={FEST_INFO.contact.x}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-md bg-cinema-ink/60 border border-parchment-300/15 px-3 py-2 text-xs hover:border-marquee-gold transition"
                >
                  <span>X (Twitter): {FEST_INFO.contact.xHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-marquee-gold" />
                </a>
                <a
                  href={FEST_INFO.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-md bg-cinema-ink/60 border border-parchment-300/15 px-3 py-2 text-xs hover:border-marquee-gold transition"
                >
                  <span>LinkedIn: {FEST_INFO.contact.linkedinHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-marquee-gold" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-marquee-gold/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-parchment-300/75">
          <p>
            © 2027 Abhisarga • IIIT Sri City. All rights reserved. Crafted in Retro
            35mm & Real-Time WebGL.
          </p>
          <p className="font-poster tracking-[0.2em] text-marquee-gold">
            MARCH 11TH – 13TH, 2027 • FIRST DAY, FIRST SHOW
          </p>
        </div>
      </div>
    </footer>
  );
}
