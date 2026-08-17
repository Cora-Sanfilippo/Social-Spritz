"use client";

import { Bubbles } from "./Ornaments";
import { Reveal, SplitText } from "./motion-primitives";
import s from "./PageHero.module.css";

export default function PageHero({
  eyebrow,
  title,
  em,
  lede,
}: {
  eyebrow: string;
  title: string;
  em?: string;
  lede: string;
}) {
  return (
    <header className={s.hero}>
      <Bubbles count={10} />
      <div className={`shell ${s.inner}`}>
        <Reveal as="p" className="eyebrow">
          {eyebrow}
        </Reveal>
        <h1 className={`display ${s.title}`}>
          <SplitText as="span" text={title} />
          {em && (
            <em className={s.em}>
              {" "}
              <SplitText as="span" text={em} delay={0.12} />
            </em>
          )}
        </h1>
        <Reveal as="p" delay={0.3} className={`lede ${s.lede}`}>
          {lede}
        </Reveal>
      </div>
    </header>
  );
}
