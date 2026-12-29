"use client";

import * as React from "react";
import { C } from "../brand/tokens";

// ─── Small reusable doodle elements ────────────────────────────────────────
export function Sparkle({
  size = 24,
  color = C.butterDeep,
  className = "",
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
      <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" fill={color} stroke={C.ink} strokeWidth="0.8" strokeLinejoin="round" />
    </svg>
  );
}

export function Star({
  size = 24,
  color = C.coral,
  className = "",
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
      <path
        d="M12 2 L14.5 9 L22 9.5 L16 14.5 L18 22 L12 18 L6 22 L8 14.5 L2 9.5 L9.5 9 Z"
        fill={color}
        stroke={C.ink}
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Squiggle({
  width = 80,
  color = C.cobalt,
  className = "",
}: {
  width?: number;
  color?: string;
  className?: string;
}) {
  const h = Math.round(width * 0.25);
  return (
    <svg viewBox={`0 0 ${width} ${h}`} width={width} height={h} className={className} aria-hidden="true">
      <path
        d={`M 0 ${h / 2} Q ${width * 0.125} 0 ${width * 0.25} ${h / 2} T ${width * 0.5} ${h / 2} T ${width * 0.75} ${h / 2} T ${width} ${h / 2}`}
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Arrow({
  size = 40,
  color = C.ink,
  direction = "right",
  className = "",
}: {
  size?: number;
  color?: string;
  direction?: "right" | "left" | "up" | "down";
  className?: string;
}) {
  const rot = { right: 0, down: 90, left: 180, up: 270 }[direction];
  return (
    <svg viewBox="0 0 40 24" width={size} height={size * 0.6} className={className} aria-hidden="true" style={{ transform: `rotate(${rot}deg)`, transformOrigin: "center" }}>
      <path d="M2 12 L30 12 M22 5 L30 12 L22 19" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CheckBadge({
  size = 36,
  color = C.green,
  className = "",
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 36 36" width={size} height={size} className={className} aria-hidden="true">
      <circle cx={18} cy={18} r={16} fill={color} stroke={C.ink} strokeWidth="1.4" />
      <path d="M11 18 L16 23 L25 13" fill="none" stroke={C.paperLight} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CrossBadge({
  size = 36,
  color = C.coral,
  className = "",
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 36 36" width={size} height={size} className={className} aria-hidden="true">
      <circle cx={18} cy={18} r={16} fill={color} stroke={C.ink} strokeWidth="1.4" />
      <path d="M12 12 L24 24 M24 12 L12 24" fill="none" stroke={C.paperLight} strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function Dots({
  count = 5,
  size = 6,
  color = C.inkMuted,
  className = "",
}: {
  count?: number;
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox={`0 0 ${count * size * 1.6} ${size * 2}`} width={count * size * 1.6} height={size * 2} className={className} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <circle key={i} cx={size * 0.8 + i * size * 1.6} cy={size} r={size * 0.5} fill={color} opacity={0.6} />
      ))}
    </svg>
  );
}

export function SpeechTail({
  color = C.paperLight,
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 20" width={24} height={20} className={className} aria-hidden="true">
      <path d="M2 2 L22 2 L22 14 L10 14 L4 18 L6 14 L2 14 Z" fill={color} stroke={C.ink} strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

export function Heart({
  size = 24,
  color = C.coral,
  className = "",
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
      <path
        d="M12 21 S3 14 3 8.5 A4.5 4.5 0 0 1 12 6 A4.5 4.5 0 0 1 21 8.5 C21 14 12 21 12 21 Z"
        fill={color}
        stroke={C.ink}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Lightning({
  size = 24,
  color = C.butterDeep,
  className = "",
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
      <path d="M13 2 L4 13 L11 13 L9 22 L20 10 L13 10 Z" fill={color} stroke={C.ink} strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Icon set for the "chaos" chapter tabs ─────────────────────────────────
export function ChaosIcon({
  kind,
  size = 20,
  className = "",
}: {
  kind: "search" | "compare" | "price" | "cart" | "card";
  size?: number;
  className?: string;
}) {
  const s = size;
  if (kind === "search") {
    return (
      <svg viewBox="0 0 20 20" width={s} height={s} className={className} aria-hidden="true">
        <circle cx={9} cy={9} r={6} fill="none" stroke={C.ink} strokeWidth="1.8" />
        <path d="M13.5 13.5 L18 18" stroke={C.ink} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "compare") {
    return (
      <svg viewBox="0 0 20 20" width={s} height={s} className={className} aria-hidden="true">
        <rect x={2} y={4} width={6} height={12} rx={1.5} fill={C.lavender} stroke={C.ink} strokeWidth="1.2" />
        <rect x={12} y={4} width={6} height={12} rx={1.5} fill={C.butter} stroke={C.ink} strokeWidth="1.2" />
      </svg>
    );
  }
  if (kind === "price") {
    return (
      <svg viewBox="0 0 20 20" width={s} height={s} className={className} aria-hidden="true">
        <text x={10} y={15} textAnchor="middle" fontFamily="var(--font-geist-mono)" fontSize="14" fontWeight="700" fill={C.ink}>
          ₹
        </text>
      </svg>
    );
  }
  if (kind === "cart") {
    return (
      <svg viewBox="0 0 20 20" width={s} height={s} className={className} aria-hidden="true">
        <path d="M2 3 L4 3 L6 13 L16 13 L18 6 L5 6" fill="none" stroke={C.ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={7} cy={17} r={1.6} fill={C.ink} />
        <circle cx={15} cy={17} r={1.6} fill={C.ink} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" width={s} height={s} className={className} aria-hidden="true">
      <rect x={2} y={5} width={16} height={11} rx={2} fill={C.paperLight} stroke={C.ink} strokeWidth="1.4" />
      <path d="M2 8 L18 8" stroke={C.ink} strokeWidth="1.2" />
      <rect x={4} y={10} width={4} height={3} rx={0.5} fill={C.coral} />
    </svg>
  );
}
