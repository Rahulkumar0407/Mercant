"use client";

import * as React from "react";
import { C } from "../brand/tokens";
import { ChatBubble } from "./storefront";
import { Receipt } from "./storefront";

// ─── Journey step objects ──────────────────────────────────────────────────
export function MessageObject({
  size = 120,
  text = "One warm lamp, under ₹5,000.",
  className = "",
}: {
  size?: number;
  text?: string;
  className?: string;
}) {
  return (
    <div className={className} style={{ width: size, display: "flex", justifyContent: "center" }}>
      <ChatBubble text={text} who="mira" />
    </div>
  );
}

export function BagObject({
  size = 120,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  // reuse ShoppingBag style from creative? Build immersive version.
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={className} aria-hidden="true">
      <path d="M26 40 L22 108 Q22 114 28 114 L92 114 Q98 114 98 108 L94 40 Z" fill={C.lavender} stroke={C.ink} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M44 40 Q44 18 60 18 Q76 18 76 40" fill="none" stroke={C.ink} strokeWidth="2.2" strokeLinecap="round" />
      <line x1="26" y1="46" x2="94" y2="46" stroke={C.ink} strokeOpacity="0.25" strokeWidth="1" />
      <g transform="translate(96,34) rotate(12)">
        <rect x="0" y="0" width="22" height="14" rx="2" fill={C.paperLight} stroke={C.ink} strokeWidth="1.2" />
        <circle cx="4" cy="7" r="1.6" fill={C.ink} />
      </g>
    </svg>
  );
}

export function GateObject({
  size = 120,
  status = "checked",
  className = "",
}: {
  size?: number;
  status?: "checked" | "blocked";
  className?: string;
}) {
  const color = status === "checked" ? C.green : C.coral;
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={className} aria-hidden="true">
      <rect x={14} y={14} width={92} height={92} rx={16} fill={C.paperLight} stroke={C.ink} strokeWidth="1.8" />
      <rect x={26} y={30} width={68} height={8} rx={2} fill={C.rule} />
      <rect x={26} y={46} width={52} height={8} rx={2} fill={C.rule} />
      <rect x={26} y={62} width={60} height={8} rx={2} fill={C.rule} />
      <circle cx={88} cy={88} r={16} fill={color} stroke={C.ink} strokeWidth="1.4" />
      {status === "checked" ? (
        <path d="M81 88 L86 93 L95 83" fill="none" stroke={C.paperLight} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M82 82 L94 94 M94 82 L82 94" fill="none" stroke={C.paperLight} strokeWidth="2.4" strokeLinecap="round" />
      )}
    </svg>
  );
}

// re-export for convenience
export { Receipt, ChatBubble };
