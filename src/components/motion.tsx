"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Marks [data-reveal] once as it enters view. Content stays visible with no JavaScript and when motion is reduced. */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.documentElement.classList.add("motion");

    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)");
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const element = entry.target;
          if (entry.isIntersecting) {
            element.classList.add("is-in");
            observer.unobserve(element);
          } else {
            element.classList.add("will-reveal");
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
