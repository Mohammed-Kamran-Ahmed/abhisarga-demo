"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Ticket } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Talkies Home" },
  { href: "/#events", label: "Showtimes" },
  { href: "/hackathon", label: "Hackathons" },
  { href: "/sponsors", label: "Sponsors" },
  { href: "/team", label: "Credits" },
  { href: "/merch", label: "Merch" },
  { href: "/archive", label: "Archive '26" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cinema-dark/95 backdrop-blur-md border-b border-marquee-gold/35 shadow-[0_8px_30px_rgba(0,0,0,0.65)]"
          : "bg-gradient-to-b from-cinema-dark/95 via-cinema-dark/70 to-transparent border-b border-marquee-gold/15"
      }`}
    >
      {/* Top 35mm cinema ticker bar */}
      <div className="hidden sm:flex items-center justify-between px-6 py-1 bg-cinema-velvet/90 border-b border-marquee-gold/25 text-[11px] tracking-[0.2em] uppercase text-parchment-200">
        <span>IIIT SRI CITY • INSTITUTE OF NATIONAL IMPORTANCE</span>
        <span className="flex items-center gap-2 text-marquee-amber font-semibold">
          <span className="inline-block h-2 w-2 rounded-full bg-marquee-amber animate-pulse" />
          NOW SHOWING • MARCH 11–13, 2027
        </span>
        <span>RETRO & INDIAN CINEMA EDITION</span>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-parchment-50 border-2 border-marquee-gold flex items-center justify-center shadow-[0_0_15px_rgba(229,180,75,0.35)] overflow-hidden p-0.5 group-hover:scale-105 transition-transform duration-300">
            <img
              src="/images/iiit-logo.png"
              alt="IIIT Sri City Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-none">
            <span className="block font-poster text-2xl tracking-wider text-parchment-50 group-hover:text-marquee-amber transition-colors">
              ABHISARGA <span className="text-marquee-amber">2027</span>
            </span>
            <span className="block text-[10px] tracking-[0.22em] uppercase text-parchment-300/80">
              Retro Talkies • IIIT Sri City
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : !link.href.includes("#") && pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 rounded-md text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                  isActive
                    ? "bg-cinema-maroon text-marquee-glow border border-marquee-gold/60 shadow-[0_0_12px_rgba(229,180,75,0.2)]"
                    : "text-parchment-200 hover:text-marquee-amber hover:bg-cinema-maroon/40"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <Link
            href="/sponsors"
            className="hidden sm:inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-marquee-gold to-marquee-amber px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-cinema-dark shadow-[0_0_16px_rgba(245,196,81,0.35)] hover:brightness-110 transition"
          >
            <Ticket className="h-3.5 w-3.5" />
            Sponsor &apos;27
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex items-center justify-center rounded-md border border-marquee-gold/40 bg-cinema-maroon/60 p-2 text-parchment-100 hover:bg-cinema-maroon"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Curtain Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-cinema-dark/98 border-t border-marquee-gold/30 px-4 py-5 space-y-2">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : !link.href.includes("#") && pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`block rounded-md px-4 py-3 text-sm font-semibold uppercase tracking-widest ${
                  isActive
                    ? "bg-cinema-maroon text-marquee-glow border border-marquee-gold/50"
                    : "text-parchment-100 hover:bg-cinema-maroon/40"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/sponsors"
            className="mt-3 flex items-center justify-center gap-2 rounded-md bg-marquee-amber px-4 py-3 text-sm font-extrabold uppercase tracking-wider text-cinema-dark"
          >
            <Ticket className="h-4 w-4" />
            Call for Sponsors & Brochure
          </Link>
        </div>
      )}
    </header>
  );
}
