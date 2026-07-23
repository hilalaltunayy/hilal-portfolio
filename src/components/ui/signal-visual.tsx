"use client";

import { useEffect, useRef } from "react";

type SignalVisualProps = {
  kind: string;
  compact?: boolean;
  label?: string;
  className?: string;
};

export function SignalVisual({
  kind,
  compact = false,
  label,
  className,
}: SignalVisualProps) {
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

    const handleMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
      root.style.setProperty("--vx", `${x}px`);
      root.style.setProperty("--vy", `${y}px`);
    };

    const reset = () => {
      root.style.setProperty("--vx", "0px");
      root.style.setProperty("--vy", "0px");
    };

    root.addEventListener("pointermove", handleMove, { passive: true });
    root.addEventListener("pointerleave", reset);

    return () => {
      root.removeEventListener("pointermove", handleMove);
      root.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`signal-visual ${compact ? "signal-visual-compact" : ""} ${className ?? ""}`}
    >
      <svg viewBox="0 0 280 220" className="h-full w-full">
        {kind === "portrait" ? <PortraitVisual /> : null}
        {kind === "world-model" ? <WorldModelVisual compact={compact} /> : null}
        {kind === "asi-simdis" ? <AsiSimdisVisual compact={compact} /> : null}
        {kind === "irec-telemetry" ? <IrecVisual compact={compact} /> : null}
        {kind === "pi-alarm" ? <PiAlarmVisual compact={compact} /> : null}
        {kind === "ev-charging" ? <EvChargingVisual compact={compact} /> : null}
        {kind === "ecommerce" ? <EcommerceVisual compact={compact} /> : null}
        {kind === "digital-twin" ? (
          <DigitalTwinVisual compact={compact} />
        ) : null}
      </svg>
      {label ? (
        <span className="mono signal-visual-label text-[0.62rem] uppercase tracking-[0.24em] text-secondary-text">
          {label}
        </span>
      ) : null}
    </div>
  );
}

function PortraitVisual() {
  return (
    <>
      <rect
        x="28"
        y="28"
        width="224"
        height="164"
        rx="18"
        fill="rgba(12,12,16,0.84)"
        stroke="rgba(244,241,248,0.1)"
      />
      <g stroke="rgba(244,241,248,0.08)" strokeWidth="1">
        <path d="M54 54H226" />
        <path d="M54 80H226" />
        <path d="M54 106H226" />
        <path d="M54 132H226" />
        <path d="M54 158H226" />
        <path d="M72 46V174" />
        <path d="M108 46V174" />
        <path d="M144 46V174" />
        <path d="M180 46V174" />
        <path d="M216 46V174" />
      </g>
      <g transform="translate(var(--vx, 0px), var(--vy, 0px))">
        <circle
          cx="142"
          cy="111"
          r="62"
          fill="none"
          stroke="rgba(155,122,232,0.42)"
        />
        <circle
          cx="142"
          cy="111"
          r="44"
          fill="none"
          stroke="rgba(168,221,209,0.34)"
        />
        <rect
          x="116"
          y="86"
          width="54"
          height="50"
          rx="8"
          fill="rgba(244,241,248,0.05)"
          stroke="rgba(168,221,209,0.5)"
        />
      </g>
      <path
        d="M88 150C110 126 134 122 164 134"
        fill="none"
        stroke="rgba(155,122,232,0.55)"
        strokeDasharray="4 6"
      />
    </>
  );
}

