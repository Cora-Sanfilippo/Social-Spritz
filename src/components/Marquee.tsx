import { CLIENT_NAMES } from "@/lib/content";
import s from "./Marquee.module.css";

/* Client-name ticker with flower fleurons — CSS keyframes, GPU-only. */
export default function Marquee({ dark = false }: { dark?: boolean }) {
  const row = CLIENT_NAMES;
  return (
    <div className={`${s.band} ${dark ? s.dark : ""}`} aria-label="Clients">
      <div className={s.track}>
        {[0, 1].map((copy) => (
          <div className={s.run} key={copy} aria-hidden={copy === 1}>
            {row.map((name) => (
              <span className={s.item} key={`${copy}-${name}`}>
                <span className={`forum ${s.name}`}>{name}</span>
                <svg viewBox="0 0 24 24" className={s.fleuron} aria-hidden="true">
                  <path
                    d="M12 3c1.8 2.6 4.4 3.4 7 3-1 2.4-1 4.6 0 7-2.6-.4-5.2.4-7 3-1.8-2.6-4.4-3.4-7-3 1-2.4 1-4.6 0-7 2.6.4 5.2-.4 7-3Z"
                    fill="currentColor"
                    opacity="0.55"
                  />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
