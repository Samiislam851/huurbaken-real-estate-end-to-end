"use client";

import Link from "next/link";
import type { PointerEvent, ReactNode } from "react";
import styles from "./MagneticCtaButton.module.css";

interface MagneticCtaButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
}

// How far (px) the button drifts toward the pointer at its edges.
const PULL_X = 10;
const PULL_Y = 6;

const Arrow = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
    <path
      d="M4.5 11.5l7-7M5.5 4.5h6v6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MagneticCtaButton = ({ href, children, className = "" }: MagneticCtaButtonProps) => {
  // The hover fill grows from where the pointer enters and stays anchored there.
  const onPointerEnter = (e: PointerEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
    el.style.setProperty("--spot-size", `${Math.ceil(Math.hypot(rect.width, rect.height) * 2)}px`);
  };

  const onPointerMove = (e: PointerEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.style.setProperty("--pull-x", `${((x / rect.width - 0.5) * PULL_X).toFixed(2)}px`);
    el.style.setProperty("--pull-y", `${((y / rect.height - 0.5) * PULL_Y).toFixed(2)}px`);
  };

  const onPointerLeave = (e: PointerEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.setProperty("--pull-x", "0px");
    e.currentTarget.style.setProperty("--pull-y", "0px");
  };

  return (
    <Link
      href={href}
      className={`${styles.cta} ${className}`}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <span>{children}</span>
      <span className={styles.arrowChip}>
        <Arrow className={`${styles.arrow} ${styles.arrowOut}`} />
        <Arrow className={`${styles.arrow} ${styles.arrowIn}`} />
      </span>
    </Link>
  );
};

export default MagneticCtaButton;
