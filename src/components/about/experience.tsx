import type { ReactNode } from "react";

type Entry = {
  company: string;
  role: string;
  period: string;
  logo?: string;
  compact?: boolean;
};

const EXPERIENCE: Entry[] = [
  {
    company: "Huizhou City Vocational College",
    role: "AI Programme Lead & Lecturer",
    period: "Sep 2025 – Present",
  },
  {
    company: "Shanghai Angtuofei Education Technology",
    role: "Education Consultant",
    period: "Sep 2022 – Present",
  },
  {
    company: "China Mobile IoT",
    role: "Senior Data Analyst",
    period: "Jul 2018 – Jun 2019",
    logo: "/logos/china-mobile.png",
    compact: true,
  },
  {
    company: "Ping An Property & Casualty",
    role: "Data Analyst / UX Researcher",
    period: "Nov 2015 – Jun 2018",
    logo: "/logos/pingan.png",
  },
  {
    company: "Coolpad",
    role: "UX Researcher",
    period: "Jul 2013 – Aug 2014",
    logo: "/logos/coolpad.png",
    compact: true,
  },
];

export function Experience(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        Experience
      </h3>
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative rounded-4xl border px-2 py-2 sm:px-4 sm:py-4">
        <ul className="flex flex-col gap-2">
          {EXPERIENCE.map((entry) => (
            <li
              key={`${entry.company}-${entry.period}`}
              className="bg-background border-foreground/5 flex items-center gap-4 rounded-3xl border p-2"
            >
              <OrgMark entry={entry} />
              <div className="flex min-w-0 flex-col py-1">
                <span className="text-foreground text-[17px] font-semibold tracking-tight sm:text-[18px]">
                  {entry.company}
                </span>
                <span className="text-foreground/65 mt-0.5 text-[14px] tracking-tight sm:text-[15px]">
                  {entry.role}
                  <span className="text-foreground/30 mx-2">•</span>
                  <span className="text-foreground/55">{entry.period}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function OrgMark({ entry }: { entry: Entry }): ReactNode {
  if (!entry.logo) {
    return (
      <span
        className="border-foreground/15 text-foreground/60 inline-flex h-12 w-12 shrink-0 items-center justify-center border text-[18px] font-semibold tracking-tight"
        aria-hidden="true"
        style={{ borderRadius: 14 }}
      >
        {entry.company.charAt(0)}
      </span>
    );
  }

  return (
    <span
      className="ring-foreground/10 inline-flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden bg-white ring-1"
      aria-hidden="true"
      style={{ borderRadius: 14 }}
    >
      <img
        src={entry.logo}
        alt=""
        width={48}
        height={48}
        className={
          entry.compact
            ? "h-8 w-8 object-contain"
            : "h-full w-full object-contain"
        }
        draggable={false}
      />
    </span>
  );
}
