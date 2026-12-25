import type { ReactNode } from "react";

type Entry = {
  company: string;
  role: string;
  period: string;
  slug?: string;
  brand?: string;
};

const ENTRIES: Entry[] = [
  {
    company: "Linear",
    role: "Senior Design Engineer",
    period: "Mar 2024 – Present",
    slug: "linear",
    brand: "#5E6AD2",
  },
  {
    company: "Vercel",
    role: "Product Designer",
    period: "Aug 2022 – Feb 2024",
    slug: "vercel",
    brand: "#0a0a0a",
  },
  {
    company: "Stripe",
    role: "Design Engineer",
    period: "Jun 2021 – Jul 2022",
    slug: "stripe",
    brand: "#635BFF",
  },
  {
    company: "Figma",
    role: "UI Engineer",
    period: "Sep 2019 – May 2021",
    slug: "figma",
    brand: "#A259FF",
  },
  {
    company: "Notion",
    role: "Product Designer",
    period: "Jan 2018 – Aug 2019",
    slug: "notion",
    brand: "#111111",
  },
  {
    company: "Airbnb",
    role: "Design Intern",
    period: "May 2017 – Dec 2017",
    slug: "airbnb",
    brand: "#FF5A5F",
  },
  {
    company: "Freelance",
    role: "Designer & Developer",
    period: "2015 – 2017",
    brand: "#0AE448",
  },
];

const ROW_HEIGHT = 64;

export function Experience(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        Experience
      </h3>
      <div className="border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative rounded-4xl border px-2 py-2 sm:px-4 sm:py-4">
        <ul className="flex flex-col gap-2">
          {ENTRIES.map((entry) => (
            <li
              key={`${entry.company}-${entry.period}`}
              className="bg-background border-foreground/5 flex items-center gap-4 rounded-3xl border p-2"
              style={{ minHeight: ROW_HEIGHT }}
            >
              <CompanyLogo entry={entry} />
              <div className="flex min-w-0 flex-col">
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

function CompanyLogo({ entry }: { entry: Entry }): ReactNode {
  const initials = entry.company.charAt(0);
  return (
    <span
      className="ring-foreground/8 inline-flex h-12 w-12 shrink-0 items-center justify-center bg-white ring-1 dark:ring-white/10"
      aria-hidden="true"
      style={{
        borderRadius: 14,
        ...(entry.slug ? {} : { backgroundColor: entry.brand }),
      }}
    >
      {entry.slug ? (
        <img
          src={`https://cdn.simpleicons.org/${entry.slug}`}
          alt=""
          width={24}
          height={24}
          className="h-6 w-6"
          draggable={false}
        />
      ) : (
        <span className="text-[18px] font-semibold tracking-tight text-white">
          {initials}
        </span>
      )}
    </span>
  );
}
