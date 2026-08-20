"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import Button from "./Button";
import { Bubbles } from "./Ornaments";
import { Reveal, SplitText } from "./motion-primitives";
import s from "./Hero.module.css";

export default function Hero() {
  const still = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : -90]);
  const badgeRotate = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : 10]);

  return (
    <section ref={ref} className={s.hero}>
      <Bubbles count={20} />

      <div className={`shell ${s.inner}`}>
        <div className={s.copy}>
          <Reveal as="p" className={`eyebrow ${s.eyebrow}`}>
            Est. 2024 · Atlanta, Georgia
          </Reveal>

          <h1 className={`display ${s.title}`}>
            <SplitText as="span" className={s.titleLine} text="Something" />
            <SplitText as="span" className={s.titleLine} text="worth" delay={0.08} />
            <em className={s.titleEm}>
              <SplitText as="span" text="celebrating." delay={0.16} />
            </em>
          </h1>

          <Reveal delay={0.35} as="p" className={`lede ${s.lede}`}>
            A boutique social &amp; content studio that takes your business on
            as if it were our own — strategy, content, and a feed that finally
            feels like you.
          </Reveal>

          <Reveal delay={0.5} className={s.actions}>
            <Button href="/work">See the work</Button>
            <Button href="/contact" ghost>
              Book a consult
            </Button>
          </Reveal>
        </div>

        <motion.div
          className={s.badgeWrap}
          style={{ y: badgeY, rotate: badgeRotate }}
        >
          <motion.div
            className={s.badgeFloat}
            animate={still ? undefined : { y: [0, -14, 0], rotate: [-2.5, 1.5, -2.5] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/brand/oval-navy.png"
              alt="Social Spritz scalloped oval badge"
              width={420}
              height={420}
              priority
              className={s.badge}
            />
          </motion.div>
        </motion.div>
      </div>

      <Reveal delay={0.8} className={s.scrollCue}>
        <span className={`brandcaps ${s.cueText}`}>See what's next</span>
        <span className={s.cueLine} aria-hidden="true" />
      </Reveal>
    </section>
  );
}
