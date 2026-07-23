"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BrainCircuit,
  Braces,
  CircleDashed,
  Cuboid,
  Database,
  Eye,
  Orbit,
  Radar,
  Workflow,
} from "lucide-react";
import { motion } from "motion/react";
import type {
  CapabilityCluster,
  CapabilityNode,
  Dictionary,
  Lang,
} from "@/types";

type CapabilitiesSectionProps = {
  lang: Lang;
  dictionary: Dictionary;
  clusters: CapabilityCluster[];
  nodes: CapabilityNode[];
};

type LayoutKey = "largeDesktop" | "desktop" | "tablet" | "mobile";

type Point = {
  x: number;
  y: number;
};

type ChipMetrics = {
  width: number;
  height: number;
};

type LayoutConfig = {
  canvasWidth: number;
  canvasHeight: number;
  center: Point;
  protectedRadius: number;
  gap: number;
  minHeight: number;
  panelPadding: string;
  chipFontClass: string;
  chipPaddingClass: string;
  chipMaxWidth: number;
  chipMinWidth: number;
  anchors: Record<string, Point>;
  directions: Record<string, Point[]>;
};

type PlacedNode = Point &
  ChipMetrics & {
    id: string;
  };

const iconMap = {
  brain: BrainCircuit,
  orbit: Orbit,
  scan: Radar,
  factory: Workflow,
  code: Braces,
  database: Database,
  eye: Eye,
  cube: Cuboid,
};

const baseDirections: Record<string, Point[]> = {
  ai: [
    { x: -180, y: 18 },
    { x: -104, y: -38 },
    { x: -8, y: -78 },
    { x: 98, y: -44 },
    { x: 194, y: 22 },
    { x: 182, y: 118 },
    { x: 96, y: 192 },
    { x: -30, y: 206 },
    { x: -142, y: 142 },
    { x: -210, y: 68 },
  ],
  "world-models": [
    { x: -222, y: 44 },
    { x: -124, y: -18 },
    { x: -10, y: -86 },
    { x: 124, y: -34 },
    { x: 236, y: 38 },
    { x: 212, y: 150 },
    { x: 84, y: 216 },
    { x: -138, y: 192 },
  ],
  simulation: [
    { x: -224, y: 32 },
    { x: -126, y: -24 },
    { x: -8, y: -94 },
    { x: 126, y: -38 },
    { x: 236, y: 32 },
    { x: 226, y: 146 },
    { x: 96, y: 214 },
    { x: -134, y: 196 },
  ],
  autonomous: [
    { x: -184, y: -66 },
    { x: -96, y: -146 },
    { x: 18, y: -170 },
    { x: 142, y: -130 },
    { x: 216, y: -24 },
    { x: 182, y: 96 },
    { x: 54, y: 162 },
  ],
  vision: [
    { x: -204, y: -28 },
    { x: -126, y: -110 },
    { x: -12, y: -154 },
    { x: 118, y: -134 },
    { x: 220, y: -34 },
    { x: 212, y: 90 },
    { x: 92, y: 162 },
    { x: -118, y: 138 },
  ],
  industrial: [
    { x: -164, y: -44 },
    { x: -86, y: -120 },
    { x: 12, y: -142 },
    { x: 126, y: -96 },
    { x: 166, y: 10 },
  ],
  web: [
    { x: -98, y: -112 },
    { x: -174, y: -24 },
    { x: -142, y: 92 },
    { x: -12, y: 146 },
    { x: 104, y: 90 },
  ],
  data: [
    { x: -208, y: -46 },
    { x: -112, y: -126 },
    { x: 8, y: -154 },
    { x: 130, y: -112 },
    { x: 216, y: -24 },
  ],
};

const mobileSlots: Point[] = [
  { x: 120, y: 114 },
  { x: 262, y: 86 },
  { x: 396, y: 118 },
  { x: 442, y: 242 },
  { x: 400, y: 380 },
  { x: 260, y: 434 },
  { x: 120, y: 392 },
  { x: 72, y: 254 },
  { x: 258, y: 20 },
  { x: 258, y: 506 },
];

