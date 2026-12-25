import { Education } from "@/components/about/education";
import { Experience } from "@/components/about/experience";
import { ContactCard } from "@/components/contact/contact-card";
import { ScrollRevealRoot } from "@/components/motion/ScrollRevealRoot";
import type { ReactNode } from "react";

export function AboutPage(): ReactNode {
  return (
    <ScrollRevealRoot className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-160 px-6 pt-40 pb-16 sm:px-10 sm:pt-56 sm:pb-24">
        <div data-reveal="block">
          <div
            data-reveal-inner
            className="origin-bottom rounded-4xl border border-foreground/5 bg-foreground/1.5 p-8 sm:p-12 dark:bg-foreground/3"
          >
            <h1 className="font-serif text-[1.75rem] font-medium leading-[1.25] tracking-tight text-foreground sm:text-[2rem]">
              Hello! I&rsquo;m{" "}
              <span className="border-b border-foreground/30 pb-0.5">
                Wenxin Sun
              </span>
              .
            </h1>
            <div className="mt-8 space-y-6 text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
            <p>
              A{" "}
              <strong className="font-semibold text-foreground">
                product designer and frontend engineer
              </strong>{" "}
              passionate about building intuitive, human-centered digital
              experiences. With a background in{" "}
              <strong className="font-semibold text-foreground">
                visual craft
              </strong>{" "}
              and{" "}
              <strong className="font-semibold text-foreground">
                interaction design
              </strong>
              , I bring a unique blend of design thinking and technical
              execution to every project.
            </p>
            <p>
              My journey into design began when I realized how often good user
              experience was missing from powerful tools. That led me to
              embrace{" "}
              <strong className="font-semibold text-foreground">
                user-centered design
              </strong>{" "}
              as both a mindset and a craft, one that balances clarity,
              creativity, and functionality.
            </p>
            <p>
              Currently leading design at small product teams shipping software
              for{" "}
              <strong className="font-semibold text-foreground">
                creative professionals
              </strong>
              , I&rsquo;m always looking for opportunities to{" "}
              <strong className="font-semibold text-foreground">
                shape thoughtful interfaces and build scalable design systems
              </strong>
              .
            </p>
          </div>
          </div>
        </div>
      </section>

      <section
        data-reveal-stagger
        className="mx-auto w-full max-w-[40rem] px-6 pb-20 sm:px-10 sm:pb-28"
      >
        <div className="flex flex-col gap-10">
          <div data-reveal="card">
            <div data-reveal-inner className="origin-bottom">
              <Experience />
            </div>
          </div>
          <div data-reveal="card">
            <div data-reveal-inner className="origin-bottom">
              <Education />
            </div>
          </div>
        </div>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </ScrollRevealRoot>
  );
}
