"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function PageEffects() {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const mobile = window.matchMedia("(max-width: 767px)").matches;

    if (!registered) {
      gsap.registerPlugin(ScrollTrigger);
      registered = true;
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((section) => {
        const isMobileSafeSection =
          mobile &&
          (section.closest("#about") !== null ||
            section.closest("#contact") !== null);

        if (isMobileSafeSection) {
          gsap.set(section, {
            opacity: 1,
            y: 0,
            clearProps: "transform,visibility,filter,clipPath",
          });
          return;
        }

        gsap.fromTo(
          section,
          { opacity: reduced ? 1 : 0, y: reduced ? 0 : 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 90%",
            },
          },
        );
      });

      const refresh = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(refresh).catch(() => undefined);
      window.addEventListener("load", refresh);

      return () => {
        window.removeEventListener("load", refresh);
      };
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return null;
}
