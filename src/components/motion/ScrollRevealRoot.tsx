import { useLayoutEffect, type ReactNode } from "react";
import { registerGsap, gsap, ScrollTrigger } from "@/lib/gsap";
import { setupScrollReveals } from "@/lib/scroll-reveal";

export function ScrollRevealRoot({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}): ReactNode {
  useLayoutEffect(() => {
    registerGsap();
    const root = document.getElementById("main-content");
    if (!root) return;
    const ctx = gsap.context(() => {
      setupScrollReveals(root);
    }, root);
    void document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => ctx.revert();
  }, []);

  return (
    <main id="main-content" className={className}>
      {children}
    </main>
  );
}
