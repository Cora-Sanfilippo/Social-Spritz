import type { Metadata } from "next";

import PageHero from "@/components/PageHero";
import WorkChapters from "@/components/WorkChapters";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "The Work",
  description:
    "Selected work from the Social Spritz portfolio — Big Green Egg, DUES by EJ, Weekender, Red Hot Yoga, BASE, Global Special Effects, Atlanta First Agency, and The Weekly Spread.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="The portfolio"
        title="Eight brands,"
        em="eight worlds."
        lede="Every chapter below wears its client's colors — because that's the job. Same studio, eight completely different voices."
      />
      <WorkChapters />
      <CTA
        heading="Your brand's chapter is next."
        lede="Tell us what you make and who it's for — we'll show you what your feed could look like."
      />
    </>
  );
}