function scaleMap(
  vectors: Record<string, Point[]>,
  scaleX: number,
  scaleY: number,
) {
  return Object.fromEntries(
    Object.entries(vectors).map(([key, points]) => [
      key,
      points.map((point) => ({
        x: Math.round(point.x * scaleX),
        y: Math.round(point.y * scaleY),
      })),
    ]),
  ) as Record<string, Point[]>;
}

const capabilityLayouts: Record<LayoutKey, LayoutConfig> = {
  largeDesktop: {
    canvasWidth: 1120,
    canvasHeight: 840,
    center: { x: 560, y: 420 },
    protectedRadius: 148,
    gap: 12,
    minHeight: 800,
    panelPadding: "p-6 sm:p-8 lg:p-10",
    chipFontClass: "text-[0.84rem] leading-[1.16]",
    chipPaddingClass: "px-3.5 py-2.5",
    chipMaxWidth: 172,
    chipMinWidth: 84,
    anchors: {
      ai: { x: 240, y: 268 },
      "world-models": { x: 502, y: 246 },
      simulation: { x: 878, y: 266 },
      autonomous: { x: 894, y: 470 },
      vision: { x: 764, y: 688 },
      industrial: { x: 312, y: 714 },
      web: { x: 150, y: 474 },
      data: { x: 548, y: 744 },
    },
    directions: scaleMap(baseDirections, 1.04, 1.06),
  },
  desktop: {
    canvasWidth: 1040,
    canvasHeight: 790,
    center: { x: 520, y: 400 },
    protectedRadius: 142,
    gap: 12,
    minHeight: 760,
    panelPadding: "p-6 sm:p-8 lg:p-9",
    chipFontClass: "text-[0.8rem] leading-[1.15]",
    chipPaddingClass: "px-3 py-2.5",
    chipMaxWidth: 160,
    chipMinWidth: 82,
    anchors: {
      ai: { x: 226, y: 258 },
      "world-models": { x: 480, y: 242 },
      simulation: { x: 804, y: 258 },
      autonomous: { x: 828, y: 462 },
      vision: { x: 694, y: 644 },
      industrial: { x: 286, y: 672 },
      web: { x: 148, y: 456 },
      data: { x: 510, y: 698 },
    },
    directions: scaleMap(baseDirections, 0.95, 0.96),
  },
  tablet: {
    canvasWidth: 920,
    canvasHeight: 760,
    center: { x: 460, y: 390 },
    protectedRadius: 136,
    gap: 10,
    minHeight: 720,
    panelPadding: "p-5 sm:p-7",
    chipFontClass: "text-[0.76rem] leading-[1.14]",
    chipPaddingClass: "px-3 py-2",
    chipMaxWidth: 158,
    chipMinWidth: 82,
    anchors: {
      ai: { x: 160, y: 162 },
      "world-models": { x: 404, y: 152 },
      simulation: { x: 736, y: 184 },
      autonomous: { x: 760, y: 414 },
      vision: { x: 614, y: 620 },
      industrial: { x: 254, y: 628 },
      web: { x: 106, y: 406 },
      data: { x: 446, y: 650 },
    },
    directions: scaleMap(baseDirections, 0.8, 0.84),
  },
  mobile: {
    canvasWidth: 520,
    canvasHeight: 620,
    center: { x: 260, y: 306 },
    protectedRadius: 102,
    gap: 8,
    minHeight: 560,
    panelPadding: "p-4 sm:p-5",
    chipFontClass: "text-[0.72rem] leading-[1.12]",
    chipPaddingClass: "px-2.5 py-1.5",
    chipMaxWidth: 132,
    chipMinWidth: 76,
    anchors: {
      ai: { x: 260, y: 306 },
      "world-models": { x: 260, y: 306 },
      simulation: { x: 260, y: 306 },
      autonomous: { x: 260, y: 306 },
      vision: { x: 260, y: 306 },
      industrial: { x: 260, y: 306 },
      web: { x: 260, y: 306 },
      data: { x: 260, y: 306 },
    },
    directions: {
      ai: mobileSlots,
      "world-models": mobileSlots,
      simulation: mobileSlots,
      autonomous: mobileSlots,
      vision: mobileSlots,
      industrial: mobileSlots,
      web: mobileSlots,
      data: mobileSlots,
    },
  },
};

function getLayoutKey(width: number): LayoutKey {
  if (width >= 1440) return "largeDesktop";
  if (width >= 1280) return "desktop";
  if (width >= 768) return "tablet";
  return "mobile";
}

