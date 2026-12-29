"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { useHydratedReducedMotion } from "../motion/useHydratedReducedMotion";
import { Dev, Lamp, Stand, ChatBubble } from "../artwork";
import { STORY } from "../brand/copy";
import { C, CATALOG_FLOOR_PCT, rupee, STORY_PRODUCTS } from "../brand/tokens";
import {
  DESK_LIMITS,
  DESK_TOTAL_PAISE,
  buildDeskProposal,
  deskBlendedMargin,
  evaluateDeskOrder,
} from "../interactions/policy";
import type { GateVerdict } from "@/lib/policy/types";
import styles from "../immersive.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

export function BusinessChapter() {
  const reduced = useHydratedReducedMotion();
  const [includeStand, setIncludeStand] = React.useState(true);
  const [verdict, setVerdict] = React.useState<GateVerdict | null>(null);

  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      setVerdict(evaluateDeskOrder({ includeStand, limitRupees: DESK_LIMITS.roomy, expired: false }));
    }, 0);
    return () => window.clearTimeout(timer);
  }, [includeStand]);

  const revenue = includeStand ? DESK_TOTAL_PAISE : STORY_PRODUCTS.lamp.pricePaise;
  const margin = deskBlendedMargin(includeStand);
  const marginOk = margin >= CATALOG_FLOOR_PCT;

  return (
    <section id="business" className={`${styles.section} ${styles.surfaceButterSoft}`}>
      <div className={styles.container}>
        <div style={{ maxWidth: "46rem" }}>
          <p className={styles.eyebrow} style={{ color: "var(--butter-deep)" }}>{STORY.business.eyebrow}</p>
          <h2 className={`${styles.display} ${styles.displayM}`} style={{ marginTop: "0.8rem", color: "var(--ink)" }}>
            {STORY.business.title}
          </h2>
          <p className={styles.bodyL} style={{ marginTop: "1rem" }}>
            {STORY.business.body}
          </p>
        </div>

        <div style={{ position: "relative", marginTop: "2.5rem" }}>
          <div className={styles.shopWindow}>
            <div className="grid grid-cols-1 gap-6 items-center lg:grid-cols-[1.15fr_0.85fr]">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", alignItems: "end", minHeight: 260 }}>
                <div className={styles.productPedestal}>
                  <Lamp size={96} on />
                  <div style={{ textAlign: "center" }}>
                    <p style={{ fontWeight: 700, fontSize: "0.9rem" }}>{STORY_PRODUCTS.lamp.shortName}</p>
                    <p className={styles.mono} style={{ color: "var(--ink-muted)", marginTop: "0.2rem" }}>
                      {rupee(STORY_PRODUCTS.lamp.pricePaise)}
                    </p>
                  </div>
                  <span data-thread="business-lamp" data-thread-color="#EF6548" className={styles.threadAnchor} style={{ left: "50%", top: "40%" }} />
                </div>

                <AnimatePresence>
                  {includeStand && (
                    <motion.div
                      className={styles.productPedestal}
                      initial={reduced ? false : { opacity: 0, x: 40, scale: 0.9 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={reduced ? undefined : { opacity: 0, x: 40, scale: 0.9 }}
                      transition={{ duration: reduced ? 0 : 0.35, ease: EASE }}
                    >
                      <Stand size={96} />
                      <div style={{ textAlign: "center" }}>
                        <p style={{ fontWeight: 700, fontSize: "0.9rem" }}>{STORY_PRODUCTS.stand.shortName}</p>
                        <p className={styles.mono} style={{ color: "var(--ink-muted)", marginTop: "0.2rem" }}>
                          {rupee(STORY_PRODUCTS.stand.pricePaise)}
                        </p>
                      </div>
                      <span data-thread="business-stand" data-thread-color="#D9A91F" className={styles.threadAnchor} style={{ left: "50%", top: "40%" }} />
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div style={{ position: "absolute", left: "1rem", top: "-1.8rem", zIndex: 40, maxWidth: "12rem" }}>
                  <ChatBubble text={STORY.business.ask} who="mira" />
                  <span data-thread="business-ask" data-thread-color="#3559E0" className={styles.threadAnchor} style={{ left: "40%", top: "60%" }} />
                </div>

                <div className={styles.shopTotal}>
                  <p className={styles.mono} style={{ color: "var(--ink-muted)" }}>{STORY.business.totalLabel}</p>
                  <p className="amount">{rupee(revenue)}</p>
                </div>

                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "0.4rem" }}>
                    <span className={styles.mono} style={{ color: "var(--ink-muted)" }}>{STORY.business.marginLabel}</span>
                    <span style={{ fontFamily: "var(--font-instrument-serif)", fontSize: "1.6rem", color: "var(--ink)" }}>{margin}%</span>
                  </div>
                  <div className={styles.profitMeter}>
                    <motion.div
                      className={styles.profitMeterFill}
                      initial={false}
                      animate={{ width: `${Math.min(100, (margin / 60) * 100)}%` }}
                      transition={{ duration: reduced ? 0 : 0.4, ease: EASE }}
                      style={{ background: marginOk ? "var(--green)" : "var(--coral)" }}
                    />
                  </div>
                  <p className={styles.mono} style={{ color: "var(--ink-muted)", marginTop: "0.4rem" }}>
                    Floor {CATALOG_FLOOR_PCT}% · {marginOk ? "Clears your rule" : "Below your rule"}
                  </p>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", padding: "0.8rem 1rem", borderRadius: "1rem", background: "var(--paper)", border: "1.5px solid var(--rule-strong)" }}>
                  <span className={styles.mono} style={{ color: "var(--ink-muted)" }}>{STORY.business.ruleLabel}</span>
                  <span
                    className={styles.mono}
                    style={{ fontWeight: 800, color: verdict?.outcome === "approved" ? "var(--green)" : "var(--coral)" }}
                  >
                    {verdict?.outcome?.toUpperCase() ?? "CHECKING"}
                  </span>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={includeStand}
                  className={`${styles.switch} ${includeStand ? styles.switchOn : ""}`}
                  onClick={() => setIncludeStand((v) => !v)}
                >
                  <span className={styles.switchKnob}>{includeStand ? "✓" : "+"}</span>
                  {includeStand ? STORY.business.removeLabel : STORY.business.addLabel}
                </button>

                {verdict?.outcome === "blocked" && verdict.reason && (
                  <p className={styles.body} style={{ color: "var(--coral-deep)", fontSize: "0.9rem" }}>
                    {verdict.reason}
                  </p>
                )}

                <p className={styles.mono} style={{ color: "var(--ink-muted)" }}>
                  {STORY.business.note}
                </p>
              </div>
            </div>
          </div>

          <div style={{ position: "absolute", right: "0.5rem", top: "-2.4rem", width: 72, opacity: 0.9, zIndex: 12 }}>
            <Dev size={72} pose="presenting" />
          </div>

          <span data-thread="business-exit" data-thread-color="#5A43B8" className={styles.threadAnchor} style={{ left: "50%", bottom: "2%" }} />
        </div>
      </div>
    </section>
  );
}