function WorldModelVisual({ compact }: { compact: boolean }) {
  return (
    <>
      <g transform="translate(32 32)">
        <rect
          width="110"
          height="110"
          rx="16"
          fill="rgba(11,11,15,0.96)"
          stroke="rgba(244,241,248,0.12)"
        />
        {Array.from({ length: 5 }).map((_, i) => (
          <g key={`h-${i}`} stroke="rgba(244,241,248,0.08)">
            <path d={`M0 ${22 * i}H110`} />
            <path d={`M${22 * i} 0V110`} />
          </g>
        ))}
        <g transform="translate(var(--vx, 0px), var(--vy, 0px))">
          <rect
            x="44"
            y="44"
            width="22"
            height="22"
            rx="6"
            fill="rgba(168,221,209,0.3)"
            stroke="rgba(168,221,209,0.8)"
          />
          <path
            d="M55 55L72 40L90 56L90 76"
            fill="none"
            stroke="rgba(155,122,232,0.8)"
            strokeWidth="2"
            strokeDasharray="5 5"
          />
          <rect
            x="22"
            y="22"
            width="22"
            height="22"
            rx="4"
            fill="rgba(255,255,255,0.04)"
          />
          <rect
            x="66"
            y="22"
            width="22"
            height="22"
            rx="4"
            fill="rgba(255,255,255,0.04)"
          />
          <rect
            x="22"
            y="66"
            width="22"
            height="22"
            rx="4"
            fill="rgba(255,255,255,0.04)"
          />
        </g>
      </g>
      {!compact ? (
        <g transform="translate(168 52)">
          <path
            d="M0 68C36 18 68 16 110 50"
            fill="none"
            stroke="rgba(155,122,232,0.46)"
            strokeWidth="2"
          />
          <path
            d="M0 92C44 72 76 68 112 82"
            fill="none"
            stroke="rgba(168,221,209,0.56)"
            strokeWidth="2"
          />
          <circle cx="0" cy="68" r="4" fill="rgba(168,221,209,0.9)" />
          <circle cx="112" cy="82" r="4" fill="rgba(155,122,232,0.85)" />
        </g>
      ) : null}
    </>
  );
}

function AsiSimdisVisual({ compact }: { compact: boolean }) {
  return (
    <>
      <g transform="translate(28 48)">
        <rect
          width="78"
          height="112"
          rx="18"
          fill="rgba(11,11,15,0.96)"
          stroke="rgba(244,241,248,0.12)"
        />
        <path
          d="M18 24H60M18 46H52M18 68H58M18 90H44"
          stroke="rgba(244,241,248,0.16)"
        />
      </g>
      <g transform="translate(var(--vx, 0px), var(--vy, 0px))">
        <path
          d="M116 104H170"
          stroke="rgba(155,122,232,0.72)"
          strokeWidth="3"
          strokeDasharray="7 7"
        />
        <path
          d="M116 124H160"
          stroke="rgba(168,221,209,0.65)"
          strokeWidth="3"
          strokeDasharray="7 7"
        />
        <path
          d="M160 82L198 112L160 142"
          fill="none"
          stroke="rgba(244,241,248,0.18)"
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g
          transform={`translate(${compact ? 118 : 122} ${compact ? 44 : 40})`}
          opacity="0.92"
        >
          <path
            d="M4 32L38 18L82 18L100 32L82 46L38 46Z"
            fill="rgba(155,122,232,0.07)"
            stroke="rgba(155,122,232,0.62)"
            strokeWidth="1.5"
          />
          <path
            d="M100 32L118 26L118 38Z"
            fill="rgba(168,221,209,0.14)"
            stroke="rgba(168,221,209,0.72)"
            strokeWidth="1.5"
          />
          <path
            d="M18 32H92M38 18V46M82 18V46"
            stroke="rgba(244,241,248,0.22)"
            strokeDasharray="4 5"
          />
          <path
            d="M4 32L-12 20M4 32L-12 44M14 24L-4 10M14 40L-4 54"
            stroke="rgba(168,221,209,0.48)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M26 24L26 40M60 24L60 40"
            stroke="rgba(168,221,209,0.34)"
            strokeDasharray="3 4"
          />
        </g>
      </g>
      <g transform={`translate(${compact ? 188 : 198} 66)`}>
        <rect
          width="54"
          height="48"
          rx="12"
          fill="rgba(12,12,16,0.94)"
          stroke="rgba(168,221,209,0.46)"
        />
        <path d="M12 18H42M12 28H38" stroke="rgba(244,241,248,0.2)" />
        <path
          d="M12 38L20 30L28 34L40 18"
          fill="none"
          stroke="rgba(168,221,209,0.76)"
          strokeWidth="2"
        />
      </g>
      {!compact ? (
        <>
          <path
            d="M156 150L182 164L216 146"
            fill="none"
            stroke="rgba(244,241,248,0.26)"
            strokeDasharray="4 5"
          />
          <path
            d="M122 58C156 44 188 44 220 58"
            fill="none"
            stroke="rgba(168,221,209,0.16)"
            strokeDasharray="3 6"
          />
        </>
      ) : null}
    </>
  );
}

