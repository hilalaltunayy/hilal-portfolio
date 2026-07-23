"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { Dictionary, ExperienceItem, Lang } from "@/types";

type ExperienceSectionProps = {
  lang: Lang;
  dictionary: Dictionary;
  items: ExperienceItem[];
};

export function ExperienceSection({
  lang,
  dictionary,
  items,
}: ExperienceSectionProps) {
  const [active, setActive] = useState(items[0]?.company ?? "");
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.company === active),
  );
  const progressHeight = `${Math.max(0, activeIndex) * 25 + 4}%`;

  return (
    <section
      id="experience"
      className="section-anchor section-shell relative pt-22"
      aria-labelledby="experience-heading"
    >
      <div data-reveal>
        <p className="eyebrow">{dictionary.sections.experience}</p>
        <h2
          id="experience-heading"
          className="mt-4 max-w-3xl text-balance text-[clamp(1.8rem,3vw,3.4rem)] leading-[1.08]"
        >
          {dictionary.experience.trajectoryTitle}
        </h2>
      </div>

      <div className="mobile-experience-timeline relative mt-8">
        <div className="hidden md:block">
          <span className="mono absolute left-[-0.35rem] top-0 -translate-y-7 text-[0.6rem] uppercase tracking-[0.22em] text-muted-text">
            {dictionary.experience.recentCue}
          </span>
          <span className="mono absolute bottom-0 left-[-0.6rem] translate-y-7 text-[0.6rem] uppercase tracking-[0.22em] text-muted-text">
            {dictionary.experience.firstCue}
          </span>
        </div>
        <div className="absolute left-3 top-5 hidden h-[calc(100%-2rem)] w-px bg-white/8 md:block" />
        <div
          className="absolute left-3 top-5 hidden w-px bg-gradient-to-b from-secondary-accent via-secondary-accent/70 to-transparent md:block"
          style={{ height: progressHeight }}
          aria-hidden="true"
        />
        {items.map((item, index) => {
          const selected = active === item.company;
          return (
            <article
              key={item.company}
              className="mobile-experience-item group relative mb-4 rounded-[1.9rem] border border-border bg-white/[0.025] p-5 transition md:ml-14 md:p-6"
              onMouseEnter={() => setActive(item.company)}
              onFocusCapture={() => setActive(item.company)}
              data-reveal
            >
              <span
                aria-hidden="true"
                className={`mobile-experience-node absolute rounded-full border md:hidden ${
                  selected
                    ? "border-secondary-accent bg-secondary-accent"
                    : "border-primary-accent/30 bg-background"
                }`}
              />
              <span
                className={`absolute left-[-2.85rem] top-8 hidden h-5 w-5 rounded-full border shadow-[0_0_0_10px_rgba(7,7,9,0.92)] md:block ${
                  selected
                    ? "border-secondary-accent bg-secondary-accent"
                    : "border-primary-accent/30 bg-background"
                }`}
              />
              {selected ? (
                <span className="absolute left-[-2.38rem] top-12 hidden h-14 w-px bg-gradient-to-b from-secondary-accent to-transparent md:block" />
              ) : null}
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0">
                  <p className="mono text-[0.68rem] uppercase tracking-[0.22em] text-secondary-accent">
                    {String(index + 1).padStart(2, "0")} · {item.role[lang]}
                  </p>
                  <Link
                    href={item.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="open"
                    className="mt-3 inline-flex items-center gap-2 text-[1.45rem] font-semibold transition group-hover:text-secondary-accent"
                    aria-label={`${item.company} ${dictionary.experience.visit}`}
                  >
                    <span>{item.company}</span>
                    <ArrowUpRight size={16} />
                  </Link>
                  <p className="mt-3 text-sm uppercase tracking-[0.16em] text-muted-text">
                    {item.area[lang]}
                  </p>
                </div>
                <Link
                  href={item.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="open"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-secondary-text transition hover:text-primary-text"
                  aria-label={`${item.company} ${dictionary.experience.visit}`}
                >
                  {dictionary.experience.visit}
                  <ArrowUpRight size={14} />
                </Link>
              </div>
              <p className="prose-muted mt-5 max-w-3xl">{item.summary[lang]}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.technologies.slice(0, 8).map((technology) => (
                  <span
                    key={technology}
                    className={`mono rounded-full border px-3 py-2 text-[0.66rem] uppercase tracking-[0.16em] transition ${
                      selected
                        ? "border-secondary-accent/35 bg-secondary-accent/10 text-primary-text"
                        : "border-border text-secondary-text"
                    }`}
                  >
                    {technology}
                  </span>
                ))}
              </div>
              <details className="mt-5 rounded-[1.2rem] border border-white/7 bg-background-soft/50 p-4">
                <summary className="cursor-pointer list-none text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-secondary-text">
                  {dictionary.experience.details}
                </summary>
                <div className="mt-4 grid gap-3">
                  {item.bullets.map((bullet) => (
                    <div
                      key={bullet[lang]}
                      className="flex gap-3 rounded-[1rem] border border-white/6 bg-white/[0.02] p-3"
                    >
                      <span
                        className={`mt-2 h-2 w-2 rounded-full ${selected ? "bg-secondary-accent" : "bg-primary-accent/50"}`}
                      />
                      <p className="text-sm leading-7 text-secondary-text">
                        {bullet[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </details>
            </article>
          );
        })}
      </div>
    </section>
  );
}
