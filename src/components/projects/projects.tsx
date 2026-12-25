import { ArrowRight, BookOpen, Swords } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import BorderGlow from "@/components/ui/BorderGlow";
import { projects, type Project } from "@/content/projects";
import { KindTag } from "@/components/projects/kind-tag";
import { ResearchOverview } from "@/components/projects/research-overview";
import { useTheme } from "@/lib/theme";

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
  const items = viewMoreVisible ? projects.slice(0, 4) : projects;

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
                Design & Development, and research.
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
              key={project.slug}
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
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const Icon = project.kind === "research" ? BookOpen : Swords;

  const body = (
    <>
      <header className="flex items-center gap-2.5 px-1 pt-2">
        <span className="border-foreground/10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-background">
          <Icon className="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
        </span>
        <KindTag kind={project.kind} />
      </header>

      <div
        className="project-card__image ring-foreground/5 relative w-full overflow-hidden rounded-2xl bg-foreground/5 ring-1"
        style={{ aspectRatio: project.imageRatio }}
      >
        <div className="project-card__image-inner">
          {project.kind === "research" ? (
            <div className="absolute inset-0 bg-background">
              <ResearchOverview slug={project.slug} compact />
            </div>
          ) : (
            <img
              src={project.image}
              alt={project.imageAlt}
              className="h-full w-full object-cover"
            />
          )}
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

  const card = withBorderGlow ? (
    <BorderGlow
      className="project-card"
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
  ) : (
    <article className="project-card flex flex-col gap-4 rounded-3xl border border-foreground/8 bg-background p-3 sm:p-3.5">
      {body}
    </article>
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
      <div data-reveal-inner className="origin-bottom">
        <Link
          to={`/works/${project.slug}`}
          className="focus-ring block rounded-3xl"
        >
          {card}
        </Link>
      </div>
    </div>
  );
}