function estimateChipMetrics(label: string, config: LayoutConfig): ChipMetrics {
  const roughWidth = label.length * 6.7 + 38;
  const width = Math.max(
    config.chipMinWidth,
    Math.min(config.chipMaxWidth, roughWidth),
  );
  const wraps = roughWidth > config.chipMaxWidth * 0.92 && label.includes(" ");

  return {
    width,
    height: wraps ? 50 : 38,
  };
}

function clampPosition(
  point: Point,
  metrics: ChipMetrics,
  config: LayoutConfig,
): Point {
  const halfW = metrics.width / 2;
  const halfH = metrics.height / 2;

  return {
    x: Math.min(config.canvasWidth - halfW - 22, Math.max(halfW + 22, point.x)),
    y: Math.min(
      config.canvasHeight - halfH - 22,
      Math.max(halfH + 22, point.y),
    ),
  };
}

function keepOutsideCenter(
  point: Point,
  metrics: ChipMetrics,
  config: LayoutConfig,
): Point {
  const dx = point.x - config.center.x;
  const dy = point.y - config.center.y;
  const distance = Math.hypot(dx, dy) || 1;
  const guardRadius =
    config.protectedRadius + Math.max(metrics.width, metrics.height) * 0.22;

  if (distance >= guardRadius) {
    return point;
  }

  const factor = guardRadius / distance;
  return {
    x: config.center.x + dx * factor,
    y: config.center.y + dy * factor,
  };
}

function getOverlapDelta(a: PlacedNode, b: PlacedNode, gap: number) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const overlapX = a.width / 2 + b.width / 2 + gap - Math.abs(dx);
  const overlapY = a.height / 2 + b.height / 2 + gap - Math.abs(dy);

  if (overlapX <= 0 || overlapY <= 0) {
    return null;
  }

  return { dx, dy, overlapX, overlapY };
}

function collisionPass(items: PlacedNode[], config: LayoutConfig) {
  const next = items.map((item) => ({ ...item }));

  for (let iteration = 0; iteration < 14; iteration += 1) {
    let moved = false;

    for (let i = 0; i < next.length; i += 1) {
      for (let j = i + 1; j < next.length; j += 1) {
        const a = next[i];
        const b = next[j];
        const delta = getOverlapDelta(a, b, config.gap);

        if (!delta) {
          continue;
        }

        moved = true;

        if (delta.overlapX < delta.overlapY) {
          const direction =
            delta.dx === 0 ? (a.id < b.id ? -1 : 1) : Math.sign(delta.dx);
          const shift = delta.overlapX / 2 + 1;
          a.x += direction * shift;
          b.x -= direction * shift;
        } else {
          const direction =
            delta.dy === 0 ? (a.id < b.id ? -1 : 1) : Math.sign(delta.dy);
          const shift = delta.overlapY / 2 + 1;
          a.y += direction * shift;
          b.y -= direction * shift;
        }

        const aPoint = clampPosition(
          keepOutsideCenter(a, a, config),
          a,
          config,
        );
        const bPoint = clampPosition(
          keepOutsideCenter(b, b, config),
          b,
          config,
        );
        a.x = aPoint.x;
        a.y = aPoint.y;
        b.x = bPoint.x;
        b.y = bPoint.y;
      }
    }

    if (!moved) {
      break;
    }
  }

  return next;
}

function stabilizeNodes(items: PlacedNode[], config: LayoutConfig) {
  const ordered = items
    .map((item) => ({ ...item }))
    .sort(
      (a, b) =>
        Math.hypot(a.x - config.center.x, a.y - config.center.y) -
        Math.hypot(b.x - config.center.x, b.y - config.center.y),
    );

  for (let i = 0; i < ordered.length; i += 1) {
    const current = ordered[i];

    for (let iteration = 0; iteration < 28; iteration += 1) {
      const hit = ordered
        .slice(0, i)
        .find((item) => getOverlapDelta(current, item, config.gap));

      if (!hit) {
        break;
      }

      const dx = current.x - config.center.x || current.x - hit.x || 1;
      const dy = current.y - config.center.y || current.y - hit.y || 1;
      const length = Math.hypot(dx, dy) || 1;
      const nextPoint = clampPosition(
        keepOutsideCenter(
          {
            x: current.x + (dx / length) * 18,
            y: current.y + (dy / length) * 18 + (iteration % 2 === 0 ? 6 : -6),
          },
          current,
          config,
        ),
        current,
        config,
      );

      current.x = nextPoint.x;
      current.y = nextPoint.y;
    }
  }

  return ordered;
}

