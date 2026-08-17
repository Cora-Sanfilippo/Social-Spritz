"use client";

import { useState } from "react";

import { BRAND, MENU } from "@/lib/content";
import { FolkFlower } from "./Ornaments";
import { Reveal } from "./motion-primitives";
import s from "./ContactForm.module.css";

/* Booking parity: the form composes a structured email to the studio's
   public address — same channel the current site uses, nothing invented. */

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `Consult request — ${f.get("business") || "new enquiry"}`;
    const body = [
      `Name: ${f.get("name")}`,
      `Business: ${f.get("business")}`,
      `Email: ${f.get("email")}`,
      `Interested in: ${f.get("pour")}`,
      "",
      "About the business:",
      `${f.get("about")}`,
    ].join("\n");
    window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section className={`section ${s.section}`} aria-label="Contact form">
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
          <form onSubmit={submit} className={s.form}>
            <div className={s.row}>
              <label className={s.field}>
                <span className={`brandcaps ${s.label}`}>Your name</span>
                <input required name="name" autoComplete="name" className={s.input} />
              </label>
              <label className={s.field}>
                <span className={`brandcaps ${s.label}`}>Business</span>
                <input required name="business" autoComplete="organization" className={s.input} />
              </label>
            </div>

            <label className={s.field}>
              <span className={`brandcaps ${s.label}`}>Email</span>
              <input required type="email" name="email" autoComplete="email" className={s.input} />
            </label>

            <label className={s.field}>
              <span className={`brandcaps ${s.label}`}>What are you thirsty for?</span>
              <select name="pour" className={s.input} defaultValue={MENU[0].name}>
                {MENU.map((m) => (
                  <option key={m.name} value={m.name}>
                    {m.name} — {m.kind}
                  </option>
                ))}
                <option value="Not sure yet">Not sure yet — recommend something</option>
              </select>
            </label>

            <label className={s.field}>
              <span className={`brandcaps ${s.label}`}>Tell us about the business</span>
              <textarea
                required
                name="about"
                rows={5}
                className={`${s.input} ${s.textarea}`}
                placeholder="What you do, where you post today, and what feels stuck."
              />
            </label>

            <button type="submit" className={`brandcaps ${s.submit}`}>
              Send it over
            </button>

            {sent && (
              <p className={s.sentNote} role="status">
                Your email app should have opened with everything filled in —
                just hit send. If it didn't, email {BRAND.email} directly.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
