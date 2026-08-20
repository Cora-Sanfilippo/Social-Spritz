"use client";

import { BRAND } from "@/lib/content";
import { FolkFlower } from "./Ornaments";
import { Reveal } from "./motion-primitives";
import { useBooking } from "./BookingModal";
import s from "./ContactForm.module.css";

/* Booking lives in the site-wide modal (BookingModal.tsx) so there's one
   iframe instance, not a second copy of the Google Form re-embedded here
   with its own separate unsaved state. */

export default function ContactForm() {
  const { open } = useBooking();

  return (
    <section className={`section ${s.section}`} aria-label="Contact">
      <div className={`shell ${s.grid}`}>
        <div className={s.aside}>
          <Reveal as="p" className={`forum ${s.asideLead}`}>
            Prefer to skip the form? Email works just as well.
          </Reveal>
          <Reveal delay={0.1}>
            <a href={`mailto:${BRAND.email}`} className={s.mail}>
              {BRAND.email}
            </a>
          </Reveal>
          <Reveal delay={0.18} as="p" className={s.asideNote}>
            Based in {BRAND.city} · working with brands anywhere the wifi
            reaches.
          </Reveal>
          <FolkFlower size={72} color="var(--spritz)" className={s.flower} />
        </div>

        <Reveal className={s.formWrap}>
          <p className={`brandcaps ${s.promptLabel}`}>Ready when you are</p>
          <p className={s.promptBody}>
            A couple minutes tells us what you do, where you post today, and
            what feels stuck — then we build a plan around it.
          </p>
          <button type="button" onClick={open} className={`brandcaps ${s.submit}`}>
            Open the booking form
          </button>
        </Reveal>
      </div>
    </section>
  );
}
