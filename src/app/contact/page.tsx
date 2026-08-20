import type { Metadata } from "next";

import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a consult with Social Spritz — a boutique social & content studio in Atlanta. Tell us about your business and we'll plan accordingly.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="First round's on us"
        title="Book a"
        em="consult."
        lede="A short, honest conversation about your brand and channels. No deck, no pressure — just a read on where you are and what we'd mix."
      />
      <ContactForm />
    </>
  );
}
