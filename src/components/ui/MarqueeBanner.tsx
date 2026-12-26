"use client";

import React from "react";

interface MarqueeBannerProps {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}

export function MarqueeBanner({
  title,
  subtitle,
  align = "center",
}: MarqueeBannerProps) {
  const bulbs = Array.from({ length: 14 });

  return (
    <div
      className={`flex flex-col ${
        align === "center" ? "items-center text-center" : "items-start text-left"
      } mb-10`}
    >
      <div className="relative inline-block marquee-frame rounded-xl px-7 py-4 sm:px-10 sm:py-5">
        {/* Top bulb row */}
        <div
          aria-hidden="true"
          className="absolute -top-1.5 left-4 right-4 flex justify-between"
        >
          {bulbs.map((_, i) => (
            <span
              key={`top-${i}`}
              style={{ animationDelay: `${(i % 4) * 0.35}s` }}
              className="h-2.5 w-2.5 rounded-full bg-marquee-glow shadow-[0_0_8px_#FFE18B] animate-bulb-pulse"
            />
          ))}
        </div>

        <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-wide text-parchment-50 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
          {title}
        </h2>

        {/* Bottom bulb row */}
        <div
          aria-hidden="true"
          className="absolute -bottom-1.5 left-4 right-4 flex justify-between"
        >
          {bulbs.map((_, i) => (
            <span
              key={`bot-${i}`}
              style={{ animationDelay: `${((i + 2) % 4) * 0.35}s` }}
              className="h-2.5 w-2.5 rounded-full bg-marquee-glow shadow-[0_0_8px_#FFE18B] animate-bulb-pulse"
            />
          ))}
        </div>
      </div>

      {subtitle && (
        <p className="mt-4 max-w-2xl font-serif text-sm sm:text-base text-parchment-200/85">
          {subtitle}
        </p>
      )}
    </div>
  );
}
