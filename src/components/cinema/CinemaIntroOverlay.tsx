"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clapperboard, SkipForward } from "lucide-react";

export function CinemaIntroOverlay() {
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState<number | "ACTION!">(3);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const startReel = useCallback(() => {
    clearTimers();
    setCount(3);
    setVisible(true);

    const t1 = window.setTimeout(() => setCount(2), 650);
    const t2 = window.setTimeout(() => setCount(1), 1300);
    const t3 = window.setTimeout(() => setCount("ACTION!"), 1950);
    const t4 = window.setTimeout(() => setVisible(false), 2750);
    timersRef.current = [t1, t2, t3, t4];
  }, [clearTimers]);

  useEffect(() => {
    try {
      const seen = window.sessionStorage.getItem("abhisarga27_intro_seen");
      if (!seen) {
        window.sessionStorage.setItem("abhisarga27_intro_seen", "1");
        startReel();
      }
    } catch {
      // Ignore sessionStorage errors
    }

    const onReplay = () => startReel();
    window.addEventListener("abhisarga:replay-intro", onReplay);
    return () => {
      clearTimers();
      window.removeEventListener("abhisarga:replay-intro", onReplay);
    };
  }, [startReel, clearTimers]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#120605]"
        >
          {/* Left Velvet Curtain */}
          <motion.div
            initial={{ x: "0%" }}
            animate={{ x: count === "ACTION!" ? "-100%" : "0%" }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-[repeating-linear-gradient(90deg,#4A090B_0px,#7B1113_28px,#320506_56px)] border-r-4 border-marquee-gold/70 shadow-[20px_0_60px_rgba(0,0,0,0.85)] z-10"
          />

          {/* Right Velvet Curtain */}
          <motion.div
            initial={{ x: "0%" }}
            animate={{ x: count === "ACTION!" ? "100%" : "0%" }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-[repeating-linear-gradient(90deg,#320506_0px,#7B1113_28px,#4A090B_56px)] border-l-4 border-marquee-gold/70 shadow-[-20px_0_60px_rgba(0,0,0,0.85)] z-10"
          />

          {/* Vintage Spotlight Video Frame + 35mm Film Leader Dial */}
          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.15, opacity: 0 }}
            className="relative z-20 flex flex-col items-center text-center px-6 max-w-xl w-full"
          >
            <div className="relative w-full max-w-md aspect-video rounded-2xl overflow-hidden border-[3px] border-marquee-gold shadow-[0_0_70px_rgba(245,196,81,0.45)] bg-cinema-dark">
              <video
                src="/videos/retro-yellow-loader-script.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-radial from-transparent via-cinema-dark/25 to-cinema-dark/70" />

              {/* Compact Top-Right 35mm Leader Countdown Badge */}
              <div className="absolute top-3 right-3 h-14 w-14 rounded-full border-2 border-marquee-gold bg-cinema-dark/85 backdrop-blur-sm flex items-center justify-center shadow-[0_0_24px_rgba(245,196,81,0.5)]">
                <div className="absolute inset-1.5 rounded-full border border-dashed border-parchment-200/40 animate-spin" />
                <span className="font-poster text-xl tracking-wider text-marquee-amber">
                  {count}
                </span>
              </div>

              {/* Bottom Stamp */}
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.22em] text-parchment-50 bg-cinema-dark/75 backdrop-blur-sm rounded-md px-3 py-1.5 border border-marquee-gold/30">
                <span className="inline-flex items-center gap-1.5">
                  <Clapperboard className="h-3.5 w-3.5 text-marquee-amber" />
                  ABHISARGA TALKIES
                </span>
                <span className="text-marquee-amber">MAR 11–13, 2027</span>
              </div>
            </div>
          </motion.div>

          <button
            type="button"
            onClick={() => {
              clearTimers();
              setVisible(false);
            }}
            className="absolute bottom-8 right-8 z-30 inline-flex items-center gap-1.5 rounded-full bg-cinema-dark/85 border border-marquee-gold/50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-marquee-amber hover:bg-cinema-maroon transition"
          >
            Skip Reel
            <SkipForward className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
