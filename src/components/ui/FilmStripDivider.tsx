import React from "react";

export function FilmStripDivider({ label }: { label?: string }) {
  return (
    <div className="relative w-full py-3 bg-[#120706] border-y border-marquee-gold/30 select-none overflow-hidden">
      <div className="h-3 w-full filmstrip-edge opacity-80" />
      {label && (
        <div className="my-1.5 flex items-center justify-center gap-4 px-4">
          <span className="h-[1px] flex-1 max-w-24 bg-marquee-gold/40" />
          <span className="font-poster tracking-[0.28em] text-xs sm:text-sm text-marquee-amber uppercase">
            {label}
          </span>
          <span className="h-[1px] flex-1 max-w-24 bg-marquee-gold/40" />
        </div>
      )}
      <div className="h-3 w-full filmstrip-edge opacity-80" />
    </div>
  );
}
