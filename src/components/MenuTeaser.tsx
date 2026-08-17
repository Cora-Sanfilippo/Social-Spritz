import Link from "next/link";

import { MENU } from "@/lib/content";
import { FolkFlower } from "./Ornaments";
import { Reveal, SplitText } from "./motion-primitives";
import s from "./MenuTeaser.module.css";

export default function MenuTeaser() {
  return (
    <section className={`section ${s.section}`} aria-labelledby="menu-t">
      <div className={`shell ${s.grid}`}>
        <div className={s.head}>
          <Reveal as="p" className={`eyebrow ${s.eyebrow}`}>
            The menu
          </Reveal>
          <SplitText as="h2" className={`display ${s.title}`} text="Served four ways." />
          <span id="menu-t" className="sr-only">
            Services
          </span>
          <Reveal as="p" delay={0.15} className={s.body}>
            Every engagement is mixed to order — but these are the four pours
            most businesses start with.
          </Reveal>
          <FolkFlower size={64} color="var(--spritz)" className={s.flower} />
        </div>

        <ul className={s.list}>
          {MENU.map((m, i) => (
            <Reveal as="li" key={m.name} delay={i * 0.08} className={s.item}>
              <Link href="/services" className={s.itemLink}>
                <span className={`display ${s.itemName}`}>{m.name}</span>
                <span className={`brandcaps ${s.itemKind}`}>{m.kind}</span>
                <span className={`forum ${s.itemPour}`}>{m.pour}</span>
                <span className={s.itemArrow} aria-hidden="true">
                  →
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