function IrecVisual({ compact }: { compact: boolean }) {
  return (
    <>
      <g transform="translate(36 36)">
        <circle
          cx="34"
          cy="128"
          r="12"
          fill="rgba(168,221,209,0.18)"
          stroke="rgba(168,221,209,0.7)"
        />
        <path
          d="M34 122V94L56 58"
          fill="none"
          stroke="rgba(155,122,232,0.72)"
          strokeWidth="3"
        />
        <g
          transform={`translate(${compact ? 56 : 60} ${compact ? 62 : 56}) rotate(-28)`}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M0 38L14 0L28 38"
            fill="rgba(244,241,248,0.08)"
            stroke="rgba(244,241,248,0.88)"
            strokeWidth="1.8"
          />
          <path
            d="M7 16H21"
            stroke="rgba(168,221,209,0.72)"
            strokeWidth="1.6"
          />
          <path
            d="M10 38V54M18 38V54"
            stroke="rgba(244,241,248,0.74)"
            strokeWidth="1.6"
          />
          <path
            d="M0 38L-10 50L10 46"
            fill="rgba(155,122,232,0.1)"
            stroke="rgba(155,122,232,0.72)"
            strokeWidth="1.7"
          />
          <path
            d="M28 38L38 50L18 46"
            fill="rgba(155,122,232,0.1)"
            stroke="rgba(155,122,232,0.72)"
            strokeWidth="1.7"
          />
          <path
            d="M10 54L4 64L12 60"
            fill="rgba(168,221,209,0.08)"
            stroke="rgba(168,221,209,0.7)"
            strokeWidth="1.5"
          />
          <path
            d="M18 54L24 64L16 60"
            fill="rgba(168,221,209,0.08)"
            stroke="rgba(168,221,209,0.7)"
            strokeWidth="1.5"
          />
        </g>
        <path
          d="M68 48L84 66C108 90 122 112 130 142"
          fill="none"
          stroke="rgba(155,122,232,0.56)"
          strokeWidth="1.6"
          strokeDasharray="5 5"
        />
      </g>
      <g transform="translate(var(--vx, 0px), var(--vy, 0px))">
        <path
          d="M112 136C152 120 182 110 224 114"
          fill="none"
          stroke="rgba(168,221,209,0.62)"
          strokeWidth="2"
        />
        <circle
          cx="228"
          cy="114"
          r="10"
          fill="rgba(11,11,15,0.96)"
          stroke="rgba(168,221,209,0.9)"
          strokeWidth="1.5"
        />
        <path
          d="M220 134V154M204 154H236M210 142L204 154M230 142L236 154"
          fill="none"
          stroke="rgba(168,221,209,0.78)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M136 98C160 78 190 70 220 74"
          fill="none"
          stroke="rgba(244,241,248,0.22)"
          strokeWidth="1.4"
          strokeDasharray="4 6"
        />
        <path
          d="M146 126C168 132 190 136 216 128"
          fill="none"
          stroke="rgba(155,122,232,0.5)"
          strokeWidth="1.6"
          strokeDasharray="3 5"
        />
      </g>
      {!compact ? (
        <g>
          <circle
            cx="210"
            cy="74"
            r="22"
            fill="none"
            stroke="rgba(155,122,232,0.24)"
          />
          <circle
            cx="210"
            cy="74"
            r="34"
            fill="none"
            stroke="rgba(155,122,232,0.18)"
          />
          <path
            d="M192 74H228"
            stroke="rgba(244,241,248,0.24)"
            strokeDasharray="4 6"
          />
          <path
            d="M76 86C120 92 156 98 192 104"
            fill="none"
            stroke="rgba(168,221,209,0.16)"
            strokeDasharray="3 6"
          />
        </g>
      ) : null}
    </>
  );
}

