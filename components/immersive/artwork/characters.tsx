"use client";

import * as React from "react";
import { C } from "../brand/tokens";

// ─── Shared helpers ────────────────────────────────────────────────────────
const HAIR = C.hair;

type Pose = "standing" | "pointing" | "holdingBag" | "thinking" | "waving" | "presenting" | "sitting";

// ─── Mira — the shopper character (lavender/cobalt world) ──────────────────
export function Mira({
  size = 220,
  pose = "standing",
  className = "",
}: {
  size?: number;
  pose?: Pose;
  className?: string;
}) {
  // coordinates authored at 220x320
  const W = 220;
  const H = 320;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width={size}
      height={size * (H / W)}
      className={className}
      aria-hidden="true"
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient id="mira-dress" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.lavender} />
          <stop offset="1" stopColor={C.lavenderDeep} stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="mira-bag" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.cobalt} />
          <stop offset="1" stopColor={C.cobaltDeep} />
        </linearGradient>
      </defs>

      {/* shadow */}
      <ellipse cx={110} cy={308} rx={52} ry={8} fill={C.ink} opacity="0.08" />

      {/* legs */}
      <path
        d="M92 230 L86 300 Q86 306 92 306 L104 306 Q110 306 110 300 L112 230 Z"
        fill={C.inkSoft}
      />
      <path
        d="M128 230 L134 300 Q134 306 128 306 L116 306 Q110 306 110 300 L108 230 Z"
        fill={C.inkSoft}
      />
      {/* shoes */}
      <ellipse cx={96} cy={308} rx={14} ry={5} fill={C.ink} />
      <ellipse cx={124} cy={308} rx={14} ry={5} fill={C.ink} />

      {/* dress / body */}
      <path
        d="M78 150 Q70 180 72 232 L148 232 Q150 180 142 150 Q130 138 110 136 Q90 138 78 150 Z"
        fill="url(#mira-dress)"
        stroke={C.ink}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* collar */}
      <path d="M96 140 Q110 148 124 140" fill="none" stroke={C.paperLight} strokeWidth="2" strokeLinecap="round" />

      {/* arms */}
      {pose === "pointing" && (
        <>
          <path d="M78 162 Q52 150 34 138" fill="none" stroke={C.skinPeach} strokeWidth="12" strokeLinecap="round" />
          <circle cx={30} cy={136} r={8} fill={C.skinPeach} stroke={C.ink} strokeWidth="1.2" />
          {/* pointing finger */}
          <path d="M30 136 L14 124" stroke={C.skinPeach} strokeWidth="4" strokeLinecap="round" />
        </>
      )}
      {pose === "holdingBag" && (
        <>
          <path d="M78 162 Q62 180 58 200" fill="none" stroke={C.skinPeach} strokeWidth="12" strokeLinecap="round" />
          <circle cx={56} cy={204} r={8} fill={C.skinPeach} stroke={C.ink} strokeWidth="1.2" />
          {/* bag */}
          <g transform="translate(34, 196)">
            <path d="M0 14 L4 52 Q4 58 10 58 L46 58 Q52 58 52 52 L56 14 Z" fill="url(#mira-bag)" stroke={C.ink} strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M16 14 Q16 0 28 0 Q40 0 40 14" fill="none" stroke={C.ink} strokeWidth="1.6" strokeLinecap="round" />
            <line x1="0" y1="22" x2="56" y2="22" stroke={C.paperLight} strokeOpacity="0.35" strokeWidth="1" />
          </g>
        </>
      )}
      {pose === "thinking" && (
        <>
          <path d="M78 162 Q66 178 62 196" fill="none" stroke={C.skinPeach} strokeWidth="12" strokeLinecap="round" />
          <circle cx={60} cy={200} r={8} fill={C.skinPeach} stroke={C.ink} strokeWidth="1.2" />
          <path d="M142 162 Q158 150 170 132" fill="none" stroke={C.skinPeach} strokeWidth="12" strokeLinecap="round" />
          <circle cx={172} cy={130} r={8} fill={C.skinPeach} stroke={C.ink} strokeWidth="1.2" />
          {/* thought dots */}
          <circle cx={180} cy={118} r={3} fill={C.inkMuted} opacity="0.5" />
          <circle cx={188} cy={106} r={4.5} fill={C.inkMuted} opacity="0.5" />
          <circle cx={198} cy={90} r={7} fill={C.paperLight} stroke={C.ink} strokeWidth="1.2" />
        </>
      )}
      {pose === "waving" && (
        <>
          <path d="M142 162 Q170 140 188 110" fill="none" stroke={C.skinPeach} strokeWidth="12" strokeLinecap="round" />
          <circle cx={190} cy={106} r={8} fill={C.skinPeach} stroke={C.ink} strokeWidth="1.2" />
        </>
      )}
      {(pose === "standing" || pose === "sitting") && (
        <>
          <path d="M78 162 Q60 184 56 210" fill="none" stroke={C.skinPeach} strokeWidth="12" strokeLinecap="round" />
          <circle cx={54} cy={214} r={8} fill={C.skinPeach} stroke={C.ink} strokeWidth="1.2" />
          <path d="M142 162 Q160 184 164 210" fill="none" stroke={C.skinPeach} strokeWidth="12" strokeLinecap="round" />
          <circle cx={166} cy={214} r={8} fill={C.skinPeach} stroke={C.ink} strokeWidth="1.2" />
        </>
      )}

      {/* head */}
      <circle cx={110} cy={96} r={40} fill={C.skinPeach} stroke={C.ink} strokeWidth="1.6" />
      {/* hair */}
      <path
        d="M72 92 Q72 52 110 48 Q148 52 148 92 Q144 72 132 68 Q118 62 110 62 Q102 62 88 68 Q76 72 72 92 Z"
        fill={HAIR}
      />
      <path d="M74 92 Q70 100 74 110" fill="none" stroke={HAIR} strokeWidth="6" strokeLinecap="round" />
      <path d="M146 92 Q150 100 146 110" fill="none" stroke={HAIR} strokeWidth="6" strokeLinecap="round" />

      {/* face */}
      {/* eyes */}
      <g className="mrc-eye">
        <circle cx={96} cy={96} r={3.2} fill={C.ink} />
        <circle cx={124} cy={96} r={3.2} fill={C.ink} />
      </g>
      {/* brows */}
      <path d="M88 88 Q96 84 104 88" fill="none" stroke={HAIR} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M116 88 Q124 84 132 88" fill="none" stroke={HAIR} strokeWidth="1.6" strokeLinecap="round" />
      {/* smile */}
      {pose === "thinking" ? (
        <path d="M98 112 Q110 110 122 112" fill="none" stroke={C.ink} strokeWidth="1.6" strokeLinecap="round" />
      ) : (
        <path d="M96 110 Q110 122 124 110" fill="none" stroke={C.ink} strokeWidth="1.8" strokeLinecap="round" />
      )}
      {/* blush */}
      <circle cx={86} cy={108} r={5} fill={C.coral} opacity="0.25" />
      <circle cx={134} cy={108} r={5} fill={C.coral} opacity="0.25" />
    </svg>
  );
}

