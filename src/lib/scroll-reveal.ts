import { easeOut, gsap, reducedMotion, ScrollTrigger } from "@/lib/gsap";

export function setupScrollReveals(root: HTMLElement): void {
  if (reducedMotion()) return;

  const titles = root.querySelectorAll<HTMLElement>("[data-reveal='title']");
  titles.forEach((el) => {
    revealTextLine(el, { duration: 1.15 });
  });

  const copy = root.querySelectorAll<HTMLElement>("[data-reveal='copy']");
  copy.forEach((el) => {
    revealTextLine(el, { duration: 1.05, delay: 0.06 });
  });

  const groups = root.querySelectorAll<HTMLElement>("[data-reveal-stagger]");
  groups.forEach((group) => {
    const cards = group.querySelectorAll<HTMLElement>("[data-reveal='card']");
    if (!cards.length) return;
    cards.forEach((card, index) => {
      maskRevealModule(card, {
        delay: index * 0.14,
        trigger: group,
        start: "top 82%",
      });
    });
  });

  const blocks = root.querySelectorAll<HTMLElement>("[data-reveal='block']");
  blocks.forEach((el) => {
    maskRevealModule(el, { start: "top 85%" });
  });

  ScrollTrigger.refresh();
}

function revealTextLine(
  el: HTMLElement,
  options: { duration: number; delay?: number },
): void {
  const inner =
    el.querySelector<HTMLElement>("[data-reveal-inner]") ?? el;
  if (inner === el) return;

  gsap.set(inner, { y: "108%", force3D: true });
  gsap.to(inner, {
    y: "0%",
    duration: options.duration,
    delay: options.delay ?? 0,
    ease: "expo.out",
    force3D: true,
    scrollTrigger: {
      trigger: el,
      start: "top 86%",
      once: true,
    },
  });
}

function maskRevealModule(
  el: HTMLElement,
  options: {
    delay?: number;
    trigger?: Element;
    start?: string;
  } = {},
): void {
  const inner =
    el.querySelector<HTMLElement>(":scope > [data-reveal-inner]") ??
    (el.firstElementChild as HTMLElement | null) ??
    el;
  if (inner === el) return;

  gsap.set(el, { overflow: "hidden" });
  gsap.set(inner, {
    yPercent: 88,
    scaleY: 1.14,
    transformOrigin: "50% 100%",
  });
  gsap.to(inner, {
    yPercent: 0,
    scaleY: 1,
    duration: 1.45,
    delay: options.delay ?? 0,
    ease: easeOut,
    scrollTrigger: {
      trigger: options.trigger ?? el,
      start: options.start ?? "top 82%",
      once: true,
    },
    onComplete: () => {
      gsap.set(inner, { clearProps: "transform,yPercent,scaleY" });
      gsap.set(el, { overflow: "visible", clearProps: "overflow" });
    },
  });
}
