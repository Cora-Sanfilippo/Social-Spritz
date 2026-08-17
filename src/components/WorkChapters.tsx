"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import { CHAPTERS, type Chapter } from "@/lib/content";
import { Reveal, SplitText } from "./motion-primitives";
import SpotGame from "./SpotGame";
import s from "./WorkChapters.module.css";

/* Each chapter wears its client's palette via CSS custom properties.
   All ink/muted pairs are measured ≥4.5:1 on their wash; accents are
   label-only. See content.ts. */

export default function WorkChapters() {
  return (
    <>
      <nav className={`shell ${s.index}`} aria-label="Clients on this page">
        {CHAPTERS.map((c, i) => (
          <Reveal key={c.slug} delay={i * 0.05} as="div">
            <Link href={`#${c.slug}`} className={`brandcaps ${s.indexLink}`}>
              {c.client}
            </Link>
          </Reveal>
        ))}
      </nav>

      {CHAPTERS.map((c, i) => (
        <ChapterBlock key={c.slug} chapter={c} flip={i % 2 === 1} />
      ))}
    </>
  );
}

function ChapterBlock({ chapter, flip }: { chapter: Chapter; flip: boolean }) {
  const still = useReducedMotion();

  return (
    <section
      id={chapter.slug}
      className={`section ${s.chapter}`}
      style={
        {
          "--wc-wash": chapter.theme.wash,
          "--wc-ink": chapter.theme.ink,
          "--wc-muted": chapter.theme.muted,
          "--wc-accent": chapter.theme.accent,
        } as React.CSSProperties
      }
      aria-labelledby={`${chapter.slug}-t`}
    >
      <div className={`shell ${s.chapterGrid} ${flip ? s.flip : ""}`}>
        <header className={s.chapterHead}>
          <Reveal as="p" className={`brandcaps ${s.field}`}>
            {chapter.field}
          </Reveal>
          <SplitText
            as="h2"
            className={`display ${s.client}`}
            text={chapter.client}
          />
          <span id={`${chapter.slug}-t`} className="sr-only">
            {chapter.client}
          </span>
          <Reveal as="p" delay={0.1} className={`forum ${s.place}`}>
            {chapter.place}
          </Reveal>
          <Reveal as="p" delay={0.18} className={s.story}>
            {chapter.story}
          </Reveal>
        </header>

        <div className={s.gallery}>
          {chapter.video && (
            <motion.figure
              className={`${s.frame} ${s.videoFrame}`}
              initial={still ? undefined : { opacity: 0, y: 40, rotate: -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: -1.2 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <video
                src={chapter.video}
                muted
                loop
                playsInline
                autoPlay
                className={s.media}
                aria-label={`${chapter.client} short-form video content`}
              />
              <figcaption className={`brandcaps ${s.frameCap}`}>Reel</figcaption>
            </motion.figure>
          )}

          {chapter.images.map((img, i) => (
            <motion.figure
              key={img.src}
              className={`${s.frame} lift`}
              style={{ aspectRatio: img.ratio }}
              initial={still ? undefined : { opacity: 0, y: 40, rotate: 0 }}
              whileInView={{
                opacity: 1,
                y: 0,
                rotate: (i % 3) - 1 + (flip ? -0.5 : 0.5),
              }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{
                duration: 0.8,
                delay: i * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={430}
                height={640}
                className={s.media}
                sizes="(min-width: 60rem) 24vw, 46vw"
              />
            </motion.figure>
          ))}

          {chapter.spotGame && (
            <SpotGame
              game={chapter.spotGame}
              frameClassName={`${s.frame} lift`}
              rotate={(chapter.images.length % 3) - 1 + (flip ? -0.5 : 0.5)}
              delay={chapter.images.length * 0.07}
            />
          )}
        </div>
      </div>

      {chapter.wide && (
        <Reveal className={`shell ${s.wideWrap}`}>
          <figure className={s.browser}>
            <span className={s.browserBar} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <Image
              src={chapter.wide.src}
              alt={chapter.wide.alt}
              width={1400}
              height={700}
              className={s.wideImg}
              sizes="92vw"
            />
          </figure>
        </Reveal>
      )}
    </section>
  );
}
