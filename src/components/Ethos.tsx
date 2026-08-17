import { ETHOS } from "@/lib/content";
import { FolkFlower } from "./Ornaments";
import { Reveal, SplitText } from "./motion-primitives";
import s from "./Ethos.module.css";

export default function Ethos() {
  return (
    <section className={`section ${s.section}`} aria-labelledby="ethos-t">
      <div className={`shell ${s.grid}`}>
        <div className={s.head}>
          <Reveal as="p" className="eyebrow">
            The house rules
          </Reveal>
          <SplitText
            as="h2"
            className={`display ${s.title}`}
            text="Boutique on purpose."
          />
          <span id="ethos-t" className="sr-only">
            Studio ethos
          </span>
          <Reveal as="p" delay={0.15} className={`lede ${s.lede}`}>
            Small is the feature, not the caveat. Fewer clients, deeper care,
            and work that gets taken personally.
          </Reveal>
        </div>

        <div className={s.cards}>
          {ETHOS.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.1} className={s.card}>
              <FolkFlower size={40} color="var(--spritz)" className={s.flower} />
              <h3 className={`display ${s.cardTitle}`}>{e.title}</h3>
              <p className={s.cardBody}>{e.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
