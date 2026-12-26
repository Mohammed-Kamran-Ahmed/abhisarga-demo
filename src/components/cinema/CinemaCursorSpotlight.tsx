"use client";

import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";
import { cinemaSharedState } from "@/lib/cinemaState";

export function CinemaCursorSpotlight() {
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24, mass: 0.4 });

  const background = useMotionTemplate`radial-gradient(460px circle at ${smoothX}px ${smoothY}px, rgba(245, 196, 81, 0.14), rgba(158, 27, 30, 0.06) 45%, transparent 75%)`;

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      cinemaSharedState.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      cinemaSharedState.mouseY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ background }}
      className="pointer-events-none fixed inset-0 z-20"
    />
  );
}
