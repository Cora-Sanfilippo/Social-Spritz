"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

import type { SpotGame as SpotGameContent } from "@/lib/content";
import s from "./SpotGame.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

/* Reuses the chapter gallery's .frame look (passed in as frameClassName) so
   this stays one visual system with the rest of the grid — only the
   crossfade toggle inside is bespoke. */

export default function SpotGame({
  game,
  frameClassName,
  rotate,
  delay,
}: {
  game: SpotGameContent;
  frameClassName: string;
  rotate: number;
  delay: number;
}) {
  const [solved, setSolved] = useState(false);
  const still = useReducedMotion();

  return (
    <motion.figure
      className={frameClassName}
      style={{ aspectRatio: game.find.ratio }}
      initial={still ? undefined : { opacity: 0, y: 40, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      <button
        type="button"
        className={s.toggle}
        onClick={() => setSolved((v) => !v)}
        aria-pressed={solved}
      >
        <span className={s.stack}>
          <Image
            src={game.find.src}
            alt={game.find.alt}
            width={430}
            height={640}
            className={s.media}
            sizes="(min-width: 60rem) 24vw, 46vw"
          />
          <Image
            src={game.solved.src}
            alt={game.solved.alt}
            width={430}
            height={640}
            className={`${s.media} ${s.solvedImg} ${solved ? s.visible : ""}`}
            sizes="(min-width: 60rem) 24vw, 46vw"
          />
        </span>
        <span className={`brandcaps ${s.badge} ${solved ? s.badgeSolved : ""}`}>
          {solved ? "Solved — tap to hide" : game.prompt}
        </span>
      </button>
    </motion.figure>
  );
}
