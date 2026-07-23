"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Dictionary, Lang, Project } from "@/types";
import { SignalVisual } from "@/components/ui/signal-visual";

type ProjectsSectionProps = {
  lang: Lang;
  dictionary: Dictionary;
  projects: Project[];
};

type FeaturedProject = Project & {
  id: string;
};

function getProjectTitle(project: Project, lang: Lang) {
  return typeof project.title === "string"
    ? project.title
    : project.title[lang];
}

export function ProjectsSection({
  lang,
  dictionary,
  projects,
}: ProjectsSectionProps) {
  const featuredProjects = useMemo<FeaturedProject[]>(
    () =>
      projects
        .filter((project) => project.featured)
        .map((project) => ({ ...project, id: project.slug })),
    [projects],
  );
  const additional = useMemo(
    () => projects.filter((project) => !project.featured),
    [projects],
  );
  const carouselRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLElement>(null);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startLeft: number;
  }>({
    active: false,
    startX: 0,
    startLeft: 0,
  });
  const reduced = useReducedMotion() ?? false;
  const [activeIndex, setActiveIndex] = useState(0);
  const [openProjectId, setOpenProjectId] = useState<string | null>(null);

  const openProject =
    featuredProjects.find((project) => project.id === openProjectId) ?? null;

  useEffect(() => {
    const track = carouselRef.current;
    if (!track) {
      return;
    }

    let frame = 0;
    const syncActiveIndex = () => {
      frame = 0;
      const cards = Array.from(
        track.querySelectorAll<HTMLElement>("[data-featured-card]"),
      );
      if (!cards.length) {
        return;
      }

      const trackCenter = track.scrollLeft + track.clientWidth / 2;
      let bestIndex = 0;
      let bestDistance = Number.POSITIVE_INFINITY;

      cards.forEach((card, index) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const distance = Math.abs(cardCenter - trackCenter);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestIndex = index;
        }
      });

      setActiveIndex((current) =>
        current === bestIndex ? current : bestIndex,
      );
    };

    const handleScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(syncActiveIndex);
      }
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    syncActiveIndex();

    return () => {
      if (frame) {
        cancelAnimationFrame(frame);
      }
      track.removeEventListener("scroll", handleScroll);
    };
  }, [featuredProjects.length]);

  useEffect(() => {
    if (!openProjectId) return;

    requestAnimationFrame(() => {
      detailRef.current?.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    });
  }, [openProjectId, reduced]);

  const scrollToIndex = (index: number) => {
    const track = carouselRef.current;
    if (!track) {
      return;
    }

    const clamped = Math.max(0, Math.min(index, featuredProjects.length - 1));
    const cards = Array.from(
      track.querySelectorAll<HTMLElement>("[data-featured-card]"),
    );
    const card = cards[clamped];
    if (!card) {
      return;
    }

    card.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "nearest",
      inline: "center",
    });
    setActiveIndex(clamped);
  };

  const startDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;

    if (target.closest("button, a, [data-no-drag]")) {
      return;
    }

    if (event.pointerType === "touch") {
      return;
    }

    const track = carouselRef.current;
    if (!track) {
      return;
    }

    dragStateRef.current = {
      active: true,
      startX: event.clientX,
      startLeft: track.scrollLeft,
    };
    track.setPointerCapture(event.pointerId);
    track.dataset.dragging = "true";
  };

  const handleDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const track = carouselRef.current;
    const drag = dragStateRef.current;
    if (!track || !drag.active) {
      return;
    }

    const delta = event.clientX - drag.startX;
    track.scrollLeft = drag.startLeft - delta;
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const track = carouselRef.current;
    const drag = dragStateRef.current;
    if (!track || !drag.active) {
      return;
    }

    dragStateRef.current.active = false;
    track.releasePointerCapture(event.pointerId);
    delete track.dataset.dragging;
  };

  return (
    <section
      id="work"
      className="section-anchor section-shell pt-18"
      aria-labelledby="work-label"
    >
      <div data-reveal>
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between gap-4">
            <p id="work-label" className="eyebrow">
              {dictionary.sections.selectedWork}
            </p>
            <div className="hidden items-center gap-2 lg:flex">
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex - 1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-secondary-text transition hover:text-primary-text"
                aria-label={lang === "tr" ? "Önceki proje" : "Previous project"}
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex + 1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-secondary-text transition hover:text-primary-text"
                aria-label={lang === "tr" ? "Sonraki proje" : "Next project"}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div
            className="featured-carousel"
            ref={carouselRef}
            onPointerDown={startDrag}
            onPointerMove={handleDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            {featuredProjects.map((project, index) => (
              <FeaturedProjectCard
                key={project.id}
                project={project}
                lang={lang}
                dictionary={dictionary}
                isActive={activeIndex === index}
                isExpanded={openProjectId === project.id}
                onToggle={(event) => {
                  event.preventDefault();
                  event.stopPropagation();

                  setOpenProjectId((current) =>
                    current === project.id ? null : project.id,
                  );
                }}
                onSelect={() => scrollToIndex(index)}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {featuredProjects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                aria-controls={`project-details-${project.id}`}
                onClick={() => scrollToIndex(index)}
                className={`mono rounded-full border px-3 py-2 text-[0.68rem] uppercase tracking-[0.18em] transition ${
                  activeIndex === index
                    ? "border-secondary-accent/45 bg-secondary-accent/10 text-primary-text"
                    : "border-border text-secondary-text"
                }`}
              >
                {project.index}
              </button>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {openProject && (
          <motion.section
            id={`project-details-${openProject.id}`}
            ref={detailRef}
            key={openProject.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: reduced ? 0.01 : 0.22, ease: "easeOut" }}
            className="featured-project-detail soft-panel mt-6 rounded-[1.8rem] p-5 sm:p-6"
          >
            <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
              <div className="grid gap-5">
                <div>
                  <p className="mono text-[0.68rem] uppercase tracking-[0.22em] text-secondary-accent">
                    {openProject.index} · {openProject.area[lang]}
                  </p>
                  <h3 className="mt-3 text-[clamp(1.55rem,2.3vw,2.4rem)] font-semibold leading-[1.05] text-balance">
                    {getProjectTitle(openProject, lang)}
                  </h3>
                </div>

                <DetailBlock
                  label={
                    openProject.slug === "irec-telemetry"
                      ? lang === "tr"
                        ? "Problem / zorluk"
                        : "Problem / challenge"
                      : dictionary.projects.problem
                  }
                  value={openProject.problem[lang]}
                />
                <DetailBlock
                  label={lang === "tr" ? "Katkım" : "Contribution"}
                  value={openProject.contribution[lang]}
                />
                <DetailBlock
                  label={
                    openProject.slug === "world-model"
                      ? lang === "tr"
                        ? "Güncel teknik yön"
                        : "Technical direction"
                      : openProject.slug === "irec-telemetry"
                        ? lang === "tr"
                          ? "Takım / mühendislik kapsamı"
                          : "Engineering scope"
                        : lang === "tr"
                          ? "Mühendislik kararları"
                          : "Engineering decisions"
                  }
                  value={
                    openProject.engineeringDecisions?.[lang] ??
                    openProject.tools.join(" · ")
                  }
                />
                <DetailBlock
                  label={dictionary.projects.tools}
                  value={openProject.tools.join(" · ")}
                />
                <DetailBlock
                  label={dictionary.projects.status}
                  value={openProject.status[lang]}
                />
                {openProject.recognition ? (
                  <DetailBlock
                    label={dictionary.projects.recognition}
                    value={openProject.recognition[lang]}
                  />
                ) : null}
              </div>

              <div className="grid gap-4 self-start">
                <SignalVisual
                  kind={openProject.visualKind}
                  label={getProjectTitle(openProject, lang)}
                />
                <div className="rounded-[1.35rem] border border-white/8 bg-background-soft/70 p-4">
                  <p className="eyebrow">{dictionary.projects.technologies}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {openProject.technologies.map((technology) => (
                      <MetaPill key={technology}>{technology}</MetaPill>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <div className="mt-12 grid gap-5 xl:grid-cols-2">
        {additional.map((project) => (
          <AdditionalProjectCard
            key={project.slug}
            project={project}
            lang={lang}
            dictionary={dictionary}
          />
        ))}
      </div>
    </section>
  );
}

function FeaturedProjectCard({
  project,
  lang,
  dictionary,
  isActive,
  isExpanded,
  onToggle,
  onSelect,
}: {
  project: FeaturedProject;
  lang: Lang;
  dictionary: Dictionary;
  isActive: boolean;
  isExpanded: boolean;
  onToggle: (event: React.MouseEvent<HTMLButtonElement>) => void;
  onSelect: () => void;
}) {
  return (
    <article
      className={`soft-panel featured-project-card rounded-[2rem] p-5 sm:p-6 ${isActive ? "is-active" : ""}`}
      data-featured-card
      role="tabpanel"
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_260px] lg:items-start">
        <div className="min-w-0">
          <button
            type="button"
            onClick={onSelect}
            className="block text-left"
            aria-label={`${project.index} ${getProjectTitle(project, lang)}`}
          >
            <span className="mono text-[0.7rem] uppercase tracking-[0.24em] text-secondary-accent">
              {project.index}
            </span>
            <h3 className="mt-3 text-[clamp(1.65rem,2.5vw,2.85rem)] font-semibold leading-[1.03] text-balance">
              {getProjectTitle(project, lang)}
            </h3>
          </button>
          <p className="mt-4 max-w-2xl text-base leading-7 text-primary-text/92">
            {project.shortSummary[lang]}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <MetaPill>{project.area[lang]}</MetaPill>
            <MetaPill>{project.status[lang]}</MetaPill>
            {project.technologies.slice(0, 6).map((item) => (
              <MetaPill key={item}>{item}</MetaPill>
            ))}
          </div>
          <div className="relative z-10 mt-5 pointer-events-auto">
            <button
              type="button"
              data-no-drag
              aria-expanded={isExpanded}
              aria-controls={`project-details-${project.id}`}
              onClick={onToggle}
              className="rounded-full border border-border px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-secondary-text transition hover:text-primary-text"
            >
              {isExpanded
                ? dictionary.projects.collapse
                : dictionary.projects.expand}
            </button>
          </div>
        </div>

        <div
          className="project-compact-visual pointer-events-none"
          aria-hidden="true"
        >
          <SignalVisual
            kind={project.visualKind}
            compact
            label={getProjectTitle(project, lang)}
          />
        </div>
      </div>
    </article>
  );
}

function AdditionalProjectCard({
  project,
  lang,
  dictionary,
}: {
  project: Project;
  lang: Lang;
  dictionary: Dictionary;
}) {
  const [open, setOpen] = useState(false);
  const isEvOptimization = project.slug === "ev-charging";

  return (
    <article className="soft-panel rounded-[1.8rem] p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <span className="mono text-[0.68rem] uppercase tracking-[0.22em] text-secondary-accent">
            {project.index}
          </span>
          <h3 className="mt-3 text-2xl font-semibold leading-tight text-balance">
            {getProjectTitle(project, lang)}
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-secondary-text">
            {project.shortSummary[lang]}
          </p>
        </div>
        <div className="h-[118px] w-[118px] shrink-0 sm:h-[136px] sm:w-[136px]">
          <SignalVisual kind={project.visualKind} compact />
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <MetaPill>{project.area[lang]}</MetaPill>
        {project.technologies.slice(0, 5).map((item) => (
          <MetaPill key={item}>{item}</MetaPill>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="mt-5 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-secondary-text transition hover:text-primary-text"
      >
        {open ? dictionary.projects.collapse : dictionary.projects.expand}
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="mt-5 grid gap-4 rounded-[1.4rem] border border-white/8 bg-white/[0.03] p-4"
          >
            {isEvOptimization && project.objective ? (
              <DetailBlock
                label={lang === "tr" ? "Proje Hedefi" : "Project Objective"}
                value={project.objective[lang]}
              />
            ) : null}
            <DetailBlock
              label={dictionary.projects.problem}
              value={project.problem[lang]}
            />
            {isEvOptimization && project.vehicleProfile ? (
              <DetailBlock
                label={
                  lang === "tr"
                    ? "Kişiselleştirilmiş Araç Profili"
                    : "Personalized Vehicle Profile"
                }
                value={project.vehicleProfile[lang]}
              />
            ) : null}
            {isEvOptimization && project.routeLogic ? (
              <DetailBlock
                label={
                  lang === "tr"
                    ? "Rota Optimizasyon Mantığı"
                    : "Route Optimization Logic"
                }
                value={project.routeLogic[lang]}
              />
            ) : null}
            {isEvOptimization && project.preferenceFilters ? (
              <DetailBlock
                label={
                  lang === "tr"
                    ? "Kullanıcı Tercih Filtreleri"
                    : "User Preference Filters"
                }
                value={project.preferenceFilters[lang]}
              />
            ) : null}
            {isEvOptimization && project.stationAvailability ? (
              <DetailBlock
                label={
                  lang === "tr"
                    ? "Şarj İstasyonu Uygunluğu"
                    : "Charging-Station Availability"
                }
                value={project.stationAvailability[lang]}
              />
            ) : null}
            {isEvOptimization && project.aiDirection ? (
              <DetailBlock
                label={
                  lang === "tr"
                    ? "Yapay Zekâ ve Optimizasyon Yönü"
                    : "AI and Model Direction"
                }
                value={project.aiDirection[lang]}
              />
            ) : null}
            <DetailBlock
              label={dictionary.projects.contribution}
              value={project.contribution[lang]}
            />
            <DetailBlock
              label={
                project.slug === "ecommerce-platform"
                  ? lang === "tr"
                    ? "Mühendislik Kapsamı"
                    : "Engineering Scope"
                  : lang === "tr"
                    ? "Mühendislik kararları"
                    : "Engineering decisions"
              }
              value={
                project.engineeringDecisions?.[lang] ??
                project.tools.join(" · ")
              }
            />
            {isEvOptimization ? (
              <>
                <DetailBlock
                  label={dictionary.projects.technologies}
                  value={project.technologies.join(" · ")}
                />
                <DetailBlock
                  label={dictionary.projects.status}
                  value={project.status[lang]}
                />
              </>
            ) : null}
            <DetailBlock
              label={dictionary.projects.tools}
              value={project.tools.join(" · ")}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  );
}

function DetailBlock({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div>
      <p className="eyebrow">{label}</p>
      <div className="mt-2 whitespace-pre-line text-sm leading-7 text-secondary-text">
        {value}
      </div>
    </div>
  );
}

function MetaPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="mono rounded-full border border-border px-3 py-2 text-[0.66rem] uppercase tracking-[0.14em] text-secondary-text">
      {children}
    </span>
  );
}
