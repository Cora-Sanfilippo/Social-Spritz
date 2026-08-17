"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

import Button from "./Button";
import { Reveal, SplitText } from "./motion-primitives";
import s from "./WorkCollage.module.css";

/* Home-page proof: a drifting collage of real deliverables. Each card
   parallaxes at its own rate, so the wall feels loose, not gridded. */

const CARDS = [
  { src: "/work/bge/time.jpg", alt: "Big Green Egg — TIME World's Best Brands story", client: "Big Green Egg", speed: -60, rotate: -3 },
  { src: "/work/dues/med-students.jpg", alt: "DUES by EJ — med student must-haves", client: "DUES by EJ", speed: 40, rotate: 2 },
  { src: "/work/weekender/sunset-yoga.jpg", alt: "Weekender — sunset yoga event post", client: "Weekender", speed: -30, rotate: 1.5 },
  { src: "/work/rhys/slow-flow.jpg", alt: "Red Hot Yoga — slow flow class spotlight", client: "Red Hot Yoga", speed: 65, rotate: -2 },
  { src: "/work/base/glowing-skin.jpg", alt: "BASE — glowing skin loading", client: "BASE", speed: -45, rotate: 2.5 },
  { src: "/work/afa/cal-dreaming.jpg", alt: "Atlanta First Agency — California Dreaming zine", client: "AFA", speed: 30, rotate: -1.5 },
];

export default function WorkCollage() {
  const still = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <section className={`section ${s.section}`} ref={ref} aria-labelledby="collage-t">
      <div className={`shell ${s.head}`}>
        <Reveal as="p" className="eyebrow">
          The proof
        </Reveal>
        <SplitText as="h2" className={`display ${s.title}`} text="Real feeds. Real brands. Real work." />
        <span id="collage-t" className="sr-only">
          Selected work
        </span>
        <Reveal as="p" delay={0.15} className={`lede ${s.lede}`}>
          From a national grill icon to the yoga studio down the street — every
          post below shipped to a real audience.
        </Reveal>
      </div>

      <div className={`shell ${s.wall}`}>
        {CARDS.map((c, i) => (
          <CollageCard key={c.src} card={c} index={i} progress={scrollYProgress} still={!!still} />
        ))}
      </div>

      <Reveal className={s.more}>
        <Button href="/work">Tour the whole portfolio</Button>
      </Reveal>
    </section>
  );
}

function CollageCard({
  card,
  index,
  progress,
  still,
}: {
  card: (typeof CARDS)[number];
  index: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  still: boolean;
}) {
  const y = useTransform(progress, [0, 1], [0, still ? 0 : card.speed]);

  return (
    <motion.figure
      className={`${s.card} lift`}
      style={{ y, rotate: card.rotate, gridArea: `c${index + 1}` }}
    >
      <Image
        src={card.src}
        alt={card.alt}
        width={420}
        height={640}
        className={s.img}
        sizes="(min-width: 60rem) 22vw, 44vw"
      />
      <figcaption className={`brandcaps ${s.cap}`}>{card.client}</figcaption>
    </motion.figure>
  );
}
