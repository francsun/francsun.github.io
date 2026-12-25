import {
  ArrowRight,
  Bot,
  Compass,
  Layers,
  LineChart,
  Sparkles,
  Wand2,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import { Link } from "react-router-dom";

import BorderGlow from "@/components/ui/BorderGlow";
import { useTheme } from "@/lib/theme";

/**
 * Project imagery below is mockup-only. All visuals are sourced from
 * Dribbble and credit belongs to the original creators on dribbble.com.
 * Replace these with your own work before shipping.
 */

type Project = {
  id: string;
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  title: string;
  description: string;
  meta: string;
  imageRatio: number;
  image: string;
  imageAlt: string;
};

const PROJECTS: Project[] = [
  {
    id: "loom",
    icon: Sparkles,
    iconLabel: "LOOM",
    title:
      "An AI writing companion that thinks alongside you, allowing you to capture ideas, edits, and drafts in one focused space.",
    description:
      "I designed Loom, a focused writing surface where ideas, edits, and drafts coexist without the chat clutter.",
    meta: "Design Engineer, 2024",
    imageRatio: 752 / 497,
    image:
      "https://cdn.dribbble.com/userupload/46128964/file/b92b9d268dd928642ca94bd49e32923a.jpg?resize=752x497&vertical=center",
    imageAlt: "Loom AI writing companion mockup",
  },
  {
    id: "atlas",
    icon: Compass,
    iconLabel: "Atlas Studio",
    title: "A two week brand and product sprint for a creative studio.",
    description:
      "End to end identity, marketing site, and a small product surface designed to feel quietly confident across every touchpoint.",
    meta: "Product & Brand Designer, 2025",
    imageRatio: 1024 / 768,
    image:
      "https://cdn.dribbble.com/userupload/24599416/file/original-1ae5075dcd129aebb16bdbca24b41ac7.png?resize=1024x768&vertical=center",
    imageAlt: "Atlas Studio brand and product sprint mockup",
  },
  {
    id: "rhythm",
    icon: LineChart,
    iconLabel: "Rhythm",
    title: "Calm analytics for indie founders.",
    description:
      "A weekly digest that turns raw product data into a simple narrative. Built so you can read it on a Sunday with coffee.",
    meta: "Founder & Designer, 2024",
    imageRatio: 1024 / 768,
    image:
      "https://cdn.dribbble.com/userupload/47357856/file/75841fa59f32f05ca6c5ddf02d08dfe6.png?resize=1024x768&vertical=center",
    imageAlt: "Rhythm calm analytics mockup",
  },
  {
    id: "groove",
    icon: Wand2,
    iconLabel: "Groove",
    title:
      "Reimagining the booking flow for a music school, asisting thousands of students in finding the right lessons.",
    description:
      "I led a redesign of the lesson booking experience, cutting drop off in half and making the schedule feel like a calendar people actually want to open.",
    meta: "Lead Designer, 2023",
    imageRatio: 1024 / 768,
    image:
      "https://cdn.dribbble.com/userupload/43955214/file/original-d4cde1de803e84b97d8892e3444c04b0.png?resize=1024x768&vertical=center",
    imageAlt: "Groove music school booking flow mockup",
  },
  {
    id: "fieldnote",
    icon: Layers,
    iconLabel: "Fieldnote",
    title:
      "A pocket sized research tool for design teams that want to get out of their docs and into the world.",
    description:
      "Capture quotes, tag patterns, and synthesize themes in one place. The interface stays out of the way so the thinking can happen.",
    meta: "Design Engineer, 2024",
    imageRatio: 1024 / 768,
    image:
      "https://cdn.dribbble.com/userupload/30310902/file/original-621e7fe47be9d11ee14544456c693bec.png?resize=1024x768&vertical=center",
    imageAlt: "Fieldnote pocket sized research tool mockup",
  },
  {
    id: "talkback",
    icon: Bot,
    iconLabel: "Talkback",
    title: "A friendlier interface for talking to language models.",
    description:
      "An exploration of how AI chat could feel less like a terminal and more like a conversation with a curious friend.",
    meta: "Independent Project, 2025",
    imageRatio: 1024 / 768,
    image:
      "https://cdn.dribbble.com/userupload/16560717/file/original-c6f745d50302d66609bfe080f99f5396.png?resize=1024x768&vertical=center",
    imageAlt: "Talkback friendlier AI chat interface mockup",
  },
];

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
  withBorderGlow?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
  withBorderGlow = false,
}: ProjectsProps): ReactNode {
  const items = viewMoreVisible ? PROJECTS.slice(0, 4) : PROJECTS;

  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <div data-reveal="block" className="pt-12 pb-10 sm:pt-20 sm:pb-14">
            <div
              data-reveal-inner
              className="origin-bottom flex flex-col items-center gap-2 text-center"
            >
              <h2 className="font-serif text-[2.5rem] font-medium leading-[1.2] tracking-tight text-foreground md:text-[3rem] lg:text-[3.5rem]">
                My works
              </h2>
              <p className="max-w-[33ch] text-[18px] leading-[1.5] tracking-tight text-foreground/65 sm:text-[20px]">
                From playful experiments to thoughtful systems, a look at the
                work I&rsquo;m proud to have shipped.
              </p>
            </div>
          </div>
        ) : null}

        <div
          data-reveal-stagger
          className={
            withBorderGlow
              ? "grid grid-cols-1 items-start gap-6 md:grid-cols-2 md:gap-7"
              : "columns-1 gap-6 md:columns-2 md:gap-7"
          }
        >
          {items.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              withBorderGlow={withBorderGlow}
            />
          ))}
        </div>

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              to="/works"
              className="border border-foreground/8 focus-ring group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              View all projects
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  withBorderGlow,
}: {
  project: Project;
  withBorderGlow: boolean;
}): ReactNode {
  const Icon = project.icon;
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const body = (
    <>
      <header className="flex items-center gap-2.5 px-1 pt-2">
        <span className="border-foreground/10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-background">
          <Icon className="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
        </span>
        <span className="text-sm font-medium tracking-tight text-foreground">
          {project.iconLabel}
        </span>
      </header>

      <div
        className="project-card__image ring-foreground/5 relative w-full overflow-hidden rounded-2xl bg-foreground/5 ring-1"
        style={{ aspectRatio: project.imageRatio }}
      >
        <div className="project-card__image-inner">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2.5 px-1 pb-1">
        <h3 className="text-[20px] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[22px]">
          {project.title}
        </h3>
        <p className="text-[14px] leading-normal tracking-tight text-foreground/65 sm:text-[15px]">
          {project.description}
        </p>
      </div>

      <p className="px-1 pb-2 text-[12px] tracking-tight text-foreground/50">
        {project.meta}
      </p>
    </>
  );

  return (
    <div
      data-reveal="card"
      className={
        withBorderGlow
          ? "overflow-visible transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
          : "mb-6 break-inside-avoid md:mb-7"
      }
    >
      {withBorderGlow ? (
        <div data-reveal-inner className="origin-bottom">
        <BorderGlow
          className="project-card cursor-pointer"
          edgeSensitivity={30}
          glowColor="40 80 80"
          backgroundColor={isDark ? "#0a0a0a" : "#ffffff"}
          borderRadius={24}
          glowRadius={36}
          glowIntensity={0.85}
          coneSpread={25}
          animated={false}
          fillOpacity={0.16}
          colors={["#c084fc", "#f472b6", "#38bdf8"]}
        >
          <article className="flex flex-col gap-4 p-3 sm:p-3.5">{body}</article>
        </BorderGlow>
        </div>
      ) : (
        <div data-reveal-inner className="origin-bottom">
        <article className="project-card flex cursor-pointer flex-col gap-4 rounded-3xl border border-foreground/8 bg-background p-3 sm:p-3.5">
          {body}
        </article>
        </div>
      )}
    </div>
  );
}
