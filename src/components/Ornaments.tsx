"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";

/* ------------------------------------------------------------- FolkFlower
   The badge's flower, redrawn as strokes so it can be drawn in on scroll. */

export function FolkFlower({
  size = 84,
  color = "var(--spritz)",
  className,
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  const still = useReducedMotion();
  const draw = (delay: number) =>
    still
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          whileInView: { pathLength: 1, opacity: 1 },
          viewport: { once: true, margin: "-10% 0px" },
          transition: { duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <svg
      width={size}
      height={size * 1.25}
      viewBox="0 0 80 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* stem */}
      <motion.path d="M40 30 V 92" stroke={color} strokeWidth="2.5" strokeLinecap="round" {...draw(0)} />
      {/* petal cup */}
      <motion.path
        d="M24 22 C 24 10, 34 4, 40 12 C 46 4, 56 10, 56 22 C 56 30, 48 34, 40 34 C 32 34, 24 30, 24 22 Z"
        stroke={color}
        strokeWidth="2.5"
        strokeLinejoin="round"
        {...draw(0.25)}
      />
      {/* leaves */}
      <motion.path d="M40 52 C 30 46, 22 46, 14 52 C 22 58, 30 58, 40 52 Z" stroke={color} strokeWidth="2" {...draw(0.5)} />
      <motion.path d="M40 52 C 50 46, 58 46, 66 52 C 58 58, 50 58, 40 52 Z" stroke={color} strokeWidth="2" {...draw(0.55)} />
      <motion.path d="M40 74 C 32 68, 26 68, 20 73 C 26 79, 33 79, 40 74 Z" stroke={color} strokeWidth="2" {...draw(0.7)} />
      <motion.path d="M40 74 C 48 68, 54 68, 60 73 C 54 79, 47 79, 40 74 Z" stroke={color} strokeWidth="2" {...draw(0.75)} />
      {/* side blossoms */}
      <motion.circle cx="12" cy="66" r="3.4" stroke={color} strokeWidth="2" {...draw(0.9)} />
      <motion.circle cx="68" cy="66" r="3.4" stroke={color} strokeWidth="2" {...draw(0.95)} />
    </svg>
  );
}

/* ---------------------------------------------------------------- Bubbles
   The spritz. A sparse field of rising bubbles — pure transform/opacity,
   sized for a hero, disabled under reduced motion. */

type Bubble = {
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
};

/* Deterministic pseudo-random so SSR and client agree. */
function bubbleField(count: number, seed = 7): Bubble[] {
  const out: Bubble[] = [];
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  for (let i = 0; i < count; i++) {
    out.push({
      left: 3 + rand() * 94,
      size: 5 + rand() * 22,
      duration: 9 + rand() * 12,
      delay: -rand() * 20,
      drift: (rand() - 0.5) * 60,
      opacity: 0.25 + rand() * 0.4,
    });
  }
  return out;
}

export function Bubbles({
  count = 18,
  color = "var(--spritz)",
}: {
  count?: number;
  color?: string;
}) {
  const still = useReducedMotion();
  const bubbles = useMemo(() => bubbleField(count), [count]);

  if (still) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {bubbles.map((b, i) => (
        <motion.span
          key={i}
          initial={{ y: "20vh", x: 0, opacity: 0 }}
          animate={{
            y: "-110vh",
            x: b.drift,
            opacity: [0, b.opacity, b.opacity, 0],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            ease: "linear",
            times: [0, 0.12, 0.85, 1],
          }}
          style={{
            position: "absolute",
            bottom: 0,
            left: `${b.left}%`,
            width: b.size,
            height: b.size,
            borderRadius: "50%",
            border: `1.5px solid ${color}`,
            background: "transparent",
          }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------ ScallopEdge
   The badge's scalloped rim as a section divider. `flip` points it down. */

export function ScallopEdge({
  above = "var(--cream)",
  below = "var(--navy)",
}: {
  /** color of the section ending (its scallops hang down) */
  above?: string;
  /** color of the section beginning underneath */
  below?: string;
}) {
  return (
    <div aria-hidden="true" style={{ lineHeight: 0, background: below, marginTop: "-1px" }}>
      <svg
        viewBox="0 0 1200 22"
        preserveAspectRatio="none"
        style={{ width: "100%", height: "clamp(14px, 2.2vw, 26px)", display: "block" }}
      >
        <path
          d={`M0 0 ${Array.from({ length: 30 }, (_, i) => `A 20 20 0 0 1 ${(i + 1) * 40} 0`).join(" ")} Z`}
          fill={above}
        />
      </svg>
    </div>
  );
}
