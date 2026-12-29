"use client";

import * as React from "react";
import { motion } from "motion/react";
import { useHydratedReducedMotion } from "../motion/useHydratedReducedMotion";
import { GateObject, Star, Lightning, CheckBadge } from "../artwork";
import { STORY } from "../brand/copy";
import { rupee } from "../brand/tokens";
import { TRUST_CASES, evaluateTrustCase } from "../interactions/policy";
import type { TrustCaseId } from "../interactions/policy";
import type { GateVerdict } from "@/lib/policy/types";
import styles from "../immersive.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

const PurchaseRecordIcon = () => (
  <svg viewBox="0 0 42 42" width={42} height={42} aria-hidden="true">
    <rect x="8" y="6" width="26" height="30" rx="4" fill="var(--paper-light)" stroke="var(--ink)" strokeWidth="1.6" />
    <line x1="13" y1="14" x2="29" y2="14" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
    <line x1="13" y1="20" x2="29" y2="20" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
    <line x1="13" y1="26" x2="24" y2="26" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
    <circle cx="30" cy="31" r="6" fill="var(--green)" stroke="var(--ink)" strokeWidth="1.2" />
    <path d="M27 31 L29 33 L33 29" fill="none" stroke="var(--paper)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PILLAR_ICONS: Record<string, React.ReactNode> = {
  "Spending limits": <GateObject size={42} status="checked" />,
  "Verified prices": <Star size={42} />,
  "Profit rules": <Lightning size={42} />,
  "Purchase records": <PurchaseRecordIcon />,
};

export function TrustChapter() {
  const reduced = useHydratedReducedMotion();
  const [active, setActive] = React.useState<TrustCaseId>("over_limit");
  const [verdict, setVerdict] = React.useState<GateVerdict | null>(null);

  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      setVerdict(evaluateTrustCase(active).verdict);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [active]);

  const activeCase = TRUST_CASES.find((c) => c.id === active) ?? TRUST_CASES[0];
  const blocked = verdict?.outcome === "blocked";
  const statusColor = blocked ? "var(--coral)" : "var(--green)";
  const statusText = blocked ? "STOPPED" : "CLEARED";

  return (
    <section id="trust" className={`${styles.section} ${styles.surfacePaper}`}>
      <div className={styles.container}>
        <div style={{ maxWidth: "44rem" }}>
          <p className={styles.eyebrow}>{STORY.trust.eyebrow}</p>
          <h2 className={`${styles.display} ${styles.displayM}`} style={{ marginTop: "0.8rem" }}>
            {STORY.trust.title}
          </h2>
          <p className={styles.bodyL} style={{ marginTop: "1rem" }}>
            {STORY.trust.body}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2rem", marginTop: "2.5rem", alignItems: "start" }} className="lg:grid-cols-[0.9fr_1.1fr]">
          {/* pillars */}
          <div className={styles.trustLedger}>
            {STORY.trust.pillars.map((pillar) => (
              <div key={pillar.title} className={styles.trustRow}>
                <div className={styles.trustIcon}>{PILLAR_ICONS[pillar.title]}</div>
                <div>
                  <p style={{ fontWeight: 700, fontSize: "1rem" }}>{pillar.title}</p>
                  <p className={styles.body} style={{ fontSize: "0.9rem", marginTop: "0.15rem" }}>
                    {pillar.text}
                  </p>
                </div>
              </div>
            ))}
            <p className={styles.mono} style={{ marginTop: "1rem", color: "var(--ink-muted)" }}>
              Both sides get a record. Neither side gets a surprise.
            </p>
          </div>

          {/* receipt + triggers */}
          <div className={styles.trustLedger}>
            <p className={styles.mono} style={{ color: "var(--ink-muted)", marginBottom: "0.8rem" }}>
              TRY TO BREAK THE RULES
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.2rem" }}>
              {TRUST_CASES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`${styles.trustTrigger} ${active === c.id ? styles.trustTriggerActive : ""}`}
                  onClick={() => setActive(c.id as TrustCaseId)}
                  aria-pressed={active === c.id}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div style={{ padding: "1rem", borderRadius: "1rem", background: "var(--paper)", border: "1.5px solid var(--rule-strong)" }}>
              <p style={{ fontWeight: 700, fontSize: "1rem" }}>{activeCase.label}</p>
              <p className={styles.body} style={{ fontSize: "0.9rem", marginTop: "0.3rem" }}>
                {activeCase.trigger}
              </p>
              <p className={styles.mono} style={{ color: "var(--ink-muted)", marginTop: "0.6rem" }}>
                Protected: {activeCase.protectedSide}
              </p>
            </div>

            <div style={{ marginTop: "1.2rem", display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}>
              <div className={styles.receiptPaper} style={{ flex: 1, minWidth: "16rem" }}>
                <div className={styles.receiptRow}>
                  <span>OUTCOME</span>
                  <span style={{ color: statusColor, fontWeight: 800 }}>{statusText}</span>
                </div>
                <div className={styles.receiptRow}>
                  <span>RULE</span>
                  <span>{verdict?.determiningRule ?? "—"}</span>
                </div>
                <div className={styles.receiptRow}>
                  <span>TOTAL</span>
                  <span>{rupee(verdict?.totalPaise ?? 449800)}</span>
                </div>
                {verdict?.outcome === "blocked" && (
                  <p className={styles.body} style={{ fontSize: "0.85rem", marginTop: "0.7rem", color: "var(--coral-deep)" }}>
                    {verdict.determiningRule === "per_order_cap"
                      ? "That total is over the shopper's limit."
                      : verdict.determiningRule === "price_source_of_truth"
                      ? "The shelf price changed before checkout."
                      : verdict.determiningRule === "margin_floor"
                      ? "That would break the store's profit rule."
                      : "That permission has expired."}
                  </p>
                )}
              </div>
              <motion.div
                key={statusText}
                style={{ color: statusColor, borderColor: statusColor }}
                className={styles.receiptStamp}
                initial={reduced ? false : { scale: 1.25, rotate: 8, opacity: 0 }}
                animate={{ scale: 1, rotate: -8, opacity: 1 }}
                transition={{ duration: reduced ? 0 : 0.3, ease: EASE }}
              >
                {statusText}
              </motion.div>
            </div>

            <p className={styles.mono} style={{ color: "var(--ink-muted)", marginTop: "1rem" }}>
              {activeCase.summary} · Real Policy Gate · illustrative only.
            </p>
          </div>
        </div>

        <span data-thread="trust-top" data-thread-color="#157A56" className={styles.threadAnchor} style={{ left: "20%", top: "18%" }} />
        <span data-thread="trust-exit" data-thread-color="#16834B" className={styles.threadAnchor} style={{ left: "50%", bottom: "2%" }} />
      </div>
    </section>
  );
}
