import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { ServicesStrip } from "@/components/sections/ServicesStrip";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { Principles } from "@/components/sections/Principles";
import { Testimonials } from "@/components/sections/Testimonials";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <MarqueeStrip />
      <FeaturedWork />
      <ServicesStrip />
      <Principles />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
