import type { Metadata } from "next";
import Image from "next/image";

import PageHero from "@/components/PageHero";
import Ethos from "@/components/Ethos";
import Marquee from "@/components/Marquee";
import CTA from "@/components/CTA";
import { Reveal } from "@/components/motion-primitives";
import { ScallopEdge } from "@/components/Ornaments";
import s from "./studio.module.css";

export const metadata: Metadata = {
  title: "The Studio",
  description:
    "Social Spritz is a boutique social & content studio in Atlanta — founded in 2024, built on retail roots, and featured in VoyageATL.",
};

const FACTS = [
  { k: "Founded", v: "2024" },
  { k: "Based in", v: "Atlanta, GA" },
  { k: "Shape", v: "Boutique, by design" },
  { k: "Featured in", v: "VoyageATL, 2025" },
];

export default function StudioPage() {
  return (
    <>
      <PageHero
        eyebrow="The studio"
        title="Small studio,"
        em="strong pour."
        lede="Social Spritz exists because good brands were getting watered down by volume shops. This one stays small enough to care."
      />

      <section className={`section ${s.story}`} aria-labelledby="story-t">
        <div className={`shell ${s.storyGrid}`}>
          <Reveal className={s.badgeWrap}>
            <Image
              src="/brand/full-logo-navy.png"
              alt="Social Spritz Marketing Agency — est. 2024"
              width={560}
              height={266}
              className={s.fullLogo}
            />
          </Reveal>

          <div className={s.storyCopy}>
            <span id="story-t" className="sr-only">
              The story
            </span>
            <Reveal as="p" className={`forum ${s.pull}`}>
              The story starts behind an online boutique — learning branding,
              e-commerce, and social the honest way: by running the whole thing.
            </Reveal>
            <Reveal as="p" delay={0.1} className={s.para}>
              Years in marketing across retail, fitness, and staffing came next
              — the kind of range that teaches you a yoga studio and a grill
              brand should never sound alike. Social Spritz was founded in 2024
              to give that range a home: a boutique studio where strategy,
              content, and design come from the same set of hands.
            </Reveal>
            <Reveal as="p" delay={0.18} className={s.para}>
              The name is the promise. A spritz is light, bright, and social —
              but it only works if someone measures the pour. That's the whole
              philosophy: celebratory on the surface, exacting underneath.
            </Reveal>

            <dl className={s.facts}>
              {FACTS.map((f, i) => (
                <Reveal key={f.k} delay={0.2 + i * 0.06} className={s.fact}>
                  <dt className={`brandcaps ${s.factK}`}>{f.k}</dt>
                  <dd className={`display ${s.factV}`}>{f.v}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <ScallopEdge above="var(--powder-soft)" below="var(--cream)" />
      <Ethos />
      <Marquee dark />
      <CTA
        heading="Come say hello."
        lede="Whether you need the whole menu or just a second opinion on your feed — the first conversation is free."
      />
    </>
  );
}
