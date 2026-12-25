import type { ReactNode } from "react";

type Entry = {
  school: string;
  degree: string;
  period: string;
  logo: string;
  full?: boolean;
};

const ENTRIES: Entry[] = [
  {
    school: "University of Liverpool",
    degree: "PhD, Industrial Design",
    period: "Dec 2019 – Dec 2024",
    logo: "/logos/liverpool.png",
  },
  {
    school: "The Chinese University of Hong Kong",
    degree: "MSc, Computer Science",
    period: "Sep 2014 – Nov 2015",
    logo: "/logos/cuhk.png",
  },
  {
    school: "Dalian Maritime University",
    degree: "MEng, Computer Technology",
    period: "Sep 2011 – Jul 2013",
    logo: "/logos/dlmu.png",
  },
  {
    school: "Chongqing University of Posts and Telecommunications",
    degree: "BEng, Information Security",
    period: "Sep 2007 – Jul 2011",
    logo: "/logos/cqupt.png",
    full: true,
  },
];

const ROW_HEIGHT = 64;

export function Education(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        Education
      </h3>
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative rounded-4xl border p-2 sm:p-4">
        <ul className="flex flex-col gap-2">
          {ENTRIES.map((entry) => (
            <li
              key={`${entry.school}-${entry.period}`}
              className="bg-background border-foreground/5 flex items-center gap-4 rounded-3xl border p-2"
              style={{ minHeight: ROW_HEIGHT }}
            >
              <SchoolLogo entry={entry} />
              <div className="flex min-w-0 flex-col">
                <span className="text-foreground text-[17px] font-semibold tracking-tight sm:text-[18px]">
                  {entry.school}
                </span>
                <span className="text-foreground/65 mt-0.5 text-[14px] tracking-tight sm:text-[15px]">
                  {entry.degree}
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

function SchoolLogo({ entry }: { entry: Entry }): ReactNode {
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
          entry.full ? "h-full w-full object-contain" : "h-8 w-8 object-contain"
        }
        draggable={false}
      />
    </span>
  );
}