// ─── Dev — the merchant character (butter/coral world) ─────────────────────
export function Dev({
  size = 220,
  pose = "standing",
  className = "",
}: {
  size?: number;
  pose?: Pose;
  className?: string;
}) {
  const W = 220;
  const H = 320;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width={size}
      height={size * (H / W)}
      className={className}
      aria-hidden="true"
      style={{ overflow: "visible" }}
    >
      <defs>
        <linearGradient id="dev-apron" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.butter} />
          <stop offset="1" stopColor={C.butterDeep} stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* shadow */}
      <ellipse cx={110} cy={308} rx={54} ry={8} fill={C.ink} opacity="0.08" />

      {/* legs */}
      <rect x={86} y={228} width={22} height={72} rx={6} fill={C.inkSoft} />
      <rect x={112} y={228} width={22} height={72} rx={6} fill={C.inkSoft} />
      <ellipse cx={97} cy={306} rx={16} ry={6} fill={C.ink} />
      <ellipse cx={123} cy={306} rx={16} ry={6} fill={C.ink} />

      {/* body / shirt */}
      <path
        d="M74 148 Q68 180 70 230 L150 230 Q152 180 146 148 Q134 136 110 134 Q86 136 74 148 Z"
        fill={C.mint}
        stroke={C.ink}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* apron */}
      <path
        d="M84 152 L80 230 L140 230 L136 152 Q130 144 110 142 Q90 144 84 152 Z"
        fill="url(#dev-apron)"
        stroke={C.ink}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <rect x={98} y={170} width={24} height={16} rx={3} fill={C.paperLight} stroke={C.ink} strokeWidth="1.2" />
      <circle cx={104} cy={178} r={1.4} fill={C.ink} />
      <circle cx={116} cy={178} r={1.4} fill={C.ink} />

      {/* arms */}
      {pose === "waving" && (
        <>
          <path d="M74 160 Q52 142 38 118" fill="none" stroke={C.skinBrown} strokeWidth="12" strokeLinecap="round" />
          <circle cx={36} cy={114} r={8} fill={C.skinBrown} stroke={C.ink} strokeWidth="1.2" />
          <g className="mrc-wave-hand" style={{ transformOrigin: "36px 114px" }}>
            <path d="M36 114 L24 100" stroke={C.skinBrown} strokeWidth="4" strokeLinecap="round" />
          </g>
        </>
      )}
      {pose === "presenting" && (
        <>
          <path d="M74 160 Q54 170 42 188" fill="none" stroke={C.skinBrown} strokeWidth="12" strokeLinecap="round" />
          <circle cx={40} cy={192} r={8} fill={C.skinBrown} stroke={C.ink} strokeWidth="1.2" />
          <path d="M146 160 Q172 150 192 138" fill="none" stroke={C.skinBrown} strokeWidth="12" strokeLinecap="round" />
          <circle cx={194} cy={136} r={8} fill={C.skinBrown} stroke={C.ink} strokeWidth="1.2" />
          {/* presenting palm */}
          <rect x={196} y={124} width={18} height={26} rx={4} fill={C.paperLight} stroke={C.ink} strokeWidth="1.2" />
        </>
      )}
      {(pose === "standing" || pose === "sitting") && (
        <>
          <path d="M74 160 Q58 186 54 212" fill="none" stroke={C.skinBrown} strokeWidth="12" strokeLinecap="round" />
          <circle cx={52} cy={216} r={8} fill={C.skinBrown} stroke={C.ink} strokeWidth="1.2" />
          <path d="M146 160 Q162 186 166 212" fill="none" stroke={C.skinBrown} strokeWidth="12" strokeLinecap="round" />
          <circle cx={168} cy={216} r={8} fill={C.skinBrown} stroke={C.ink} strokeWidth="1.2" />
        </>
      )}

      {/* head */}
      <circle cx={110} cy={96} r={40} fill={C.skinBrown} stroke={C.ink} strokeWidth="1.6" />
      {/* hair */}
      <path d="M72 88 Q74 50 110 46 Q146 50 148 88 Q144 66 132 62 Q118 56 110 56 Q102 56 88 62 Q76 66 72 88 Z" fill={HAIR} />
      {/* short hair sides */}
      <path d="M70 92 Q66 100 70 110" fill="none" stroke={HAIR} strokeWidth="5" strokeLinecap="round" />
      <path d="M150 92 Q154 100 150 110" fill="none" stroke={HAIR} strokeWidth="5" strokeLinecap="round" />

      {/* face */}
      <g className="mrc-eye">
        <circle cx={96} cy={96} r={3.2} fill={C.ink} />
        <circle cx={124} cy={96} r={3.2} fill={C.ink} />
      </g>
      <path d="M88 88 Q96 84 104 88" fill="none" stroke={HAIR} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M116 88 Q124 84 132 88" fill="none" stroke={HAIR} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M96 110 Q110 122 124 110" fill="none" stroke={C.ink} strokeWidth="1.8" strokeLinecap="round" />
      {/* mustache */}
      <path d="M98 106 Q104 110 110 106 Q116 110 122 106" fill="none" stroke={HAIR} strokeWidth="1.4" strokeLinecap="round" />
      <circle cx={86} cy={108} r={5} fill={C.coral} opacity="0.2" />
      <circle cx={134} cy={108} r={5} fill={C.coral} opacity="0.2" />
    </svg>
  );
}

// ─── Small avatar (head + shoulders) for cards ──────────────────────────────
export function Avatar({
  who = "mira",
  size = 48,
  className = "",
}: {
  who?: "mira" | "dev";
  size?: number;
  className?: string;
}) {
  const fill = who === "mira" ? C.skinPeach : C.skinBrown;
  const hair = HAIR;
  const shirt = who === "mira" ? C.lavender : C.mint;
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
      <circle cx={32} cy={32} r={32} fill={shirt} />
      <circle cx={32} cy={26} r={14} fill={fill} stroke={C.ink} strokeWidth="1.2" />
      <path d="M18 24 Q20 14 32 12 Q44 14 46 24 Q44 18 38 16 Q32 14 26 16 Q20 18 18 24 Z" fill={hair} />
      <circle cx={27} cy={26} r={1.4} fill={C.ink} />
      <circle cx={37} cy={26} r={1.4} fill={C.ink} />
      <path d="M27 31 Q32 35 37 31" fill="none" stroke={C.ink} strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
