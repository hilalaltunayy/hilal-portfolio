"use client";

import { useEffect, useRef } from "react";

export function AdaptiveField() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) {
      return;
    }

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    if (reduced || coarse) {
      return;
    }

    const styleTarget = document.documentElement.style;
    let nextX = window.innerWidth * 0.5;
    let nextY = window.innerHeight * 0.18;
    let frame = 0;

    const flush = () => {
      const xPercent = (nextX / window.innerWidth) * 100;
      const yPercent = (nextY / window.innerHeight) * 100;
      styleTarget.setProperty("--pointer-x", `${nextX}px`);
      styleTarget.setProperty("--pointer-y", `${nextY}px`);
      styleTarget.setProperty("--pointer-x-percent", `${xPercent}%`);
      styleTarget.setProperty("--pointer-y-percent", `${yPercent}%`);
      styleTarget.setProperty(
        "--pointer-shift-x",
        `${((xPercent - 50) / 50) * 6}px`,
      );
      styleTarget.setProperty(
        "--pointer-shift-y",
        `${((yPercent - 50) / 50) * 5}px`,
      );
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
      nextX = event.clientX;
      nextY = event.clientY;
      schedule();
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    schedule();

    return () => {
      if (frame) {
        cancelAnimationFrame(frame);
      }
      window.removeEventListener("pointermove", handleMove);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="adaptive-shell absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="adaptive-light" />
      <svg
        className="adaptive-svg adaptive-svg-top"
        viewBox="0 0 1440 780"
        preserveAspectRatio="none"
      >
        <g
          fill="none"
          stroke="rgba(168,221,209,0.26)"
          strokeWidth="1.1"
          strokeLinecap="round"
        >
          <path d="M70 130C255 125 380 240 564 288C742 334 880 218 1096 246C1250 266 1328 358 1382 430" />
          <path d="M18 538C236 476 388 500 528 596C664 688 838 730 1020 662C1178 604 1298 508 1412 432" />
        </g>
      </svg>
      <svg
        className="adaptive-svg adaptive-svg-mid"
        viewBox="0 0 1440 980"
        preserveAspectRatio="none"
      >
        <g
          fill="none"
          stroke="rgba(155,122,232,0.22)"
          strokeWidth="1.05"
          strokeLinecap="round"
        >
          <path d="M104 380C324 290 532 306 720 448C868 560 1088 582 1324 476" />
          <path d="M60 720C318 660 486 696 642 808C830 944 1038 946 1290 780" />
        </g>
      </svg>
      <div className="adaptive-node-group adaptive-node-group-a">
        <span className="adaptive-node" />
        <span className="adaptive-node" />
        <span className="adaptive-node" />
      </div>
      <div className="adaptive-node-group adaptive-node-group-b">
        <span className="adaptive-node" />
        <span className="adaptive-node" />
        <span className="adaptive-node" />
      </div>
      <div className="adaptive-node-group adaptive-node-group-c">
        <span className="adaptive-node" />
        <span className="adaptive-node" />
        <span className="adaptive-node" />
      </div>
    </div>
  );
}
