import { useLayoutEffect, type ReactNode } from "react";
import { getLenis } from "@/lib/lenis";
import {
  easeOut,
  gsap,
  registerGsap,
  reducedMotion,
  ScrollTrigger,
} from "@/lib/gsap";

export function HomeOpening({ children }: { children: ReactNode }): ReactNode {
  useLayoutEffect(() => {
    registerGsap();
    if (reducedMotion()) return;

    document.documentElement.classList.add("is-opening");
    const lenis = getLenis();
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      const nav = document.querySelector<HTMLElement>("[data-opening-nav]");
      const moduleEl = document.querySelector<HTMLElement>("[data-hero-module]");
      const inner = document.querySelector<HTMLElement>(
        "[data-hero-module-inner]",
      );
      if (!moduleEl || !inner) return;

      gsap.set(nav, { autoAlpha: 0, y: -24 });
      gsap.set(moduleEl, { overflow: "hidden" });
      gsap.set(inner, {
        yPercent: 88,
        scaleY: 1.1,
        transformOrigin: "50% 100%",
        force3D: true,
      });

      const tl = gsap.timeline({
        defaults: { ease: easeOut },
        onComplete: () => {
          gsap.set(inner, { clearProps: "transform,yPercent,scaleY" });
          gsap.set(moduleEl, { overflow: "visible", clearProps: "overflow" });
          document.documentElement.classList.remove("is-opening");
          document.documentElement.style.overflow = "";
          getLenis()?.start();
          ScrollTrigger.refresh();
        },
      });

      tl.to(nav, { autoAlpha: 1, y: 0, duration: 1.15 }, 0);
      tl.to(
        inner,
        { yPercent: 0, scaleY: 1, duration: 1.45, force3D: true },
        0,
      );
    });

    return () => {
      ctx.revert();
      document.documentElement.classList.remove("is-opening");
      document.documentElement.style.overflow = "";
      lenis?.start();
      const nav = document.querySelector<HTMLElement>("[data-opening-nav]");
      if (nav) gsap.set(nav, { clearProps: "all" });
    };
  }, []);

  return <>{children}</>;
}
