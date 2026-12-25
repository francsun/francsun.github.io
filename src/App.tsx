import { Nav } from "@/components/layout/nav";
import { PageBackdrop } from "@/components/layout/page-backdrop";
import { Providers } from "@/components/layout/providers";
import { SkipToContent } from "@/components/layout/skip-to-content";
import { getProject } from "@/content/projects";
import { AboutPage } from "@/pages/AboutPage";
import { HomePage } from "@/pages/HomePage";
import { ProjectPage } from "@/pages/ProjectPage";
import { ProjectsPage } from "@/pages/ProjectsPage";
import { getLenis } from "@/lib/lenis";
import { useEffect, useLayoutEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

const TITLES: Record<string, string> = {
  "/": "Home | Portfolio",
  "/works": "Works | Portfolio",
  "/about": "About | Portfolio",
};

function resetScroll(): void {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(0, { immediate: true, force: true });
    return;
  }
  window.scrollTo(0, 0);
}

function ScrollToTop(): null {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    resetScroll();
  }, [pathname]);

  return null;
}

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    const projectSlug = pathname.startsWith("/works/")
      ? pathname.slice("/works/".length)
      : "";
    const project = projectSlug ? getProject(projectSlug) : undefined;
    document.title = project
      ? `${project.title} | Portfolio`
      : (TITLES[pathname] ?? "Portfolio");
  }, [pathname]);

  return (
    <Providers>
      <div className="site-frame site-frame--top" aria-hidden="true" />
      <div className="site-frame site-frame--left" aria-hidden="true" />
      <div className="site-frame site-frame--right" aria-hidden="true" />
      <svg
        className="site-corner site-corner--top-left"
        width="50"
        height="50"
        viewBox="0 0 50 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M5.50871e-06 0C-0.00788227 37.3001 8.99616 50.0116 50 50H5.50871e-06V0Z"
          fill="currentColor"
        />
      </svg>
      <svg
        className="site-corner site-corner--top-right"
        width="50"
        height="50"
        viewBox="0 0 50 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M5.50871e-06 0C-0.00788227 37.3001 8.99616 50.0116 50 50H5.50871e-06V0Z"
          fill="currentColor"
        />
      </svg>
      <ScrollToTop />
      <SkipToContent />
      <PageBackdrop />
      <Nav />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/works" element={<ProjectsPage />} />
        <Route path="/works/:slug" element={<ProjectPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </Providers>
  );
}
