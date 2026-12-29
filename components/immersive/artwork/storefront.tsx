"use client";

import * as React from "react";
import { C } from "../brand/tokens";

// ─── Storefront (merchant's world) ─────────────────────────────────────────
export function Storefront({
  size = 200,
  className = "",
  sign = "mercant",
}: {
  size?: number;
  className?: string;
  sign?: string;
}) {
  const W = 200;
  const H = 150;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={size} height={size * (H / W)} className={className} aria-hidden="true" style={{ overflow: "visible" }}>
      {/* awning */}
      <path d="M8 62 L192 62 L184 34 L16 34 Z" fill={C.coral} stroke={C.ink} strokeWidth="1.8" strokeLinejoin="round" />
      <path
        d="M8 62 Q24 52 40 62 Q56 52 72 62 Q88 52 104 62 Q120 52 136 62 Q152 52 168 62 Q184 52 192 62"
        fill="none"
        stroke={C.paperLight}
        strokeWidth="1.6"
        opacity="0.75"
      />
      {/* wall */}
      <rect x="12" y="62" width={176} height={78} fill={C.paperDeep} stroke={C.ink} strokeWidth="1.8" />
      {/* window left */}
      <rect x={30} y={74} width={52} height={44} fill={C.cobaltSoft} stroke={C.ink} strokeWidth="1.4" />
      <line x1={56} y1={74} x2={56} y2={118} stroke={C.ink} strokeOpacity="0.4" strokeWidth="1" />
      <line x1={30} y1={96} x2={82} y2={96} stroke={C.ink} strokeOpacity="0.4" strokeWidth="1" />
      {/* door */}
      <rect x={104} y={80} width={34} height={60} fill={C.butterSoft} stroke={C.ink} strokeWidth="1.4" />
      <circle cx={130} cy={112} r={2} fill={C.ink} />
      {/* window right / display */}
      <rect x={148} y={78} width={30} height={30} fill={C.mintSoft} stroke={C.ink} strokeWidth="1.2" />
      <line x1={163} y1={78} x2={163} y2={108} stroke={C.ink} strokeOpacity="0.4" strokeWidth="1" />
      {/* sign */}
      <rect x={62} y={40} width={76} height={16} rx={3} fill={C.paperLight} stroke={C.ink} strokeWidth="1.2" />
      <text x={100} y={52} textAnchor="middle" fontFamily="var(--font-instrument-serif)" fontSize="11" fontStyle="italic" fill={C.ink}>
        {sign}
      </text>
      {/* flower pot */}
      <g transform="translate(16, 128)">
        <rect x={0} y={0} width={16} height={14} rx={2} fill={C.coral} stroke={C.ink} strokeWidth="1" />
        <path d="M8 -6 Q4 -2 8 0 Q12 -2 8 -6 Z" fill={C.green} />
        <path d="M4 0 Q0 -4 4 -8 Q8 -4 4 0 Z" fill={C.mintDeep} />
      </g>
      {/* hanging sign */}
      <g transform="translate(170, 20)">
        <line x1={0} y1={0} x2={0} y2={14} stroke={C.ink} strokeWidth="1" />
        <rect x={-14} y={14} width={28} height={14} rx={2} fill={C.lavender} stroke={C.ink} strokeWidth="1" />
        <text x={0} y={24} textAnchor="middle" fontFamily="var(--font-geist-mono)" fontSize="7" fill={C.ink}>
          open
        </text>
      </g>
    </svg>
  );
}

// ─── Chat bubble (request / approval) ──────────────────────────────────────
export function ChatBubble({
  text,
  who = "mira",
  size = "auto",
  className = "",
}: {
  text: string;
  who?: "mira" | "dev" | "system";
  size?: string;
  className?: string;
}) {
  const bg =
    who === "mira"
      ? C.lavenderSoft
      : who === "dev"
      ? C.butterSoft
      : C.paperLight;
  const border = who === "system" ? C.ink : C.ruleStrong;
  return (
    <div
      className={className}
      style={{
        display: "inline-block",
        maxWidth: size === "auto" ? "16rem" : size,
        padding: "0.75rem 1rem",
        borderRadius: "1.1rem",
        background: bg,
        border: `1.5px solid ${border}`,
        boxShadow: "0 8px 18px rgba(21,21,29,0.1)",
        fontSize: "0.85rem",
        fontWeight: 600,
        color: "var(--ink)",
        lineHeight: 1.4,
      }}
    >
      {text}
    </div>
  );
}

// ─── Receipt (story version, paper with perforated edge) ────────────────────
export function Receipt({
  lines = [],
  stamp,
  width = 200,
  className = "",
}: {
  lines?: { label: string; value?: string }[];
  stamp?: string;
  width?: number;
  className?: string;
}) {
  const h = 50 + lines.length * 22 + (stamp ? 56 : 16);
  const perfCount = Math.floor((width - 20) / 9);
  return (
    <svg viewBox={`0 0 ${width} ${h}`} width={width} height={h} className={className} aria-hidden="true" style={{ overflow: "visible" }}>
      <rect x="0" y={12} width={width} height={h - 12} rx="4" fill={C.paperLight} stroke={C.ink} strokeOpacity="0.15" strokeWidth="1" />
      <path
        d={`M 0 12 ${Array.from({ length: perfCount })
          .map((_, i) => {
            const x = 10 + i * 9;
            return `M ${x} 12 a 3.5 3.5 0 0 1 7 0`;
          })
          .join(" ")}`}
        fill="none"
        stroke={C.ink}
        strokeOpacity="0.3"
        strokeWidth="1"
      />
      <text x={12} y={26} fontFamily="var(--font-geist-mono)" fontSize="8" fill={C.ink} fillOpacity="0.55" letterSpacing="0.12em">
        MERCANT · RECEIPT
      </text>
      <line x1={12} y1={30} x2={width - 12} y2={30} stroke={C.ink} strokeOpacity="0.18" strokeWidth="1" strokeDasharray="2 3" />
      {lines.map((l, i) => {
        const y = 46 + i * 22;
        return (
          <g key={i}>
            <text x={12} y={y} fontFamily="var(--font-geist-mono)" fontSize="9" fill={C.ink} fillOpacity="0.7">
              {l.label}
            </text>
            {l.value && (
              <text x={width - 12} y={y} textAnchor="end" fontFamily="var(--font-geist-mono)" fontSize="9" fontWeight="600" fill={C.ink}>
                {l.value}
              </text>
            )}
          </g>
        );
      })}
      {stamp && (
        <g transform={`translate(${width / 2}, ${50 + lines.length * 22 + 18})`}>
          <circle r={22} fill="none" stroke={C.green} strokeWidth="2" strokeDasharray="3 2" opacity="0.9" />
          <text textAnchor="middle" y={4} fontFamily="var(--font-geist-mono)" fontSize="8" fontWeight="700" fill={C.green} letterSpacing="0.12em">
            {stamp}
          </text>
        </g>
      )}
    </svg>
  );
}
