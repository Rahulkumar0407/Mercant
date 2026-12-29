"use client";

import * as React from "react";
import { motion } from "motion/react";
import { useHydratedReducedMotion } from "../motion/useHydratedReducedMotion";
import { Lamp, Stand } from "../artwork";
import { STORY } from "../brand/copy";
import { rupee, STORY_PRODUCTS } from "../brand/tokens";
import { DESK_LIMITS, DESK_TOTAL_PAISE, evaluateDeskOrder } from "../interactions/policy";
import type { GateVerdict } from "@/lib/policy/types";
import styles from "../immersive.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;
const ORDER_TOTAL = DESK_TOTAL_PAISE;

export function ShopperChapter() {
  const reduced = useHydratedReducedMotion();
  const svgRef = React.useRef<SVGSVGElement | null>(null);
  const [limit, setLimit] = React.useState<number>(DESK_LIMITS.default);
  const [expired, setExpired] = React.useState(false);
  const [verdict, setVerdict] = React.useState<GateVerdict | null>(null);
  const [dragging, setDragging] = React.useState(false);

  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      setVerdict(evaluateDeskOrder({ includeStand: true, limitRupees: limit, expired }));
    }, 0);
    return () => window.clearTimeout(timer);
  }, [limit, expired]);

  const approved = verdict?.outcome === "approved";
  const expiredOutcome = expired && verdict?.outcome === "blocked" && verdict.determiningRule === "mandate_validity";

  const statusText = approved
    ? STORY.shopper.approved
    : expiredOutcome
    ? STORY.shopper.expired
    : STORY.shopper.stopped;

  const statusColor = approved ? "var(--green)" : expiredOutcome ? "var(--ink)" : "var(--coral)";

  const fraction = Math.max(0, Math.min(1, (limit - DESK_LIMITS.min) / (DESK_LIMITS.max - DESK_LIMITS.min)));
  const knobX = 30 + fraction * 300;
  const knobY = 190 - 150 * Math.sin(fraction * Math.PI);

  const valueFromPointer = React.useCallback((clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    const vx = ((clientX - rect.left) / rect.width) * 360;
    const vy = ((clientY - rect.top) / rect.height) * 220;
    const cx = 180;
    const cy = 190;
    const angle = Math.atan2(cy - vy, vx - cx);
    if (angle < 0) return null;
    const f = Math.max(0, Math.min(1, (Math.PI - angle) / Math.PI));
    const raw = DESK_LIMITS.min + f * (DESK_LIMITS.max - DESK_LIMITS.min);
    return Math.round(raw / 250) * 250;
  }, []);

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    const value = valueFromPointer(e.clientX, e.clientY);
    if (value !== null) {
      setLimit(value);
      setDragging(true);
      (e.currentTarget as SVGSVGElement).setPointerCapture(e.pointerId);
    }
  };

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragging) return;
    const value = valueFromPointer(e.clientX, e.clientY);
    if (value !== null) setLimit(value);
  };

  const onPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    setDragging(false);
    try {
      (e.currentTarget as SVGSVGElement).releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      setLimit((v) => Math.max(DESK_LIMITS.min, v - DESK_LIMITS.step));
    } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      setLimit((v) => Math.min(DESK_LIMITS.max, v + DESK_LIMITS.step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setLimit(DESK_LIMITS.min);
    } else if (e.key === "End") {
      e.preventDefault();
      setLimit(DESK_LIMITS.max);
    }
  };

  const checkoutProgress = approved ? 1 : 0.52;

  return (
    <section id="shoppers" className={`${styles.section} ${styles.surfaceLavender}`}>
      <div className={styles.container}>
        <div style={{ maxWidth: "46rem" }}>
          <p className={styles.eyebrow} style={{ color: "var(--lavender-deep)" }}>{STORY.shopper.eyebrow}</p>
          <h2 className={`${styles.display} ${styles.displayM}`} style={{ marginTop: "0.8rem", color: "var(--ink)" }}>
            {STORY.shopper.title}
          </h2>
          <p className={styles.bodyL} style={{ marginTop: "1rem" }}>
            {STORY.shopper.body}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2rem", marginTop: "2.5rem", alignItems: "start" }} className="lg:grid-cols-[1fr_1fr]">
          {/* Dial */}
          <div className={styles.dialPanel}>
            <svg
              ref={svgRef}
              viewBox="0 0 360 220"
              className={styles.dialSvg}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              role="img"
              aria-label={`Spending limit ${rupee(limit * 100)} of ${rupee(DESK_LIMITS.max * 100)}`}
            >
              <path d="M 30 190 A 150 150 0 0 1 330 190" fill="none" stroke="#5A43B8" strokeOpacity="0.28" strokeWidth="34" strokeLinecap="round" />
              <motion.path
                d="M 30 190 A 150 150 0 0 1 330 190"
                fill="none"
                stroke={approved ? "#16834B" : expiredOutcome ? "#15151D" : "#EF6548"}
                strokeWidth="34"
                strokeLinecap="round"
                strokeDasharray={Math.PI * 150}
                animate={{ strokeDashoffset: Math.PI * 150 * (1 - fraction) }}
                transition={{ duration: reduced ? 0 : 0.3, ease: EASE }}
              />
              {/* order total marker */}
              {(() => {
                const orderFraction = Math.max(0, Math.min(1, (ORDER_TOTAL / 100 - DESK_LIMITS.min) / (DESK_LIMITS.max - DESK_LIMITS.min)));
                const mx = 30 + orderFraction * 300;
                const my = 190 - 150 * Math.sin(orderFraction * Math.PI);
                return <circle cx={mx} cy={my} r={6} fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />;
              })()}
              <text x="180" y="132" textAnchor="middle" fontFamily="var(--font-instrument-serif)" fontSize="46" fill="var(--ink)" letterSpacing="-0.02em">
                {rupee(limit * 100).replace(".00", "")}
              </text>
              <text x="180" y="162" textAnchor="middle" fontFamily="var(--font-manrope)" fontSize="13" fontWeight="800" fill={statusColor}>
                {statusText}
              </text>
              <text x="180" y="184" textAnchor="middle" fontFamily="var(--font-geist-mono)" fontSize="10" fill="var(--ink-muted)">
                Sample order: {rupee(ORDER_TOTAL)}
              </text>
              <motion.circle
                cx={knobX}
                cy={knobY}
                r={16}
                fill="var(--paper)"
                stroke="var(--ink)"
                strokeWidth="3"
                animate={{ cx: knobX, cy: knobY }}
                transition={{ duration: reduced ? 0 : 0.15, ease: EASE }}
              />
            </svg>

            <div
              role="slider"
              tabIndex={0}
              aria-valuemin={DESK_LIMITS.min}
              aria-valuemax={DESK_LIMITS.max}
              aria-valuenow={limit}
              aria-valuetext={rupee(limit * 100)}
              aria-label="Spending limit"
              onKeyDown={onKeyDown}
              style={{ width: 1, height: 1, opacity: 0, pointerEvents: "none", position: "absolute" }}
            />

            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem", marginTop: "0.8rem" }}>
              {[DESK_LIMITS.below, DESK_LIMITS.enough, DESK_LIMITS.roomy].map((amt) => {
                const active = limit === amt && !expired;
                return (
                  <button
                    key={amt}
                    type="button"
                    className={`${styles.chip} ${active ? styles.chipActive : ""}`}
                    onClick={() => {
                      setExpired(false);
                      setLimit(amt);
                    }}
                  >
                    {rupee(amt * 100).replace(".00", "")}
                  </button>
                );
              })}
              <button
                type="button"
                className={`${styles.chip} ${expired ? styles.chipActive : ""}`}
                onClick={() => setExpired((v) => !v)}
                aria-pressed={expired}
              >
                {expired ? "Renew permission" : "Expire permission"}
              </button>
            </div>

            <p className={styles.mono} style={{ textAlign: "center", marginTop: "0.8rem", color: "var(--ink-muted)" }}>
              {verdict
                ? `Policy Gate: ${
                    verdict.outcome === "approved"
                      ? "cleared by your rules"
                      : verdict.determiningRule === "mandate_validity"
                      ? "permission expired"
                      : verdict.determiningRule === "per_order_cap"
                      ? "over your limit"
                      : verdict.determiningRule === "price_source_of_truth"
                      ? "price changed"
                      : "blocked by policy"
                  }.`
                : "Drag the arc, tap a preset, or expire the pass."}
            </p>
          </div>

          {/* Receipt + products */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
            <div style={{ display: "flex", gap: "1rem", alignItems: "center", justifyContent: "center", flexWrap: "wrap" }}>
              <Lamp size={72} on />
              <Stand size={72} />
            </div>

            <div className={styles.receiptPaper}>
              <div className={styles.receiptRow}>
                <span>DESK LAMP</span>
                <span>{rupee(STORY_PRODUCTS.lamp.pricePaise)}</span>
              </div>
              <div className={styles.receiptRow}>
                <span>LAPTOP STAND</span>
                <span>{rupee(STORY_PRODUCTS.stand.pricePaise)}</span>
              </div>
              <div className={styles.receiptRow}>
                <span>TOTAL</span>
                <span>{rupee(ORDER_TOTAL)}</span>
              </div>
              <div className={styles.receiptRow}>
                <span>YOUR LIMIT</span>
                <span>{rupee(limit * 100)}</span>
              </div>
              <div className={styles.receiptRow}>
                <span>RULE CHECKED</span>
                <span>{verdict?.determiningRule ?? "per_order_cap"}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "center", marginTop: "0.8rem" }}>
                <motion.div
                  key={statusText}
                  className={styles.receiptStamp}
                  style={{ color: statusColor, borderColor: statusColor }}
                  initial={reduced ? false : { scale: 1.25, rotate: -12, opacity: 0 }}
                  animate={{ scale: 1, rotate: -8, opacity: 1 }}
                  transition={{ duration: reduced ? 0 : 0.35, ease: EASE }}
                >
                  {statusText.split(" ").map((word, i) => (
                    <span key={i} style={{ display: "block", fontSize: "0.58rem" }}>
                      {word}
                    </span>
                  ))}
                </motion.div>
              </div>
            </div>

            <div className={styles.checkoutRibbon}>
              <svg viewBox="0 0 420 70" width="100%" height="70" aria-hidden="true">
                <path d="M 20 35 L 150 35" fill="none" stroke="var(--rule-strong)" strokeWidth="4" strokeLinecap="round" />
                <path d="M 150 35 L 270 35" fill="none" stroke="var(--rule-strong)" strokeWidth="4" strokeLinecap="round" />
                <path d="M 270 35 L 400 35" fill="none" stroke="var(--rule-strong)" strokeWidth="4" strokeLinecap="round" />
                <motion.path
                  d="M 20 35 L 150 35 L 270 35 L 400 35"
                  fill="none"
                  stroke={approved ? "var(--green)" : expiredOutcome ? "var(--ink)" : "var(--coral)"}
                  strokeWidth="4"
                  strokeLinecap="round"
                  animate={{ pathLength: checkoutProgress }}
                  transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
                />
                {/* gate node */}
                <circle cx="210" cy="35" r="16" fill={approved ? "var(--green)" : expiredOutcome ? "var(--ink)" : "var(--coral)"} stroke="var(--ink)" strokeWidth="1.5" />
                {approved ? (
                  <path d="M203 35 L208 40 L217 30" fill="none" stroke="var(--paper)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                ) : (
                  <path d="M204 29 L216 41 M216 29 L204 41" fill="none" stroke="var(--paper)" strokeWidth="2.4" strokeLinecap="round" />
                )}
                <text x="20" y="62" fontFamily="var(--font-geist-mono)" fontSize="9" fill="var(--ink-muted)">CART</text>
                <text x="198" y="62" fontFamily="var(--font-geist-mono)" fontSize="9" fill="var(--ink-muted)">GATE</text>
                <text x="372" y="62" fontFamily="var(--font-geist-mono)" fontSize="9" fill="var(--ink-muted)">CHECKOUT</text>
              </svg>
            </div>

            <p className={styles.mono} style={{ color: "var(--ink-muted)" }}>
              {STORY.shopper.note}
            </p>
          </div>
        </div>

        <span data-thread="shopper-dial" data-thread-color="#5A43B8" className={styles.threadAnchor} style={{ left: "25%", top: "30%" }} />
        <span data-thread="shopper-receipt" data-thread-color="#16834B" className={styles.threadAnchor} style={{ right: "20%", top: "40%", left: "auto" }} />
        <span data-thread="shopper-exit" data-thread-color="#5A43B8" className={styles.threadAnchor} style={{ left: "50%", bottom: "2%" }} />
      </div>
    </section>
  );
}
