import { ContactCard } from "@/components/contact/contact-card";
import { Hero } from "@/components/hero/hero";
import { HomeOpening } from "@/components/motion/HomeOpening";
import { ScrollRevealRoot } from "@/components/motion/ScrollRevealRoot";
import { Projects } from "@/components/projects/projects";
import type { ReactNode } from "react";

export function HomePage(): ReactNode {
  return (
    <HomeOpening>
      <ScrollRevealRoot className="flex flex-1 flex-col gap-20 sm:gap-28">
        <Hero />
        <Projects withHeadline viewMoreVisible withBorderGlow />
        <ContactCard />
        <div className="h-12 sm:h-16" />
      </ScrollRevealRoot>
    </HomeOpening>
  );
}
