"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { features } from "@/lib/config";
import { registerGsap, gsap, ScrollTrigger, reducedMotion } from "@/lib/gsap";
import { setLenis } from "@/lib/lenis";

const LENIS_OPTIONS = {
  duration: 1.75,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: "vertical" as const,
  gestureOrientation: "vertical" as const,
  smoothWheel: true,
  wheelMultiplier: 0.9,
  touchMultiplier: 1.6,
};

export function SmoothScroll({
  children,
}: {
  children: ReactNode;
}): ReactNode {
  useEffect(() => {
    if (!features.smoothScroll) return;
    if (reducedMotion()) return;

    registerGsap();
    const lenis = new Lenis(LENIS_OPTIONS);
    setLenis(lenis);
    lenis.on("scroll", () => {
      ScrollTrigger.update();
    });

    const onTick = (time: number): void => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);

    function handleAnchorClick(e: MouseEvent): void {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const element = document.querySelector(href);
      if (!element) return;

      e.preventDefault();
      lenis.scrollTo(element as HTMLElement, { offset: -100 });
    }

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return <>{children}</>;
}
