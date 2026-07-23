"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

type BloomButtonProps = {
  href?: string;
  label: string;
  meta?: string;
  disabled?: boolean;
  download?: boolean | string;
  ariaLabel?: string;
  variant?: "light" | "outline";
  className?: string;
  cursor?: "view" | "open" | "detail" | "drag";
};

export function BloomButton({
  href,
  label,
  meta,
  disabled,
  download,
  ariaLabel,
  variant = "outline",
  className,
  cursor,
}: BloomButtonProps) {
  const reduced = useReducedMotion();
  const colors =
    variant === "light"
      ? "bg-primary-text text-background border-primary-text"
      : "bg-primary-accent/10 text-primary-text border-primary-accent/40";

  const shared =
    "group relative inline-flex min-h-14 min-w-[206px] items-center justify-between gap-4 overflow-hidden rounded-full border px-6 py-3 text-sm font-semibold tracking-[0.08em] transition-colors duration-300";

  const content = (
    <>
      <span
        className={`relative z-[2] ${variant === "light" ? "hero-primary-button-label" : ""}`}
      >
        {label}
      </span>
      {meta ? (
        <span className="mono relative z-[2] text-[0.68rem] uppercase tracking-[0.18em] opacity-75">
          {meta}
        </span>
      ) : null}
      <span className="pointer-events-none absolute inset-x-6 top-0 z-[0] h-px origin-center bg-primary-accent/85 transition-transform duration-300 group-hover:-translate-y-[5px] group-focus-visible:-translate-y-[5px]" />
      <span className="pointer-events-none absolute inset-y-4 left-0 z-[0] w-px bg-primary-accent/85 transition-transform duration-300 group-hover:-translate-x-[5px] group-focus-visible:-translate-x-[5px]" />
      <span className="pointer-events-none absolute inset-x-6 bottom-0 z-[0] h-px bg-secondary-accent/85 transition-transform duration-300 group-hover:translate-y-[5px] group-focus-visible:translate-y-[5px]" />
      <span className="pointer-events-none absolute inset-y-4 right-0 z-[0] w-px bg-secondary-accent/85 transition-transform duration-300 group-hover:translate-x-[5px] group-focus-visible:translate-x-[5px]" />
      <span className="pointer-events-none absolute inset-x-8 top-1/2 z-[1] h-px -translate-y-1/2 scale-x-0 bg-gradient-to-r from-transparent via-secondary-accent/75 to-transparent transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
    </>
  );

  if (!href || disabled) {
    return (
      <div
        aria-disabled="true"
        className={`${shared} ${colors} cursor-not-allowed opacity-55 ${className ?? ""}`}
      >
        {content}
      </div>
    );
  }

  return (
    <motion.div whileHover={reduced ? undefined : { y: -2 }}>
      <Link
        href={href}
        download={download}
        aria-label={ariaLabel ?? label}
        data-cursor={cursor}
        className={`${shared} ${colors} hover:bg-primary-text hover:text-background focus-visible:bg-primary-text focus-visible:text-background ${className ?? ""}`}
      >
        {content}
      </Link>
    </motion.div>
  );
}
