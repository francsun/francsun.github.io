import { ContactCard } from "@/components/contact/contact-card";
import { ScrollRevealRoot } from "@/components/motion/ScrollRevealRoot";
import { Projects } from "@/components/projects/projects";
import type { ReactNode } from "react";

export function ProjectsPage(): ReactNode {
  return (
    <ScrollRevealRoot className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-275 px-6 pt-44 pb-16 sm:px-10 sm:pt-100 sm:pb-20">
        <div data-reveal="block">
          <div
            data-reveal-inner
            className="origin-bottom flex flex-col items-center gap-2 text-center"
          >
            <h1 className="font-serif text-[2.75rem] font-medium leading-[1.2] tracking-tight text-foreground md:text-[3.25rem] lg:text-[3.75rem]">
              My recent work
            </h1>
            <p className="max-w-[33ch] text-[20px] leading-[1.45] tracking-tight text-foreground/65 sm:text-[22px]">
              Experiments, collaborations, and projects I&rsquo;m especially
              proud to have shipped.
            </p>
          </div>
        </div>
      </section>
      <Projects withBorderGlow />
      <ContactCard />
      <div className="h-12 sm:h-16" />
    </ScrollRevealRoot>
  );
}
