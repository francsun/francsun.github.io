import { useReducedMotion } from "@/lib/motion";
import { useEffect, useState, type ReactNode } from "react";

const FRAME_MS = 3000;

export function ProjectHero({
  stills,
  alts,
  children,
}: {
  stills: string[];
  alts?: string[];
  children?: ReactNode;
}): ReactNode {
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const count = stills.length;

  useEffect(() => {
    if (reducedMotion || count < 2) return;
    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % count);
    }, FRAME_MS);
    return () => window.clearInterval(id);
  }, [reducedMotion, count, active]);

  return (
    <div className="relative min-h-[36rem] w-full overflow-hidden rounded-4xl border border-foreground/8 bg-foreground/5 shadow-sm sm:aspect-[16/9] sm:min-h-[32rem]">
      {stills.map((src, index) => (
        <img
          key={src}
          src={src}
          alt={index === active ? (alts?.[index] ?? "") : ""}
          aria-hidden={index === active ? undefined : true}
          className={`absolute inset-0 h-full w-full scale-110 object-cover blur-[3px] brightness-105 saturate-95 ${
            reducedMotion ? "" : "transition-opacity duration-1000"
          } ${index === active ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      {count > 1 ? (
        <div
          className="absolute top-4 right-4 z-10 flex items-center gap-0.5 rounded-full bg-black/45 px-1.5 py-1 sm:top-5 sm:right-5"
          role="radiogroup"
          aria-label="Header images"
        >
          {stills.map((src, index) => (
            <button
              key={src}
              type="button"
              role="radio"
              aria-checked={index === active}
              aria-label={alts?.[index] ?? `Image ${index + 1}`}
              onClick={() => setActive(index)}
              className="focus-ring flex h-7 w-7 items-center justify-center rounded-full"
            >
              <span
                className={`block rounded-full transition-all ${
                  index === active ? "h-1.5 w-4 bg-white" : "h-1.5 w-1.5 bg-white/55"
                }`}
              />
            </button>
          ))}
        </div>
      ) : null}
      <div className="pointer-events-none absolute inset-0 bg-white/[0.07]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 text-white sm:gap-4 sm:p-10">
        {children}
      </div>
    </div>
  );
}
