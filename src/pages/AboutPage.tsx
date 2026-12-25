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
                researcher in human–computer interaction
              </strong>{" "}
              and industrial design, working on{" "}
              <strong className="font-semibold text-foreground">
                virtual reality for intelligent rehabilitation
              </strong>
              . I study how interaction technique, sensing, and interface
              design shape motor performance, attention, and the feeling of
              control.
            </p>
            <p>
              During my PhD at the University of Liverpool I developed a{" "}
              <strong className="font-semibold text-foreground">
                remote rehabilitation framework
              </strong>{" "}
              for upper-limb training in VR. The work covers user studies of
              the framework, and design guidelines for multimodal data
              collection, annotation, and usability evaluation.
            </p>
            <p>
              I now lead an undergraduate{" "}
              <strong className="font-semibold text-foreground">
                AI programme
              </strong>{" "}
              and a youth project on multimodal agents for VR rehabilitation,
              and I teach 2D, 3D, and VR game design and development. Before
              research, I worked as a{" "}
              <strong className="font-semibold text-foreground">
                data analyst and UX researcher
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
              <Education />
            </div>
          </div>
          <div data-reveal="card">
            <div data-reveal-inner className="origin-bottom">
              <Experience />
            </div>
          </div>
        </div>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </ScrollRevealRoot>
  );
}
