import { ScrollRevealRoot } from "@/components/motion/ScrollRevealRoot";
import { LoopVideo } from "@/components/projects/loop-video";
import { PhoneFrame } from "@/components/projects/phone-frame";
import { ProjectHero } from "@/components/projects/project-hero";
import { KindTag } from "@/components/projects/kind-tag";
import { ResearchOverview, researchOverviewCaption } from "@/components/projects/research-overview";
import { getProject, projectKindLabel } from "@/content/projects";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";

export function ProjectPage(): ReactNode {
  const { slug } = useParams();
  const project = slug ? getProject(slug) : undefined;

  if (!project) {
    return (
      <ScrollRevealRoot className="flex flex-1 flex-col">
        <section className="mx-auto w-full max-w-160 px-6 pt-44 pb-24 sm:px-10 sm:pt-56">
          <h1 className="font-serif text-[2.75rem] font-medium tracking-tight text-foreground">
            This project is not here
          </h1>
          <Link
            to="/works"
            className="focus-ring mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground/70 hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Works
          </Link>
        </section>
      </ScrollRevealRoot>
    );
  }

  return (
    <ScrollRevealRoot className="flex flex-1 flex-col">
      <article className="mx-auto flex w-full max-w-275 flex-col gap-10 px-6 pt-40 pb-8 sm:gap-14 sm:px-10 sm:pt-56 sm:pb-12">
        <header className="flex flex-col gap-5">
          <div data-reveal="block">
            <div data-reveal-inner className="origin-bottom">
              <Link
                to="/works"
                className="focus-ring inline-flex items-center gap-2 text-sm font-medium text-foreground/60 transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Works
              </Link>
            </div>
          </div>

          {project.kind === "research" ? (
            <div data-reveal="block">
              <div data-reveal-inner className="origin-bottom flex max-w-160 flex-col gap-4">
                <KindTag kind={project.kind} />
                <h1 className="font-serif text-[2.15rem] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[2.6rem]">
                  {project.paperTitle}
                </h1>
                <p className="text-[15px] leading-snug tracking-tight text-foreground/70">
                  {project.authors}
                </p>
                <p className="text-[13px] tracking-tight text-foreground/50">
                  {project.venue}
                </p>
                {project.link ? (
                  <a
                    href={project.link.href}
                    className="focus-ring inline-flex w-fit items-center rounded-xl border border-foreground/15 px-4 py-2 text-sm font-medium text-foreground"
                  >
                    {project.link.label}
                  </a>
                ) : null}
              </div>
            </div>
          ) : (
            <div data-reveal="block">
              <div data-reveal-inner className="origin-bottom">
                <ProjectHero
                  stills={project.heroStills}
                  alts={
                    project.frames &&
                    project.frames.length === project.heroStills.length
                      ? project.frames.map((frame) => frame.alt)
                      : undefined
                  }
                >
                  <KindTag kind={project.kind} onDarkMedia />
                  <h1 className="max-w-[22em] font-serif text-[1.7rem] font-medium leading-[1.2] tracking-tight text-white sm:text-[2.15rem] lg:text-[2.5rem]">
                    {project.title}
                  </h1>
                  <p className="max-w-[24em] text-[17px] leading-[1.45] tracking-tight text-white/85 sm:text-[20px]">
                    {project.summary}
                  </p>
                  <p className="text-[13px] tracking-tight text-white/70">
                    {projectKindLabel[project.kind]}
                    <span aria-hidden="true"> · </span>
                    {project.year}
                    <span aria-hidden="true"> · </span>
                    {project.tools}
                  </p>
                </ProjectHero>
              </div>
            </div>
          )}
        </header>

        <div data-reveal="block">
          <div data-reveal-inner className="origin-bottom flex flex-col gap-3">
            {project.kind === "research" ? (
              <h2 className="font-serif text-[2rem] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[2.5rem]">
                Abstract
              </h2>
            ) : null}
            <p className="max-w-160 text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
              {project.intro}
            </p>
          </div>
        </div>

        {project.kind === "research" ? (
          <figure data-reveal="block" className="flex flex-col gap-3">
            <div
              data-reveal-inner
              className="origin-bottom overflow-hidden rounded-4xl border border-foreground/8 bg-foreground/[0.03] p-3 sm:p-4"
            >
              <ResearchOverview slug={project.slug} />
            </div>
            <figcaption className="max-w-160 text-[14px] leading-relaxed tracking-tight text-foreground/55">
              {researchOverviewCaption(project.slug)}
            </figcaption>
          </figure>
        ) : null}

        {project.kind === "design" ? (
          <>
            <section className="flex flex-col gap-6">
              <div data-reveal="block">
                <div data-reveal-inner className="origin-bottom">
                  <p className="font-mono text-[13px] tracking-tight text-foreground/45">
                    {project.beatsLabel}
                  </p>
                </div>
              </div>
              <div
                data-reveal-stagger
                className="grid grid-cols-1 gap-4 md:grid-cols-3"
              >
                {project.beats.map((beat) => (
                  <div key={beat.index} data-reveal="card">
                    <div
                      data-reveal-inner
                      className="origin-bottom flex h-full flex-col gap-3 rounded-3xl border border-foreground/8 bg-background p-6"
                    >
                      <p className="font-mono text-[13px] tracking-tight text-foreground/45">
                        {beat.index}
                      </p>
                      <h2 className="font-serif text-[1.7rem] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[2rem]">
                        {beat.title}
                      </h2>
                      <p className="text-[15px] leading-[1.7] tracking-tight text-foreground/70">
                        {beat.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {project.shots.length > 0 ? (
              <div className="flex flex-col gap-16 sm:gap-24">
                {project.shots.map((shot) => (
                  <section key={shot.id} className="flex flex-col gap-6">
                    <div data-reveal="block">
                      <div data-reveal-inner className="origin-bottom flex flex-col gap-3">
                        <p className="font-mono text-[13px] tracking-tight text-foreground/45">
                          {shot.index}
                        </p>
                        <h2 className="font-serif text-[2rem] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[2.5rem]">
                          {shot.title}
                        </h2>
                        <p className="max-w-160 text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
                          {shot.body}
                        </p>
                      </div>
                    </div>
                    <div data-reveal="block">
                      <div data-reveal-inner className="origin-bottom">
                        <LoopVideo
                          src={shot.src}
                          poster={shot.poster}
                          label={shot.title}
                        />
                      </div>
                    </div>
                    {shot.craft ? (
                      <div data-reveal="block">
                        <div data-reveal-inner className="origin-bottom">
                          <p className="max-w-160 text-[15px] leading-[1.7] tracking-tight text-foreground/65 sm:text-[16px]">
                            {shot.craft}
                          </p>
                        </div>
                      </div>
                    ) : null}
                  </section>
                ))}
              </div>
            ) : null}

            {project.play ? (
              <section className="flex flex-col gap-6">
                <div data-reveal="block">
                  <div data-reveal-inner className="origin-bottom flex flex-col gap-3">
                    <p className="font-mono text-[13px] tracking-tight text-foreground/45">
                      {project.play.index}
                    </p>
                    <h2 className="font-serif text-[2rem] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[2.5rem]">
                      {project.play.title}
                    </h2>
                    <p className="max-w-160 text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
                      {project.play.body}
                    </p>
                  </div>
                </div>
                <div data-reveal="block">
                  <div data-reveal-inner className="origin-bottom">
                    <PhoneFrame src={project.play.src} title={project.play.title} />
                  </div>
                </div>
                <div data-reveal="block">
                  <div data-reveal-inner className="origin-bottom">
                    <p className="max-w-160 text-[15px] leading-[1.7] tracking-tight text-foreground/65 sm:text-[16px]">
                      {project.play.craft}
                    </p>
                  </div>
                </div>
              </section>
            ) : null}

            {project.frames && project.frames.length > 0 ? (
              <section className="flex flex-col gap-6">
                <div data-reveal="block">
                  <div data-reveal-inner className="origin-bottom flex flex-col gap-3">
                    <p className="font-mono text-[13px] tracking-tight text-foreground/45">
                      01
                    </p>
                    <h2 className="font-serif text-[2rem] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[2.5rem]">
                      Around the Block
                    </h2>
                    <p className="max-w-160 text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
                      The first view holds the whole corner: the convenience store, the coffee sign, the pole, and the turning road. The next steps back to the apartments across the street. A coffee shop sits on the lane, with a scooter in the green strip. A convex mirror and a one-way sign close the walk, looking down the block.
                    </p>
                  </div>
                </div>
                <div
                  data-reveal-stagger
                  className="grid grid-cols-1 gap-4 md:grid-cols-2"
                >
                  {project.frames.map((frame) => (
                    <div key={frame.src} data-reveal="card">
                      <div
                        data-reveal-inner
                        className="origin-bottom overflow-hidden rounded-3xl border border-foreground/8 bg-foreground/5"
                      >
                        <img
                          src={frame.src}
                          alt={frame.alt}
                          className="h-auto w-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div data-reveal="block">
                  <div data-reveal-inner className="origin-bottom">
                    <p className="max-w-160 text-[15px] leading-[1.7] tracking-tight text-foreground/65 sm:text-[16px]">
                      The block is a PCG graph. A point keeps a private attribute and a public one. A grammar splits a wall into floors, a finer split makes the segments, and another pass builds the roof. A child graph stores the data for each building, and an offset keeps the pieces apart. The shopfront is its own graph, joined to a Blueprint, so the convenience store and the coffee shop can sit on the ground floor. Inside, points are scattered for the shelves and the freezer, then assembled. The road is generated from a count: rails along the green strip, a pole, the cables between poles, a pipe on the wall, and posters by the door. Wall materials are applied after that. A procedural material varies the surface, and a post-process material holds the cartoon line and the color.
                    </p>
                  </div>
                </div>
              </section>
            ) : null}

            <section className="flex flex-col gap-6">
              <div data-reveal="block">
                <div data-reveal-inner className="origin-bottom">
                  <h2 className="font-serif text-[2rem] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[2.5rem]">
                    How it was made
                  </h2>
                </div>
              </div>
              <div
                data-reveal-stagger
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
              >
                {project.stack.map((fact) => (
                  <div key={fact.label} data-reveal="card">
                    <div
                      data-reveal-inner
                      className="origin-bottom flex h-full flex-col gap-2 rounded-3xl border border-foreground/8 bg-background p-5 sm:p-6"
                    >
                      <h3 className="text-[13px] font-medium tracking-tight text-foreground/50">
                        {fact.label}
                      </h3>
                      <p className="text-[15px] leading-snug tracking-tight text-foreground sm:text-[16px]">
                        {fact.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        ) : (
          <div className="flex flex-col gap-14 sm:gap-20">
            <section className="flex flex-col gap-6">
              <div data-reveal="block">
                <div data-reveal-inner className="origin-bottom">
                  <h2 className="font-serif text-[2rem] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[2.5rem]">
                    What was explored
                  </h2>
                </div>
              </div>
              <div
                data-reveal-stagger
                className={`grid grid-cols-1 gap-4 ${
                  project.compared.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2"
                }`}
              >
                {project.compared.map((item) => (
                  <div key={item.title} data-reveal="card">
                    <div
                      data-reveal-inner
                      className="origin-bottom flex h-full flex-col gap-3 rounded-3xl border border-foreground/8 bg-background p-6"
                    >
                      <h3 className="text-[17px] font-medium tracking-tight text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-[15px] leading-[1.7] tracking-tight text-foreground/70">
                        {item.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="flex flex-col gap-6">
              <div data-reveal="block">
                <div data-reveal-inner className="origin-bottom">
                  <h2 className="font-serif text-[2rem] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[2.5rem]">
                    Study
                  </h2>
                </div>
              </div>
              <div
                data-reveal-stagger
                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                {project.study.map((fact) => (
                  <div key={fact.label} data-reveal="card">
                    <div
                      data-reveal-inner
                      className="origin-bottom flex h-full flex-col gap-2 rounded-3xl border border-foreground/8 bg-background p-5 sm:p-6"
                    >
                      <h3 className="text-[13px] font-medium tracking-tight text-foreground/50">
                        {fact.label}
                      </h3>
                      <p className="text-[15px] leading-snug tracking-tight text-foreground sm:text-[16px]">
                        {fact.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="flex flex-col gap-6">
              <div data-reveal="block">
                <div data-reveal-inner className="origin-bottom flex flex-col gap-3">
                  <h2 className="font-serif text-[2rem] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[2.5rem]">
                    Findings
                  </h2>
                </div>
              </div>
              <div className="flex flex-col gap-8">
                {project.findings.map((finding) => (
                  <div key={finding.title} data-reveal="block">
                    <div data-reveal-inner className="origin-bottom flex flex-col gap-2">
                      <h3 className="text-[17px] font-medium tracking-tight text-foreground sm:text-[18px]">
                        {finding.title}
                      </h3>
                      <p className="max-w-160 text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
                        {finding.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="flex flex-col gap-4">
              <div data-reveal="block">
                <div data-reveal-inner className="origin-bottom flex flex-col gap-3">
                  <h2 className="font-serif text-[2rem] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[2.5rem]">
                    What it changes
                  </h2>
                  <p className="max-w-160 text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
                    {project.changes}
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}
      </article>
      <div className="h-12 sm:h-16" />
    </ScrollRevealRoot>
  );
}
