import { MENU, SERVICES_FLAT } from "@/lib/content";
import { Reveal } from "./motion-primitives";
import s from "./MenuCards.module.css";

export default function MenuCards() {
  return (
    <section className={`section ${s.section}`} aria-label="Service menu">
      <div className={`shell ${s.grid}`}>
        {MENU.map((m, i) => (
          <Reveal key={m.name} delay={i * 0.08} as="article" className={`${s.card} lift`}>
            <div className={s.cardTop}>
              <span className={`brandcaps ${s.kind}`}>{m.kind}</span>
              <h2 className={`display ${s.name}`}>{m.name}</h2>
              <p className={`forum ${s.pour}`}>{m.pour}</p>
            </div>
            <hr className="wavy" aria-hidden="true" />
            <p className={s.body}>{m.body}</p>
            <ul className={s.notes}>
              {m.notes.map((n) => (
                <li key={n} className={s.note}>
                  {n}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <div className={`shell ${s.flatWrap}`}>
        <Reveal as="p" className={`eyebrow ${s.flatHead}`}>
          Behind the bar
        </Reveal>
        <ul className={s.flat} aria-label="All services">
          {SERVICES_FLAT.map((f, i) => (
            <Reveal as="li" key={f} delay={i * 0.05} className={`forum ${s.flatItem}`}>
              {f}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
