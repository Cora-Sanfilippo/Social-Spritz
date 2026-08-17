import Link from "next/link";
import Image from "next/image";

import { BRAND, NAV } from "@/lib/content";
import s from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className={`shell ${s.inner}`}>
        <div className={s.badgeCol}>
          <Image
            src="/brand/oval-white.png"
            alt="Social Spritz scalloped badge"
            width={150}
            height={150}
            className={s.badge}
          />
          <p className={`forum ${s.tag}`}>{BRAND.tagline}</p>
        </div>

        <nav className={s.linkCol} aria-label="Footer">
          <span className={`eyebrow ${s.colHead}`}>Around the studio</span>
          <Link href="/" className={s.link}>Home</Link>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={s.link}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className={s.linkCol}>
          <span className={`eyebrow ${s.colHead}`}>Raise a glass</span>
          <a href={`mailto:${BRAND.email}`} className={s.link}>
            {BRAND.email}
          </a>
          <a href={BRAND.tiktok} target="_blank" rel="noreferrer" className={s.link}>
            TikTok
          </a>
          <a href={BRAND.linkedin} target="_blank" rel="noreferrer" className={s.link}>
            LinkedIn
          </a>
        </div>
      </div>

      <div className={`shell ${s.legal}`}>
        <span className={`brandcaps ${s.est}`}>
          Est. {BRAND.est} · {BRAND.city}
        </span>
        <span className={s.fine}>
          © {new Date().getFullYear()} {BRAND.name}. Client names and artwork shown
          in the portfolio are the property of their respective brands.
        </span>
      </div>
    </footer>
  );
}
