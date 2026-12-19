"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Observe tous les éléments [data-reveal] et leur ajoute .is-visible
 * lorsqu'ils entrent dans le viewport. Un seul observer pour toute la page :
 * plus léger qu'un composant d'animation par élément.
 * Les styles (et le respect de prefers-reduced-motion) sont dans globals.css.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    // Signale au filet de sécurité de layout.tsx que les apparitions sont prises en charge
    document.documentElement.setAttribute("data-reveal-ready", "");
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"));
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