function PiAlarmVisual({ compact }: { compact: boolean }) {
  return (
    <>
      <g transform="translate(26 44)">
        <rect
          width="228"
          height="122"
          rx="18"
          fill="rgba(11,11,15,0.96)"
          stroke="rgba(244,241,248,0.1)"
        />
        <g transform="translate(var(--vx, 0px), var(--vy, 0px))">
          <rect
            x="14"
            y="34"
            width="62"
            height="48"
            rx="10"
            fill="rgba(255,255,255,0.03)"
            stroke="rgba(244,241,248,0.12)"
          />
          <path
            d="M30 82V96M58 82V96M24 96H64"
            stroke="rgba(244,241,248,0.18)"
            strokeLinecap="round"
          />
          <circle cx="26" cy="44" r="3.5" fill="rgba(168,221,209,0.8)" />
          <circle cx="38" cy="44" r="3.5" fill="rgba(155,122,232,0.72)" />
          <path
            d="M76 58H108"
            stroke="rgba(168,221,209,0.56)"
            strokeDasharray="4 5"
            strokeWidth="2"
          />
          <path
            d="M110 70C124 64 134 48 148 54C160 60 162 84 176 82C188 80 194 52 208 56"
            fill="none"
            stroke="rgba(168,221,209,0.8)"
            strokeWidth="2.5"
          />
          <circle
            cx="148"
            cy="54"
            r={compact ? 5 : 6}
            fill="rgba(155,122,232,0.2)"
            stroke="rgba(155,122,232,0.9)"
            strokeWidth="2"
          />
          <circle
            cx="208"
            cy="56"
            r={compact ? 5 : 6}
            fill="rgba(155,122,232,0.2)"
            stroke="rgba(155,122,232,0.9)"
            strokeWidth="2"
          />
        </g>
        <g transform={`translate(${compact ? 150 : 156} 20)`}>
          <circle
            cx="32"
            cy="30"
            r="22"
            fill="rgba(255,255,255,0.03)"
            stroke="rgba(244,241,248,0.12)"
          />
          <path d="M18 30H46M32 16V44" stroke="rgba(244,241,248,0.14)" />
          <circle
            cx="32"
            cy="30"
            r="14"
            fill="none"
            stroke="rgba(168,221,209,0.72)"
            strokeWidth="2"
          />
          <path
            d="M32 30L42 24"
            stroke="rgba(168,221,209,0.72)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
        <g transform={`translate(${compact ? 164 : 172} 78)`}>
          <rect
            x="0"
            y="0"
            width="42"
            height="26"
            rx="10"
            fill="rgba(155,122,232,0.12)"
            stroke="rgba(155,122,232,0.5)"
          />
          <path
            d="M10 14H30"
            stroke="rgba(244,241,248,0.18)"
            strokeDasharray="3 4"
          />
          <circle cx="34" cy="13" r="4" fill="rgba(168,221,209,0.82)" />
        </g>
        <path
          d="M84 104C116 96 150 96 194 98"
          fill="none"
          stroke="rgba(244,241,248,0.16)"
          strokeDasharray="4 6"
        />
      </g>
    </>
  );
}

