"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";

import { NAV } from "@/lib/content";
import { useBooking } from "./BookingModal";
import s from "./Nav.module.css";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const { open: openBooking } = useBooking();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  return (
    <header className={`${s.bar} ${scrolled ? s.scrolled : ""}`}>
      <div className={`shell ${s.inner}`}>
        <Link href="/" className={s.home} aria-label="Social Spritz — home">
          <Image
            src="/brand/ss-navy.png"
            alt=""
            width={44}
            height={34}
            className={s.monogram}
            priority
          />
          <span className={`brandcaps ${s.wordmark}`}>Social Spritz</span>
        </Link>

        <nav className={s.links} aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`brandcaps ${s.link} ${path === item.href ? s.active : ""}`}
            >
              {item.label}
            </Link>
          ))}
          <button type="button" onClick={openBooking} className={`brandcaps ${s.cta} ${s.ctaBtn}`}>
            Book a consult
          </button>
        </nav>

        <button
          className={s.burger}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`${s.line} ${open ? s.lineTopOpen : ""}`} />
          <span className={`${s.line} ${open ? s.lineBotOpen : ""}`} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className={s.sheet}
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className={`forum ${s.sheetLink}`}>
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openBooking();
              }}
              className={`forum ${s.sheetLink} ${s.sheetLinkBtn}`}
            >
              Book a consult
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
