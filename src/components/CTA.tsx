"use client";

import Button from "./Button";
import { Bubbles } from "./Ornaments";
import { Reveal, SplitText } from "./motion-primitives";
import s from "./CTA.module.css";

export default function CTA({
  heading = "Let's find your pour.",
  lede = "A no-pressure consult about your brand, your channels, and what showing up well would change.",
}: {
  heading?: string;
  lede?: string;
}) {
  return (
    <section className={`section ${s.section}`} aria-labelledby="cta-t">
      <Bubbles count={12} color="rgba(207, 228, 255, 0.55)" />
      <div className={`shell ${s.inner}`}>
        <SplitText as="h2" className={`display ${s.title}`} text={heading} />
        <span id="cta-t" className="sr-only">
          {heading}
        </span>
        <Reveal as="p" delay={0.15} className={s.lede}>
          {lede}
        </Reveal>
        <Reveal delay={0.3} className={s.actions}>
          <Button href="/contact" dark>
            Book a consult
          </Button>
          <Button href="/services" dark ghost>
            Read the menu
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