function EvChargingVisual({ compact }: { compact: boolean }) {
  return (
    <>
      <rect
        x="28"
        y="40"
        width="224"
        height="138"
        rx="20"
        fill="rgba(11,11,15,0.96)"
        stroke="rgba(244,241,248,0.1)"
      />
      <g transform="translate(var(--vx, 0px), var(--vy, 0px))">
        <g transform={`translate(${compact ? 36 : 34} ${compact ? 86 : 84})`}>
          <path
            d="M20 28H64L76 16H118L130 28V48L118 58H64L54 68H30L24 58H14L8 46V34L14 28Z"
            fill="rgba(155,122,232,0.08)"
            stroke="rgba(244,241,248,0.22)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M78 16L92 4H116L118 16"
            fill="none"
            stroke="rgba(168,221,209,0.54)"
            strokeWidth="1.3"
          />
          <path
            d="M42 66H66M90 58H112"
            stroke="rgba(244,241,248,0.22)"
            strokeLinecap="round"
          />
          <circle
            cx="42"
            cy="68"
            r="7"
            fill="rgba(11,11,15,0.96)"
            stroke="rgba(168,221,209,0.68)"
          />
          <circle
            cx="102"
            cy="68"
            r="7"
            fill="rgba(11,11,15,0.96)"
            stroke="rgba(168,221,209,0.68)"
          />
          <rect
            x="18"
            y="6"
            width="44"
            height="14"
            rx="7"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(244,241,248,0.12)"
          />
          <path
            d="M26 13H48"
            stroke="rgba(244,241,248,0.16)"
            strokeDasharray="3 4"
          />
          <path
            d="M50 9V17"
            stroke="rgba(168,221,209,0.82)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>

        <path
          d="M128 132C146 122 156 112 168 100C178 88 188 78 204 70"
          fill="none"
          stroke="rgba(155,122,232,0.84)"
          strokeWidth="2.4"
          strokeDasharray={compact ? "5 5" : "6 5"}
          strokeLinecap="round"
        />
        <path
          d="M128 132C152 138 170 144 188 154"
          fill="none"
          stroke="rgba(244,241,248,0.18)"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
        <path
          d="M154 126C170 116 180 108 194 96"
          fill="none"
          stroke="rgba(168,221,209,0.42)"
          strokeWidth="1.5"
          strokeDasharray="3 5"
        />

        <g transform="translate(186 56)">
          <circle
            cx="18"
            cy="18"
            r="12"
            fill="rgba(11,11,15,0.98)"
            stroke="rgba(168,221,209,0.82)"
            strokeWidth="1.6"
          />
          <path
            d="M18 10V26M10 18H26"
            stroke="rgba(168,221,209,0.72)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle
            cx="18"
            cy="18"
            r="20"
            fill="none"
            stroke="rgba(168,221,209,0.14)"
          />
        </g>

        <g transform="translate(200 88)">
          <circle
            cx="18"
            cy="18"
            r="14"
            fill="rgba(155,122,232,0.12)"
            stroke="rgba(155,122,232,0.84)"
            strokeWidth="1.8"
          />
          <path
            d="M14 8H20L17 15H22L12 28L15 18H10Z"
            fill="rgba(168,221,209,0.9)"
            stroke="rgba(168,221,209,0.12)"
          />
        </g>

        <g transform="translate(212 132)">
          <circle
            cx="14"
            cy="14"
            r="12"
            fill="rgba(11,11,15,0.98)"
            stroke="rgba(244,241,248,0.24)"
            strokeWidth="1.3"
          />
          <circle cx="14" cy="14" r="3.5" fill="rgba(244,241,248,0.3)" />
        </g>

        <g transform="translate(170 144)">
          <rect
            x="0"
            y="0"
            width="24"
            height="20"
            rx="8"
            fill="rgba(11,11,15,0.98)"
            stroke="rgba(168,221,209,0.36)"
          />
          <path
            d="M7 13C9 9 11 9 12 13C13 9 15 9 17 13"
            fill="none"
            stroke="rgba(168,221,209,0.72)"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>

        <g transform="translate(194 148)">
          <rect
            x="0"
            y="0"
            width="28"
            height="20"
            rx="8"
            fill="rgba(11,11,15,0.98)"
            stroke="rgba(155,122,232,0.36)"
          />
          <path
            d="M7 14H21M9 10H19"
            stroke="rgba(244,241,248,0.2)"
            strokeLinecap="round"
          />
          <path
            d="M12 10V6H16V10"
            stroke="rgba(155,122,232,0.72)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </g>
      </g>
      <g>
        <path
          d="M44 60H94"
          stroke="rgba(244,241,248,0.12)"
          strokeDasharray="4 6"
        />
        <path
          d="M192 48H230"
          stroke="rgba(244,241,248,0.1)"
          strokeDasharray="3 6"
        />
      </g>
    </>
  );
}

function EcommerceVisual({ compact }: { compact: boolean }) {
  return (
    <>
      <rect
        x="36"
        y="48"
        width="208"
        height="116"
        rx="18"
        fill="rgba(11,11,15,0.96)"
        stroke="rgba(244,241,248,0.1)"
      />
      <rect
        x="54"
        y="66"
        width="58"
        height="30"
        rx="8"
        fill="rgba(255,255,255,0.04)"
      />
      <rect
        x="124"
        y="66"
        width="94"
        height="12"
        rx="6"
        fill="rgba(255,255,255,0.06)"
      />
      <rect
        x="124"
        y="84"
        width="78"
        height="10"
        rx="5"
        fill="rgba(255,255,255,0.06)"
      />
      <rect
        x="54"
        y="108"
        width="44"
        height="36"
        rx="8"
        fill="rgba(155,122,232,0.12)"
        stroke="rgba(155,122,232,0.44)"
      />
      <path
        d="M116 126H218"
        stroke="rgba(168,221,209,0.56)"
        strokeDasharray={compact ? "4 6" : "6 6"}
      />
    </>
  );
}

function DigitalTwinVisual({ compact }: { compact: boolean }) {
  return (
    <>
      <rect
        x="46"
        y="54"
        width="72"
        height="72"
        rx="14"
        fill="rgba(11,11,15,0.96)"
        stroke="rgba(155,122,232,0.48)"
      />
      <rect
        x="162"
        y="54"
        width="72"
        height="72"
        rx="14"
        fill="rgba(11,11,15,0.96)"
        stroke="rgba(168,221,209,0.48)"
      />
      <rect
        x={compact ? 102 : 92}
        y="134"
        width="88"
        height="40"
        rx="14"
        fill="rgba(11,11,15,0.96)"
        stroke="rgba(244,241,248,0.12)"
      />
      <path
        d="M118 90H162M86 126L116 144M194 126L166 144"
        stroke="rgba(244,241,248,0.2)"
        strokeDasharray="5 5"
      />
    </>
  );
}
