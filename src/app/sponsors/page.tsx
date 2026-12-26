"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import {
  SPONSORSHIP_TIERS,
  BENEFIT_MATRIX,
  ADDITIONAL_PARTNERS,
  PREVIOUS_SPONSORS,
  SponsorshipTier,
} from "@/data/sponsors";
import { FEST_INFO } from "@/data/fest";
import { MarqueeBanner } from "@/components/ui/MarqueeBanner";
import { FilmStripDivider } from "@/components/ui/FilmStripDivider";
import { Tilt3DCard } from "@/components/cinema/Tilt3DCard";
import { StoryReveal } from "@/components/cinema/StoryReveal";
import { submitSponsorInquiry } from "@/lib/services/dataAdapter";

const AmbientCinemaBackdropCanvas = dynamic(
  () =>
    import("@/components/three/AmbientCinemaBackdropCanvas").then(
      (mod) => mod.AmbientCinemaBackdropCanvas
    ),
  { ssr: false }
);
import {
  CheckCircle2,
  Sparkles,
  FileText,
  FileDown,
  Phone,
  Mail,
  Send,
  Printer,
} from "lucide-react";

export default function SponsorsPage() {
  const [selectedTier, setSelectedTier] = useState<SponsorshipTier["id"]>("title");
  const [inquiry, setInquiry] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    tierInterest: "Title Sponsor (25 Lakhs)",
    message: "",
  });
  const [refId, setRefId] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await submitSponsorInquiry(inquiry);
    if (res.ok) {
      setRefId(res.referenceId);
    }
  }

  return (
    <div className="relative pt-28 pb-20 bg-cinema-dark min-h-screen">
      <AmbientCinemaBackdropCanvas />
      {/* Header Banner */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-14">
        <MarqueeBanner
          title="CALL FOR SPONSORS • ABHISARGA '27"
          subtitle="Partner with IIIT Sri City's flagship Retro & Indian Cinema Techno-Cultural Fest (March 11th–13th, 2027) and connect with 3500+ registrations across 70+ institutes."
        />

        {/* Quick Brochure Summary Action Bar */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <a
            href="#inquiry"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-marquee-gold to-marquee-amber px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-cinema-dark shadow-[0_0_24px_rgba(245,196,81,0.35)] hover:brightness-110 transition"
          >
            <Send className="h-4 w-4" />
            Submit Sponsorship Interest
          </a>
          <a
            href="/brochure/Abhisarga-2027-Sponsorship-Brochure.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-cinema-maroon border border-marquee-gold px-5 py-3 text-sm font-bold uppercase tracking-wider text-marquee-glow hover:bg-cinema-crimson transition shadow-lg"
          >
            <FileDown className="h-4 w-4 text-marquee-amber" />
            Download Official Brochure (PDF)
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg border border-marquee-gold/60 bg-cinema-maroon/60 px-5 py-3 text-sm font-bold uppercase tracking-wider text-parchment-50 hover:bg-cinema-crimson transition"
          >
            <Printer className="h-4 w-4 text-marquee-amber" />
            Print / Save Brochure View
          </button>
          <a
            href="#benefits-matrix"
            className="inline-flex items-center gap-2 rounded-lg border border-parchment-300/30 bg-cinema-ink/70 px-5 py-3 text-sm font-semibold text-parchment-100 hover:border-marquee-gold transition"
          >
            <FileText className="h-4 w-4 text-marquee-amber" />
            View 17-Point Benefits Matrix
          </a>
        </div>

        {/* Sponsorship Tiers Grid */}
        <StoryReveal variant="tiltUp">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPONSORSHIP_TIERS.map((tier) => {
              const isSelected = selectedTier === tier.id;
              return (
                <Tilt3DCard key={tier.id} intensity={11} className="rounded-2xl">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTier(tier.id);
                      setInquiry((prev) => ({
                        ...prev,
                        tierInterest: `${tier.name} (${tier.amount})`,
                      }));
                    }}
                    className={`w-full h-full text-left rounded-2xl p-6 transition-all border-2 ${
                      isSelected
                        ? "parchment-surface border-marquee-amber ring-4 ring-marquee-amber/30"
                        : "parchment-surface border-cinema-maroon/50 opacity-95 hover:opacity-100"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-cinema-dark border border-cinema-dark/20"
                        style={{ backgroundColor: tier.badgeColor }}
                      >
                        <Sparkles className="h-3 w-3" />
                        {tier.name}
                      </span>
                      {tier.highlighted && (
                        <span className="text-[10px] font-bold uppercase tracking-widest text-cinema-maroon">
                          ★ Presenting
                        </span>
                      )}
                    </div>

                    <p className="mt-4 font-poster text-4xl tracking-wide text-cinema-maroon">
                      ₹ {tier.amount}
                    </p>
                    <p className="mt-2 font-serif text-sm text-cinema-ink/85">
                      {tier.tagline}
                    </p>
                    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-cinema-maroon">
                      {isSelected
                        ? "✓ Highlighted in Matrix Below"
                        : "Click to inspect tier benefits →"}
                    </p>
                  </button>
                </Tilt3DCard>
              );
            })}
          </div>
        </StoryReveal>
      </section>

      <FilmStripDivider label="BROCHURE BENEFITS MATRIX • PAGES 8 & 9" />

      {/* Full 17-Row Sponsorship Benefits Matrix */}
      <section
        id="benefits-matrix"
        className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16"
      >
        <div className="mb-8 text-center">
          <h3 className="font-display text-3xl font-extrabold text-parchment-50">
            Sponsorship Benefits Breakdown
          </h3>
          <p className="mt-2 font-serif text-sm text-parchment-200/80">
            Click any tier above to spotlight its column across all 17 deliverables.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border-2 border-marquee-gold/60 parchment-surface shadow-2xl">
          <table className="w-full min-w-[780px] text-left border-collapse">
            <thead>
              <tr className="bg-cinema-maroon text-parchment-50">
                <th className="py-4 px-5 font-display text-base font-bold border-b border-marquee-gold/40">
                  Deliverable / Benefit
                </th>
                {SPONSORSHIP_TIERS.map((tier) => (
                  <th
                    key={tier.id}
                    className={`py-4 px-3 text-center font-poster tracking-wider text-base border-b border-marquee-gold/40 transition ${
                      selectedTier === tier.id
                        ? "bg-marquee-amber text-cinema-dark"
                        : ""
                    }`}
                  >
                    <div>{tier.name.replace(" Sponsor", "")}</div>
                    <div className="text-[11px] font-sans font-bold opacity-85">
                      {tier.amount}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {BENEFIT_MATRIX.map((row, idx) => (
                <tr
                  key={row.id}
                  className={
                    idx % 2 === 0
                      ? "bg-parchment-50/70"
                      : "bg-parchment-200/45"
                  }
                >
                  <td className="py-3.5 px-5 text-sm font-semibold text-cinema-dark border-b border-cinema-maroon/15">
                    {row.benefit}
                  </td>
                  {SPONSORSHIP_TIERS.map((tier) => {
                    const included = row.tiers[tier.id];
                    return (
                      <td
                        key={`${row.id}-${tier.id}`}
                        className={`py-3.5 px-3 text-center border-b border-cinema-maroon/15 ${
                          selectedTier === tier.id
                            ? "bg-marquee-gold/20"
                            : ""
                        }`}
                      >
                        {included ? (
                          <CheckCircle2 className="h-5 w-5 text-cinema-maroon mx-auto" />
                        ) : (
                          <span className="text-cinema-sepia/30 font-bold">—</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <FilmStripDivider label="ADDITIONAL PARTNER MODALITIES • ₹1 LAKH EACH" />

      {/* Additional Partners */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h3 className="font-display text-3xl font-extrabold text-parchment-50">
            Additional Partner Categories
          </h3>
          <p className="mt-2 font-serif text-sm text-parchment-200/80 max-w-2xl mx-auto">
            Become a valued partner of IIIT Sri City&apos;s annual Techno-Cultural Fest
            through targeted ₹1 Lakh category sponsorships.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ADDITIONAL_PARTNERS.map((partner) => (
            <div
              key={partner.name}
              className="rounded-xl bg-cinema-velvet/55 border border-marquee-gold/35 p-4 flex flex-col justify-between hover:border-marquee-amber transition"
            >
              <div>
                <span className="inline-block rounded bg-marquee-amber/20 border border-marquee-amber/40 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-marquee-amber">
                  ₹ {partner.fee}
                </span>
                <h4 className="mt-2 font-display text-base font-bold text-parchment-50">
                  {partner.name}
                </h4>
              </div>
              <p className="mt-2 text-xs text-parchment-200/80 font-serif">
                {partner.note}
              </p>
            </div>
          ))}
        </div>

        {/* Previous Sponsors Grid */}
        <div className="mt-16 rounded-2xl bg-[#110706] border border-marquee-gold/25 p-6 sm:p-8">
          <h4 className="font-poster text-2xl tracking-widest text-marquee-amber text-center mb-6">
            OUR PREVIOUS SPONSORS WALL
          </h4>
          <div className="flex flex-wrap justify-center gap-2.5">
            {PREVIOUS_SPONSORS.map((s) => (
              <span
                key={s.id}
                className="rounded-lg bg-parchment-100/95 text-cinema-dark px-3.5 py-1.5 text-xs font-bold border border-marquee-gold/60"
              >
                {s.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsorship Inquiry Form + Direct Contacts */}
      <section
        id="inquiry"
        className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 parchment-surface rounded-2xl border-2 border-marquee-gold p-6 sm:p-8">
            {refId ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="h-14 w-14 text-emerald-700 mx-auto" />
                <h3 className="font-display text-3xl font-extrabold text-cinema-dark">
                  Proposal Request Logged!
                </h3>
                <p className="font-serif text-sm text-cinema-ink/85 max-w-md mx-auto">
                  Saved locally (ready for Firestore sync). Our sponsorship team
                  will reach out shortly, or contact{" "}
                  <strong>{FEST_INFO.contact.email}</strong> directly.
                </p>
                <div className="inline-block rounded-xl bg-cinema-dark px-6 py-3 font-poster text-2xl tracking-[0.2em] text-marquee-amber">
                  REF: {refId}
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => setRefId(null)}
                    className="mt-2 rounded-lg bg-cinema-maroon px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-parchment-50"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-display text-2xl font-extrabold text-cinema-maroon">
                  Partner With Abhisarga 2027
                </h3>
                <p className="font-serif text-sm text-cinema-ink/80">
                  Leave your details and preferred tier — our sponsorship committee
                  will share the customized deck and MOU.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="Organization / Brand Name"
                    value={inquiry.companyName}
                    onChange={(e) =>
                      setInquiry({ ...inquiry, companyName: e.target.value })
                    }
                    className="rounded-lg border border-cinema-maroon/30 bg-parchment-50 px-3.5 py-2.5 text-sm text-cinema-dark focus:border-cinema-maroon focus:outline-none"
                  />
                  <input
                    required
                    type="text"
                    placeholder="Contact Person Name"
                    value={inquiry.contactPerson}
                    onChange={(e) =>
                      setInquiry({ ...inquiry, contactPerson: e.target.value })
                    }
                    className="rounded-lg border border-cinema-maroon/30 bg-parchment-50 px-3.5 py-2.5 text-sm text-cinema-dark focus:border-cinema-maroon focus:outline-none"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Work Email"
                    value={inquiry.email}
                    onChange={(e) =>
                      setInquiry({ ...inquiry, email: e.target.value })
                    }
                    className="rounded-lg border border-cinema-maroon/30 bg-parchment-50 px-3.5 py-2.5 text-sm text-cinema-dark focus:border-cinema-maroon focus:outline-none"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Phone Number"
                    value={inquiry.phone}
                    onChange={(e) =>
                      setInquiry({ ...inquiry, phone: e.target.value })
                    }
                    className="rounded-lg border border-cinema-maroon/30 bg-parchment-50 px-3.5 py-2.5 text-sm text-cinema-dark focus:border-cinema-maroon focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-cinema-maroon mb-1">
                    Interested Sponsorship Tier / Partner Category
                  </label>
                  <select
                    value={inquiry.tierInterest}
                    onChange={(e) =>
                      setInquiry({ ...inquiry, tierInterest: e.target.value })
                    }
                    className="w-full rounded-lg border border-cinema-maroon/30 bg-parchment-50 px-3.5 py-2.5 text-sm text-cinema-dark focus:border-cinema-maroon focus:outline-none"
                  >
                    {SPONSORSHIP_TIERS.map((t) => (
                      <option key={t.id} value={`${t.name} (${t.amount})`}>
                        {t.name} — ₹ {t.amount}
                      </option>
                    ))}
                    <option value="Additional Partner (1 Lakh)">
                      Additional Partner Modality — ₹ 1 Lakh
                    </option>
                  </select>
                </div>

                <textarea
                  rows={3}
                  placeholder="Custom deliverables, booth ideas, or notes..."
                  value={inquiry.message}
                  onChange={(e) =>
                    setInquiry({ ...inquiry, message: e.target.value })
                  }
                  className="w-full rounded-lg border border-cinema-maroon/30 bg-parchment-50 px-3.5 py-2.5 text-sm text-cinema-dark focus:border-cinema-maroon focus:outline-none"
                />

                <button
                  type="submit"
                  className="w-full rounded-lg bg-cinema-maroon py-3.5 text-sm font-extrabold uppercase tracking-wider text-marquee-glow hover:bg-cinema-crimson transition"
                >
                  Send Sponsorship Inquiry
                </button>
              </form>
            )}
          </div>

          {/* Direct Contact Card from Brochure Page 12 */}
          <div className="lg:col-span-5 rounded-2xl marquee-frame p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h3 className="font-display text-2xl font-extrabold text-parchment-50">
                Direct Sponsorship Desk
              </h3>
              <a
                href={`mailto:${FEST_INFO.contact.email}`}
                className="flex items-center gap-3 rounded-xl bg-cinema-dark/70 border border-marquee-gold/30 p-3.5 text-sm text-marquee-amber hover:border-marquee-amber transition"
              >
                <Mail className="h-5 w-5 shrink-0" />
                <span className="font-mono break-all">
                  {FEST_INFO.contact.email}
                </span>
              </a>

              <div className="space-y-2.5 pt-2">
                {FEST_INFO.contact.leads.map((lead) => (
                  <div
                    key={lead.phone}
                    className="flex items-center justify-between rounded-xl bg-cinema-dark/55 border border-marquee-gold/20 px-4 py-3"
                  >
                    <div>
                      <p className="font-bold text-parchment-50">{lead.name}</p>
                      <p className="text-[11px] uppercase tracking-widest text-marquee-gold">
                        {lead.role}
                      </p>
                    </div>
                    <a
                      href={`tel:${lead.phone}`}
                      className="inline-flex items-center gap-1.5 font-mono text-sm text-marquee-amber hover:underline"
                    >
                      <Phone className="h-4 w-4" />
                      {lead.phone}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs font-serif text-parchment-200/80 border-t border-marquee-gold/20 pt-4">
              Official Sponsorship Brochure Data • Abhisarga 2027 (IIIT Sri City,
              March 11th–13th, 2027).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
