import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

/**
 * Automatically reveals sections and staggers every card (<article>, .card-lift,
 * .surface-luxe, .service-card-fx) across all routes as the user scrolls.
 */
export function ScrollReveal() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section, [data-reveal]"),
    );
    const cards = Array.from(
      document.querySelectorAll<HTMLElement>(
        "main article, main .card-lift, main .surface-luxe",
      ),
    );

    if (prefersReduced || !("IntersectionObserver" in window)) {
      sections.forEach((el) => el.setAttribute("data-reveal", "visible"));
      cards.forEach((el) => el.setAttribute("data-card-reveal", "visible"));
      return;
    }

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "visible");
            sectionObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -30px 0px" },
    );

    const cardObserver = new IntersectionObserver(
      (entries) => {
        let localIdx = 0;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.transitionDelay = `${Math.min(localIdx * 70, 420)}ms`;
            el.setAttribute("data-card-reveal", "visible");
            // Reset delay after entrance so hover feels instant
            window.setTimeout(() => {
              el.style.transitionDelay = "0ms";
            }, 850);
            cardObserver.unobserve(el);
            localIdx++;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" },
    );

    sections.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      if (idx === 0 || rect.top < window.innerHeight * 0.94) {
        el.setAttribute("data-reveal", "visible");
      } else {
        el.setAttribute("data-reveal", "hidden");
        sectionObserver.observe(el);
      }
    });

    cards.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94) {
        el.setAttribute("data-card-reveal", "visible");
      } else {
        el.setAttribute("data-card-reveal", "hidden");
        cardObserver.observe(el);
      }
    });

    return () => {
      sectionObserver.disconnect();
      cardObserver.disconnect();
    };
  }, [pathname]);

  return null;
}
