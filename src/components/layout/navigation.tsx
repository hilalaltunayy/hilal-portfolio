"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Dictionary, Lang, SocialLink } from "@/types";

type NavigationProps = {
  lang: Lang;
  dictionary: Dictionary;
  socials: SocialLink[];
};

const navigationItems = [
  ["work", "#work", false],
  ["experience", "#experience", false],
  ["capabilities", "#capabilities", false],
  ["about", "#about", false],
  ["products", "https://demo.hilalaltunay.com", true],
  ["contact", "#contact", false],
] as const;

export function Navigation({ lang, dictionary, socials }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState("");
  const otherLang = lang === "tr" ? "en" : "tr";
  const linkedin = socials.find((item) => item.key === "linkedin");

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="section-shell pt-4">
        <div className="soft-panel flex min-h-16 items-center justify-between rounded-full px-4 sm:px-5">
          <Link
            href={`/${lang}`}
            className="mobile-nav-brand flex items-center gap-3 rounded-full px-3 py-2"
          >
            <span className="h-2 w-2 rounded-full bg-secondary-accent" />
            <span className="mono text-[0.68rem] uppercase tracking-[0.22em] text-secondary-text">
              Hilal Yeşim Altunay
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navigationItems.map(([key, href, external]) => (
              <a
                key={key}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="rounded-full px-4 py-2 text-sm text-secondary-text transition hover:text-primary-text"
              >
                {dictionary.nav[key]}
              </a>
            ))}
          </nav>

          <div className="mobile-nav-controls flex items-center gap-2">
            {linkedin ? (
              <Link
                href={linkedin.href}
                target="_blank"
                rel="noreferrer"
                data-cursor="open"
                className="hidden rounded-full border border-border px-3 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-secondary-text transition hover:text-primary-text md:inline-flex"
              >
                {dictionary.nav.visitLinkedin}
              </Link>
            ) : null}
            <Link
              href={`/${otherLang}${hash}`}
              className="mobile-nav-button mobile-lang-switch rounded-full border border-border px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary-text"
            >
              {lang.toUpperCase()} / {otherLang.toUpperCase()}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="mobile-nav-button mobile-menu-button inline-flex rounded-full border border-border p-3 text-primary-text lg:hidden"
              aria-expanded={open}
              aria-label={
                open ? dictionary.nav.closeMenu : dictionary.nav.openMenu
              }
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="section-shell lg:hidden"
          >
            <div className="soft-panel mt-3 rounded-[1.5rem] p-4">
              <nav className="flex flex-col gap-2">
                {navigationItems.map(([key, href, external]) => (
                  <a
                    key={key}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    onClick={() => setOpen(false)}
                    className="rounded-2xl px-4 py-3 text-sm text-secondary-text transition hover:bg-white/[0.04] hover:text-primary-text"
                  >
                    {dictionary.nav[key]}
                  </a>
                ))}
              </nav>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
