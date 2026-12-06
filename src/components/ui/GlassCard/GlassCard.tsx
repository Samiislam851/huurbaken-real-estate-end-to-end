"use client";

import type { PointerEvent, ReactNode } from "react";
import styles from "./GlassCard.module.css";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  /** Maximum tilt in degrees at the card's edges. */
  maxTilt?: number;
}

// Frosted card for dark sections. Works best with something colourful behind it to blur.
const GlassCard = ({ children, className = "", maxTilt = 4 }: GlassCardProps) => {
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--glow-x", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--glow-y", `${(py * 100).toFixed(1)}%`);

    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Tilt toward the pointer: top edge comes forward when the pointer is near the top, etc.
    el.style.setProperty("--tilt-x", `${((0.5 - py) * maxTilt * 2).toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${((px - 0.5) * maxTilt * 2).toFixed(2)}deg`);
  };

  const onPointerLeave = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--tilt-x", "0deg");
    e.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <article
      className={`${styles.card} ${className}`}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </article>
  );
};

export default GlassCard;
