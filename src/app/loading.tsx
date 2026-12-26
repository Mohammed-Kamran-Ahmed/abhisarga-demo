import React from "react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cinema-dark/95 backdrop-blur-md p-6">
      <div className="relative w-full max-w-md aspect-video rounded-2xl overflow-hidden border-2 border-marquee-gold shadow-[0_0_50px_rgba(245,196,81,0.35)]">
        <video
          src="/videos/retro-film-reel-loader.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
        />
      </div>
      <p className="mt-4 font-poster text-xl tracking-[0.28em] text-marquee-amber uppercase">
        Threading 35mm Reel • Abhisarga 2027
      </p>
    </div>
  );
}
