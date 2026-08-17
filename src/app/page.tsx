import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import WorkCollage from "@/components/WorkCollage";
import MenuTeaser from "@/components/MenuTeaser";
import Ethos from "@/components/Ethos";
import ProcessStrip from "@/components/ProcessStrip";
import CTA from "@/components/CTA";
import { ScallopEdge } from "@/components/Ornaments";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee dark />
      <WorkCollage />
      <ScallopEdge above="var(--cream)" below="var(--navy)" />
      <MenuTeaser />
      <ScallopEdge above="var(--navy)" below="var(--cream)" />
      <Ethos />
      <ProcessStrip />
      <CTA />
    </>
  );
}
