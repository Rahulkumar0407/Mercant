"use client";

import * as React from "react";
import { C } from "../brand/tokens";

// ─── Desk surface ──────────────────────────────────────────────────────────
export function DeskSurface({
  width = 320,
  className = "",
}: {
  width?: number;
  className?: string;
}) {
  const h = Math.round(width * 0.32);
  return (
    <svg viewBox={`0 0 ${width} ${h}`} width={width} height={h} className={className} aria-hidden="true">
      <defs>
        <linearGradient id="desk-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.paperDeep} />
          <stop offset="1" stopColor={C.paper} />
        </linearGradient>
      </defs>
      <rect x="0" y={h * 0.55} width={width} height={h * 0.45} fill="url(#desk-grad)" stroke={C.ink} strokeWidth="1.6" />
      <rect x="0" y={h * 0.5} width={width} height={h * 0.12} fill={C.butterSoft} stroke={C.ink} strokeWidth="1.4" />
      {/* wood grain lines */}
      {Array.from({ length: 6 }).map((_, i) => (
        <path
          key={i}
          d={`M ${i * (width / 5)} ${h * 0.7} Q ${i * (width / 5) + width / 10} ${h * 0.78} ${i * (width / 5) + width / 5} ${h * 0.7}`}
          fill="none"
          stroke={C.ink}
          strokeOpacity="0.12"
          strokeWidth="1"
        />
      ))}
      {/* legs */}
      <rect x={width * 0.12} y={h * 0.95} width={6} height={h * 0.05} fill={C.ink} />
      <rect x={width * 0.88 - 6} y={h * 0.95} width={6} height={h * 0.05} fill={C.ink} />
    </svg>
  );
}

// ─── Warm reading lamp (the story's hero product) ───────────────────────────
export function Lamp({
  size = 120,
  on = true,
  className = "",
}: {
  size?: number;
  on?: boolean;
  className?: string;
}) {
  const W = 120;
  const H = 160;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={size} height={size * (H / W)} className={className} aria-hidden="true" style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id="lamp-glow" cx="50%" cy="40%" r="55%">
          <stop offset="0" stopColor={C.butter} stopOpacity={on ? 0.9 : 0.2} />
          <stop offset="1" stopColor={C.butter} stopOpacity="0" />
        </radialGradient>
      </defs>
      {on && (
        <ellipse cx={60} cy={52} rx={52} ry={40} fill="url(#lamp-glow)" className="mrc-float-slow" />
      )}
      {/* shade */}
      <path d="M28 44 L34 20 Q60 10 86 20 L92 44 Z" fill={C.coral} stroke={C.ink} strokeWidth="1.6" strokeLinejoin="round" />
      {/* shade rim */}
      <ellipse cx={60} cy={44} rx={32} ry={6} fill={C.coralDeep} stroke={C.ink} strokeWidth="1.2" />
      {/* stem */}
      <rect x={56} y={44} width={8} height={78} rx={3} fill={C.inkSoft} stroke={C.ink} strokeWidth="1.2" />
      {/* base */}
      <ellipse cx={60} cy={128} rx={30} ry={10} fill={C.paperDeep} stroke={C.ink} strokeWidth="1.4" />
      <ellipse cx={60} cy={124} rx={22} ry={7} fill={C.inkSoft} opacity="0.4" />
      {/* bulb */}
      <circle cx={60} cy={32} r={6} fill={on ? C.butter : C.paperLight} stroke={C.ink} strokeWidth="1" />
      {/* on/off switch */}
      <rect x={68} y={86} width={8} height={4} rx={1} fill={C.paperLight} stroke={C.ink} strokeWidth="0.8" />
    </svg>
  );
}

// ─── Oak laptop stand ───────────────────────────────────────────────────────
export function Stand({
  size = 120,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  const W = 140;
  const H = 110;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={size} height={size * (H / W)} className={className} aria-hidden="true">
      <defs>
        <linearGradient id="stand-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.paperDeep} />
          <stop offset="1" stopColor={C.butterSoft} />
        </linearGradient>
      </defs>
      {/* platform */}
      <path d="M14 28 L126 28 L118 46 L22 46 Z" fill="url(#stand-grad)" stroke={C.ink} strokeWidth="1.6" strokeLinejoin="round" />
      {/* laptop on top */}
      <rect x={30} y={12} width={80} height={16} rx={2} fill={C.ink} stroke={C.ink} strokeWidth="1" />
      <rect x={32} y={14} width={76} height={12} rx={1} fill={C.cobaltSoft} />
      {/* legs */}
      <path d="M26 46 L18 92 Q18 98 24 98 L34 98 Q40 98 40 92 L38 46 Z" fill={C.paperDeep} stroke={C.ink} strokeWidth="1.4" />
      <path d="M114 46 L106 92 Q106 98 112 98 L122 98 Q128 98 128 92 L120 46 Z" fill={C.paperDeep} stroke={C.ink} strokeWidth="1.4" />
      {/* base bar */}
      <rect x={14} y={98} width={112} height={8} rx={3} fill={C.inkSoft} stroke={C.ink} strokeWidth="1.2" />
    </svg>
  );
}

// ─── Coffee cup (story prop) ────────────────────────────────────────────────
export function CoffeeCup({
  size = 96,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  const W = 96;
  const H = 96;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={size} height={size} className={className} aria-hidden="true">
      {/* steam */}
      <path d="M34 18 Q30 10 36 4" fill="none" stroke={C.inkMuted} strokeWidth="1.6" strokeLinecap="round" opacity="0.55" className="mrc-steam" />
      <path d="M48 16 Q44 6 50 0" fill="none" stroke={C.inkMuted} strokeWidth="1.6" strokeLinecap="round" opacity="0.55" className="mrc-steam" />
      <path d="M62 18 Q58 10 64 4" fill="none" stroke={C.inkMuted} strokeWidth="1.6" strokeLinecap="round" opacity="0.55" className="mrc-steam" />
      {/* cup */}
      <path d="M22 30 L26 78 Q26 84 32 84 L64 84 Q70 84 70 78 L74 30 Z" fill={C.paperLight} stroke={C.ink} strokeWidth="1.8" strokeLinejoin="round" />
      <ellipse cx={48} cy={34} rx={24} ry={5} fill={C.coral} opacity="0.85" />
      <ellipse cx={48} cy={34} rx={24} ry={5} fill="none" stroke={C.ink} strokeWidth="1.2" opacity="0.3" />
      <path d="M74 40 Q86 44 86 56 Q86 68 74 72" fill="none" stroke={C.ink} strokeWidth="1.8" strokeLinecap="round" />
      <ellipse cx={48} cy={88} rx={34} ry={5} fill={C.paperDeep} stroke={C.ink} strokeWidth="1.4" />
    </svg>
  );
}

// ─── Product tag card (lamp/stand in hero) ──────────────────────────────────
export function ProductTag({
  kind = "lamp",
  className = "",
}: {
  kind?: "lamp" | "stand";
  className?: string;
}) {
  return (
    <div className={className} style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
      {kind === "lamp" ? <Lamp size={34} /> : <Stand size={34} />}
      <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--ink)" }}>
        {kind === "lamp" ? "Warm lamp" : "Oak stand"}
      </span>
    </div>
  );
}
