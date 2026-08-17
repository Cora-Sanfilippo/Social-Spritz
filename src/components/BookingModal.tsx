"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import BrowserFrame from "./BrowserFrame";
import s from "./BookingModal.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;
const FORM_SRC =
  "https://docs.google.com/forms/d/e/1FAIpQLSeH4alKD2YjWOHC7iU9dswjNiwLSQhk8UC_EPrc5IfTVRoyNg/viewform?embedded=true";

type BookingCtx = { open: () => void };
const BookingContext = createContext<BookingCtx | null>(null);

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within BookingProvider");
  return ctx;
}

/* Google's form runs on its own origin, so this page can't read or restore
   what someone typed into it — the only way to actually protect in-progress
   typing is to never tear the iframe down once it exists. So it mounts on
   first open and then stays mounted for the life of the app; closing the
   modal (deliberately or by an accidental backdrop click) just hides it,
   and reopening shows the same iframe, still mid-fill. Only a hard page
   refresh resets it. */

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  /* The iframe itself only mounts after the first open — a third-party embed
     has no business loading on every page view for visitors who never click.
     Once mounted it's never removed again, which is what keeps typing safe
     across an accidental close. */
  const [hasOpened, setHasOpened] = useState(false);
  const still = useReducedMotion();
  const lastFocused = useRef<HTMLElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const open = useCallback(() => {
    lastFocused.current = document.activeElement as HTMLElement;
    setIsOpen(true);
    setHasOpened(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    lastFocused.current?.focus?.();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    const originalPad = document.body.style.paddingRight;
    const scrollbarGap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarGap > 0) document.body.style.paddingRight = `${scrollbarGap}px`;
    return () => {
      document.body.style.overflow = original;
      document.body.style.paddingRight = originalPad;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusables = panel.querySelectorAll<HTMLElement>(
        'button, [href], iframe, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  return (
    <BookingContext.Provider value={{ open }}>
      {children}

      <button
        type="button"
        className={`brandcaps ${s.fab} ${isOpen ? s.fabHidden : ""}`}
        onClick={open}
        aria-hidden={isOpen}
        tabIndex={isOpen ? -1 : 0}
      >
        Book a consult
      </button>

      {/* Purely visual — dialogWrap sits above this at the same size and
          owns the actual backdrop-click handler. */}
      <div
        className={s.overlay}
        style={{ opacity: isOpen ? 1 : 0 }}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        className={s.dialogWrap}
        style={{ pointerEvents: isOpen ? "auto" : "none" }}
        inert={!isOpen}
        onClick={close}
      >
        <motion.div
          ref={panelRef}
          className={s.panel}
          initial="closed"
          animate={isOpen ? "open" : "closed"}
          variants={{
            closed: still
              ? { opacity: 0 }
              : { opacity: 0, y: 28, scale: 0.96, transition: { duration: 0.25, ease: EASE } },
            open: still
              ? { opacity: 1, transition: { duration: 0.2 } }
              : {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.5, ease: EASE, staggerChildren: 0.08, delayChildren: 0.06 },
                },
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <motion.div
            className={s.head}
            variants={{
              closed: { opacity: 0, y: still ? 0 : -10 },
              open: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } },
            }}
          >
            <span id="booking-modal-title" className={`brandcaps ${s.title}`}>
              Book a consult
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              className={s.close}
              onClick={close}
              aria-label="Close booking form"
            >
              <span aria-hidden="true">&times;</span>
            </button>
          </motion.div>

          <motion.div
            variants={{
              closed: { opacity: 0, y: still ? 0 : 16 },
              open: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
            }}
          >
            <BrowserFrame label="docs.google.com">
              {hasOpened && (
                <iframe
                  src={FORM_SRC}
                  className={s.iframe}
                  title="Social Spritz consult booking form"
                >
                  Loading…
                </iframe>
              )}
            </BrowserFrame>
          </motion.div>
        </motion.div>
      </div>
    </BookingContext.Provider>
  );
}
