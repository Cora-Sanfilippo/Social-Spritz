import { PROCESS } from "@/lib/content";
import { Reveal, SplitText } from "./motion-primitives";
import s from "./ProcessStrip.module.css";

export default function ProcessStrip() {
  return (
    <section className={`section ${s.section}`} aria-labelledby="process-t">
      <div className={`shell ${s.head}`}>
        <Reveal as="p" className="eyebrow">
          How it comes together
        </Reveal>
        <SplitText as="h2" className={`display ${s.title}`} text="From consult to launch." />
        <span id="process-t" className="sr-only">
          Process
        </span>
      </div>

      <ol className={`shell ${s.steps}`}>
        {PROCESS.map((p, i) => (
          <Reveal as="li" key={p.step} delay={i * 0.1} className={s.step}>
            <span className={`forum ${s.num}`}>{p.step}</span>
            <h3 className={`display ${s.name}`}>{p.name}</h3>
            <p className={s.body}>{p.body}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
