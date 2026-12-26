"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface StoryRevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: "curtain" | "reel" | "tiltUp";
}

export function StoryReveal({
  children,
  className = "",
  variant = "tiltUp",
}: StoryRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "start 38%"],
  });

  const rotateX = useTransform(
    scrollYProgress,
    [0, 1],
    variant === "tiltUp" ? [14, 0] : [8, 0]
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    variant === "curtain" ? [0.9, 1] : [0.94, 1]
  );
  const opacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.15, 0.85, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [48, 0]);

  return (
    <div ref={ref} style={{ perspective: "1200px" }} className={className}>
      <motion.div
        style={{
          rotateX,
          scale,
          opacity,
          y,
          transformStyle: "preserve-3d",
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
