import { useReducedMotion } from "@/lib/motion";
import type { ReactNode } from "react";

export function LoopVideo({
  src,
  poster,
  label,
}: {
  src: string;
  poster: string;
  label: string;
}): ReactNode {
  const reducedMotion = useReducedMotion();

  return (
    <div className="w-full">
      <div className="rounded-2xl border border-black/70 bg-[#1a1a1a] p-2.5 pb-4 shadow-[0_22px_40px_-28px_rgba(0,0,0,0.65)] sm:p-3 sm:pb-5 dark:border-white/15 dark:bg-[#262626]">
        <div className="overflow-hidden rounded-lg bg-black ring-1 ring-white/10">
          <video
            className="aspect-video w-full bg-black object-cover"
            src={src}
            poster={poster}
            muted
            loop
            playsInline
            controls
            autoPlay={!reducedMotion}
            preload="metadata"
            aria-label={label}
          />
        </div>
      </div>
    </div>
  );
}
