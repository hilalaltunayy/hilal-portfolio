"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const halo = ref.current;
    if (!halo) {
      return;
    }

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    if (reduced || coarse) {
      halo.style.display = "none";
      return;
    }

    let x = -100;
    let y = -100;
    let frame = 0;

    const flush = () => {
      halo.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = 0;
    };

    const schedule = () => {
      if (!frame) {
        frame = requestAnimationFrame(flush);
      }
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        return;
      }
      x = event.clientX;
      y = event.clientY;
      halo.style.opacity = "1";
      schedule();
    };

    const hide = () => {
      halo.style.opacity = "0";
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerleave", hide);

    return () => {
      if (frame) {
        cancelAnimationFrame(frame);
      }
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerleave", hide);
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="pointer-halo" />;
}
