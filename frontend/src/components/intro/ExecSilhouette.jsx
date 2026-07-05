import React from "react";

/**
 * ExecSilhouette — a stylized executive figure (head + shoulders + torso)
 * rendered as a single SVG so it scales cleanly and can be tinted per-exec.
 *
 * Variants change body language slightly so the council feels like 5 individuals,
 * not five clones.
 */
const VARIANTS = {
  ceo: { head: 42, shoulderTilt: 0, stance: "wide" },
  cto: { head: 40, shoulderTilt: -2, stance: "narrow" },
  cfo: { head: 41, shoulderTilt: 1, stance: "wide" },
  cmo: { head: 40, shoulderTilt: 3, stance: "narrow" },
  coo: { head: 43, shoulderTilt: -1, stance: "wide" },
};

export default function ExecSilhouette({ variant = "ceo", accent = "#ffd18a" }) {
  const v = VARIANTS[variant] || VARIANTS.ceo;
  const shoulderW = v.stance === "wide" ? 150 : 130;
  const cx = 140;

  return (
    <svg
      viewBox="0 0 280 420"
      preserveAspectRatio="xMidYMax meet"
      className="exec-svg"
      style={{ "--exec-accent": accent }}
    >
      <defs>
        <linearGradient id={`body-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a0d14" />
          <stop offset="60%" stopColor="#050710" />
          <stop offset="100%" stopColor="#02030a" />
        </linearGradient>
        <linearGradient id={`rim-${variant}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="50%" stopColor={accent} stopOpacity="0.45" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
        <radialGradient id={`glow-${variant}`} cx="0.5" cy="0.35" r="0.5">
          <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>

      {/* Ambient glow behind the figure */}
      <ellipse
        cx={cx}
        cy="140"
        rx="120"
        ry="180"
        fill={`url(#glow-${variant})`}
      />

      {/* Torso */}
      <path
        d={`
          M ${cx - shoulderW / 2} 200
          Q ${cx - shoulderW / 2 - 10} 130
             ${cx - 30} 110
          L ${cx - 22} 90
          Q ${cx} 70 ${cx + 22} 90
          L ${cx + 30} 110
          Q ${cx + shoulderW / 2 + 10} 130
             ${cx + shoulderW / 2} 200
          L ${cx + shoulderW / 2 + 10} 420
          L ${cx - shoulderW / 2 - 10} 420
          Z
        `}
        fill={`url(#body-${variant})`}
        transform={`rotate(${v.shoulderTilt} ${cx} 200)`}
      />

      {/* Head */}
      <ellipse
        cx={cx}
        cy={90 - v.head * 0.4}
        rx={v.head * 0.62}
        ry={v.head * 0.82}
        fill={`url(#body-${variant})`}
      />

      {/* Neck shadow */}
      <rect
        x={cx - 14}
        y={90 - v.head * 0.05}
        width="28"
        height="22"
        fill="#000"
        opacity="0.55"
      />

      {/* Rim light along shoulder — subtle accent glow */}
      <path
        d={`M ${cx - shoulderW / 2 + 4} 200
             Q ${cx - shoulderW / 2 - 4} 132
                ${cx - 32} 112`}
        stroke={`url(#rim-${variant})`}
        strokeWidth="2"
        fill="none"
        opacity="0.9"
      />
      <path
        d={`M ${cx + shoulderW / 2 - 4} 200
             Q ${cx + shoulderW / 2 + 4} 132
                ${cx + 32} 112`}
        stroke={`url(#rim-${variant})`}
        strokeWidth="2"
        fill="none"
        opacity="0.9"
      />

      {/* Head rim light */}
      <ellipse
        cx={cx + v.head * 0.35}
        cy={90 - v.head * 0.6}
        rx={v.head * 0.15}
        ry={v.head * 0.55}
        fill={accent}
        opacity="0.18"
      />
    </svg>
  );
}
