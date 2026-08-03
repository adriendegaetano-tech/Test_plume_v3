"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Élément signature du site : un trait de "ligne de marée" dessiné à la main,
 * utilisé comme séparateur entre les sections en écho au rivage de Trouville
 * et à la plume qui donne son nom à l'enseigne.
 */
export function WaveDivider({
  className,
  tone = "navy",
}: {
  className?: string;
  tone?: "navy" | "cream" | "brass";
}) {
  const reduceMotion = useReducedMotion();
  const stroke =
    tone === "cream" ? "#F7F4EE" : tone === "brass" ? "#B08D57" : "#0B2545";

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden py-2 opacity-70",
        className
      )}
      aria-hidden="true"
    >
      <motion.svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className="h-6 w-[140%] max-w-none md:h-8"
        initial={false}
        animate={reduceMotion ? undefined : { x: ["0%", "-6%", "0%"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M0 20 C 60 5, 120 35, 180 20 S 300 5, 360 20 S 480 35, 540 20 S 660 5, 720 20 S 840 35, 900 20 S 1020 5, 1080 20 S 1200 20 1200 20"
          fill="none"
          stroke={stroke}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </motion.svg>
    </div>
  );
}