function getVisibleNodes(
  layoutKey: LayoutKey,
  nodes: CapabilityNode[],
  active: string,
  activeCluster: CapabilityCluster,
) {
  if (layoutKey !== "mobile") {
    return nodes;
  }

  return nodes.filter(
    (node) =>
      node.category === active || activeCluster.related.includes(node.id),
  );
}

export function CapabilitiesSection({
  lang,
  dictionary,
  clusters,
  nodes,
}: CapabilitiesSectionProps) {
  const [active, setActive] = useState("simulation");
  const [layoutKey, setLayoutKey] = useState<LayoutKey>("desktop");

  useEffect(() => {
    const updateLayout = () => {
      setLayoutKey(getLayoutKey(window.innerWidth));
    };

    updateLayout();
    window.addEventListener("resize", updateLayout, { passive: true });

    return () => {
      window.removeEventListener("resize", updateLayout);
    };
  }, []);

  const config = capabilityLayouts[layoutKey];
  const activeCluster =
    clusters.find((cluster) => cluster.id === active) ?? clusters[0];
  const visibleNodes = useMemo(
    () => getVisibleNodes(layoutKey, nodes, active, activeCluster),
    [active, activeCluster, layoutKey, nodes],
  );

  const positionedNodes = useMemo(() => {
    const nodesByCategory = visibleNodes.reduce<
      Record<string, CapabilityNode[]>
    >((acc, node) => {
      acc[node.category] ??= [];
      acc[node.category].push(node);
      return acc;
    }, {});

    const placed: PlacedNode[] = [];

    Object.entries(nodesByCategory).forEach(([category, categoryNodes]) => {
      const anchor = config.anchors[category] ?? config.center;
      const directions = config.directions[category] ?? [{ x: 0, y: 0 }];

      categoryNodes.forEach((node, index) => {
        const metrics = estimateChipMetrics(node.label[lang], config);
        const vector = directions[index % directions.length] ?? { x: 0, y: 0 };
        const ringBoost =
          layoutKey === "mobile" ? 1 : index >= directions.length ? 1.12 : 1;

        let point = {
          x:
            layoutKey === "mobile" ? vector.x : anchor.x + vector.x * ringBoost,
          y:
            layoutKey === "mobile" ? vector.y : anchor.y + vector.y * ringBoost,
        };

        point = clampPosition(
          keepOutsideCenter(point, metrics, config),
          metrics,
          config,
        );

        placed.push({
          id: node.id,
          width: metrics.width,
          height: metrics.height,
          x: point.x,
          y: point.y,
        });
      });
    });

    const corrected = stabilizeNodes(collisionPass(placed, config), config);
    return new Map(corrected.map((item) => [item.id, item]));
  }, [config, lang, layoutKey, visibleNodes]);

  const desktopControls =
    layoutKey === "largeDesktop" || layoutKey === "desktop";
  const tabletControls = layoutKey === "tablet";

  return (
    <section
      id="capabilities"
      className="section-anchor section-shell pt-22"
      aria-labelledby="capabilities-heading"
    >
      <div data-reveal>
        <p className="eyebrow">{dictionary.sections.capabilities}</p>
        <div className="mt-4">
          <h2
            id="capabilities-heading"
            className="max-w-3xl text-balance text-[clamp(1.9rem,3vw,3.3rem)] leading-[1.08]"
          >
            {lang === "tr"
              ? "Bağlantılı yetkinlikler, yöntemleri ve araçları birbirine bağlayan bir teknik harita oluşturuyor."
              : "Connected capabilities form a technical map linking methods, systems and tools."}
          </h2>
        </div>
      </div>

      <div
        className={`mt-8 grid gap-7 ${
          desktopControls
            ? "xl:grid-cols-[0.56fr_1.44fr] xl:items-start"
            : "grid-cols-1"
        }`}
      >
        <div
          className={
            desktopControls
              ? "grid gap-4"
              : tabletControls
                ? "grid gap-4 sm:grid-cols-2"
                : "-mx-1 flex gap-3 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          }
        >
          {clusters.map((cluster) => {
            const Icon = iconMap[cluster.icon] ?? CircleDashed;
            const selected = active === cluster.id;
            return (
              <button
                key={cluster.id}
                type="button"
                onMouseEnter={() => setActive(cluster.id)}
                onFocus={() => setActive(cluster.id)}
                onClick={() => setActive(cluster.id)}
                className={`min-w-0 rounded-[1.6rem] border p-5 text-left transition ${
                  selected
                    ? "border-primary-accent/45 bg-primary-accent/10"
                    : "border-border bg-white/[0.02]"
                } ${layoutKey === "mobile" ? "min-w-[220px] shrink-0" : ""}`}
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-background-soft">
                    <Icon size={20} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-lg font-semibold">
                      {cluster.label[lang]}
                    </p>
                    <p className="mono mt-2 text-[0.68rem] uppercase tracking-[0.2em] text-secondary-text">
                      {cluster.related.length} connected nodes
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div
          className={`soft-panel relative min-w-0 overflow-hidden rounded-[2rem] ${config.panelPadding}`}
          data-cap-panel
        >
          <svg
            viewBox={`0 0 ${config.canvasWidth} ${config.canvasHeight}`}
            className="absolute inset-0 h-full w-full opacity-40"
          >
            <circle
              cx={config.center.x}
              cy={config.center.y}
              r={
                layoutKey === "largeDesktop"
                  ? 304
                  : layoutKey === "desktop"
                    ? 286
                    : layoutKey === "tablet"
                      ? 262
                      : 198
              }
              fill="none"
              stroke="rgba(244,241,248,0.07)"
            />
            <circle
              cx={config.center.x}
              cy={config.center.y}
              r={
                layoutKey === "largeDesktop"
                  ? 214
                  : layoutKey === "desktop"
                    ? 202
                    : layoutKey === "tablet"
                      ? 188
                      : 142
              }
              fill="none"
              stroke="rgba(244,241,248,0.05)"
            />
            <circle
              cx={config.center.x}
              cy={config.center.y}
              r={config.protectedRadius}
              fill="none"
              stroke="rgba(155,122,232,0.12)"
              strokeDasharray="6 8"
            />
            <path
              d={
                layoutKey === "mobile"
                  ? "M34 418C84 286 204 208 348 212C446 216 498 258 512 320"
                  : `M${Math.round(config.canvasWidth * 0.08)} ${Math.round(
                      config.canvasHeight * 0.58,
                    )}C${Math.round(config.canvasWidth * 0.18)} ${Math.round(
                      config.canvasHeight * 0.32,
                    )} ${Math.round(config.canvasWidth * 0.39)} ${Math.round(
                      config.canvasHeight * 0.22,
                    )} ${Math.round(config.canvasWidth * 0.61)} ${Math.round(
                      config.canvasHeight * 0.28,
                    )}C${Math.round(config.canvasWidth * 0.78)} ${Math.round(
                      config.canvasHeight * 0.32,
                    )} ${Math.round(config.canvasWidth * 0.9)} ${Math.round(
                      config.canvasHeight * 0.46,
                    )} ${Math.round(config.canvasWidth * 0.95)} ${Math.round(
                      config.canvasHeight * 0.58,
                    )}`
              }
              fill="none"
              stroke="rgba(155,122,232,0.22)"
              strokeWidth="1.5"
            />
            <path
              d={
                layoutKey === "mobile"
                  ? "M36 146C118 56 246 34 388 76C456 98 500 146 516 200"
                  : `M${Math.round(config.canvasWidth * 0.12)} ${Math.round(
                      config.canvasHeight * 0.18,
                    )}C${Math.round(config.canvasWidth * 0.26)} ${Math.round(
                      config.canvasHeight * 0.06,
                    )} ${Math.round(config.canvasWidth * 0.46)} ${Math.round(
                      config.canvasHeight * 0.04,
                    )} ${Math.round(config.canvasWidth * 0.68)} ${Math.round(
                      config.canvasHeight * 0.14,
                    )}C${Math.round(config.canvasWidth * 0.82)} ${Math.round(
                      config.canvasHeight * 0.2,
                    )} ${Math.round(config.canvasWidth * 0.92)} ${Math.round(
                      config.canvasHeight * 0.3,
                    )} ${Math.round(config.canvasWidth * 0.96)} ${Math.round(
                      config.canvasHeight * 0.4,
                    )}`
              }
              fill="none"
              stroke="rgba(168,221,209,0.14)"
              strokeWidth="1.5"
              strokeDasharray="5 8"
            />
            <path
              d={
                layoutKey === "mobile"
                  ? "M28 520C114 604 250 624 404 582C470 564 510 520 520 474"
                  : `M${Math.round(config.canvasWidth * 0.12)} ${Math.round(
                      config.canvasHeight * 0.8,
                    )}C${Math.round(config.canvasWidth * 0.26)} ${Math.round(
                      config.canvasHeight * 0.92,
                    )} ${Math.round(config.canvasWidth * 0.48)} ${Math.round(
                      config.canvasHeight * 0.95,
                    )} ${Math.round(config.canvasWidth * 0.7)} ${Math.round(
                      config.canvasHeight * 0.86,
                    )}C${Math.round(config.canvasWidth * 0.84)} ${Math.round(
                      config.canvasHeight * 0.82,
                    )} ${Math.round(config.canvasWidth * 0.92)} ${Math.round(
                      config.canvasHeight * 0.72,
                    )} ${Math.round(config.canvasWidth * 0.96)} ${Math.round(
                      config.canvasHeight * 0.6,
                    )}`
              }
              fill="none"
              stroke="rgba(244,241,248,0.08)"
              strokeWidth="1.4"
              strokeDasharray="4 7"
            />
          </svg>

          <div
            className="relative w-full"
            style={{ minHeight: `${config.minHeight}px` }}
          >
            {visibleNodes.map((node) => {
              const highlighted =
                node.category === active ||
                activeCluster.related.includes(node.id);
              const point = positionedNodes.get(node.id) ?? {
                x: config.center.x,
                y: config.center.y,
                width: config.chipMinWidth,
                height: 38,
              };

              return (
                <motion.div
                  key={node.id}
                  data-cap-node={node.id}
                  style={{
                    left: `${(point.x / config.canvasWidth) * 100}%`,
                    top: `${(point.y / config.canvasHeight) * 100}%`,
                    width: `${point.width}px`,
                  }}
                  animate={{
                    scale: highlighted ? 1.03 : 1,
                    opacity: highlighted
                      ? 1
                      : layoutKey === "mobile"
                        ? 0.92
                        : 0.76,
                  }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                  className={`absolute min-w-0 max-w-full -translate-x-1/2 -translate-y-1/2 rounded-[1.3rem] border text-center ${
                    highlighted
                      ? "border-secondary-accent/52 bg-secondary-accent/12 text-primary-text"
                      : "border-border bg-background-soft/95 text-secondary-text"
                  } ${config.chipPaddingClass}`}
                >
                  <span
                    className={`mono block whitespace-normal break-words text-center uppercase tracking-[0.08em] ${config.chipFontClass}`}
                  >
                    {node.label[lang]}
                  </span>
                </motion.div>
              );
            })}

            <div
              className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary-accent/25 bg-[radial-gradient(circle,rgba(155,122,232,0.24),rgba(16,16,20,0.95))]"
              style={{
                width: layoutKey === "mobile" ? "7.5rem" : "9rem",
                height: layoutKey === "mobile" ? "7.5rem" : "9rem",
              }}
            >
              <div className="px-3 text-center">
                <p className="text-sm font-semibold">
                  {activeCluster.label[lang]}
                </p>
                <p className="mono mt-2 text-[0.65rem] uppercase tracking-[0.22em] text-secondary-text">
                  {dictionary.capabilities.activeFocus}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="sr-only" aria-live="polite">
        <h3>{dictionary.capabilities.accessibleHeading}</h3>
        <ul>
          {clusters.map((cluster) => (
            <li key={cluster.id}>
              {cluster.label[lang]}:{" "}
              {cluster.related
                .map(
                  (related) =>
                    nodes.find((node) => node.id === related)?.label[lang] ??
                    related,
                )
                .join(", ")}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
