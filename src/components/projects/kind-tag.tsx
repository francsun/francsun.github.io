import { projectKindLabel, type Project } from "@/content/projects";
import type { ReactNode } from "react";

const surface = {
  design:
    "border-[#1f7a52]/30 bg-[#1f7a52]/10 text-[#17663f] dark:border-[#9dceb6]/40 dark:bg-[#9dceb6]/12 dark:text-[#c9eadb]",
  research:
    "border-[#0066ff]/28 bg-[#0066ff]/10 text-[#0b57d0] dark:border-[#7eb6ff]/40 dark:bg-[#7eb6ff]/12 dark:text-[#d3e6ff]",
} as const;

const onMedia = {
  design: "border-[#b7e0cb]/45 bg-[#143026]/70 text-[#e5f6ee]",
  research: "border-[#b9d6ff]/45 bg-[#12243d]/70 text-[#e7f1ff]",
} as const;

export function KindTag({
  kind,
  onDarkMedia = false,
}: {
  kind: Project["kind"];
  onDarkMedia?: boolean;
}): ReactNode {
  const tone = onDarkMedia ? onMedia[kind] : surface[kind];

  return (
    <span
      className={`inline-flex w-fit items-center rounded-md border px-2 py-0.5 text-[12px] font-medium tracking-tight ${tone}`}
    >
      {projectKindLabel[kind]}
    </span>
  );
}
