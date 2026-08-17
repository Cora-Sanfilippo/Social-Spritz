import type { Metadata } from "next";

import PageHero from "@/components/PageHero";
import MenuCards from "@/components/MenuCards";
import ProcessStrip from "@/components/ProcessStrip";
import Marquee from "@/components/Marquee";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "The Menu",
  description:
    "Social media management, content creation, brand strategy, copywriting, photography, and web design — served four ways, or mixed to order.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="The menu"
        title="What's"
        em="pouring."
        lede="Four signature engagements, one custom option, and no one-size-fits-all anything. Pricing comes after a consult — because the pour depends on the occasion."
      />
      <MenuCards />
      <ProcessStrip />
      <Marquee dark />
      <CTA
        heading="Can't decide? Ask the bar."
        lede="Book a consult and we'll recommend a mix based on where your brand actually is — not a package chart."
      />
    </>
  );
}
