"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";

type MagneticLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  meta?: string;
  ariaLabel?: string;
};

export function MagneticLink({
  href,
  children,
  className,
  meta,
  ariaLabel,
}: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();

  const interactive = !reduced;
  const disableMagnetic =
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;

  return (
    <motion.div
      className="magnetic-link-shell"
      onPointerMove={(event) => {
        if (!interactive || disableMagnetic || event.pointerType === "touch") {
          return;
        }

        const node = ref.current;
        if (!node) {
          return;
        }

        const rect = node.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 7;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 7;
        node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }}
      onPointerLeave={() => {
        if (ref.current) {
          ref.current.style.transform = "translate3d(0px, 0px, 0)";
        }
      }}
    >
      <Link
        ref={ref}
        href={href}
        aria-label={ariaLabel}
        data-cursor="open"
        className={`magnetic-link group relative inline-flex items-center gap-4 transition-transform duration-[120ms] ${className ?? ""}`}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        <span>{children}</span>
        {meta ? (
          <span className="magnetic-link-meta mono text-[0.68rem] uppercase tracking-[0.18em] text-secondary-text opacity-0 transition duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            {meta}
          </span>
        ) : null}
      </Link>
    </motion.div>
  );
}
