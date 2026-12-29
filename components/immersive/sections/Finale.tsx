"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useHydratedReducedMotion } from "../motion/useHydratedReducedMotion";
import { Mira, Dev, Storefront } from "../artwork";
import { STORY } from "../brand/copy";
import styles from "../immersive.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

export function FinaleChapter() {
  const reduced = useHydratedReducedMotion();

  return (
    <section id="finale" className={styles.sectionShort} style={{ padding: 0 }}>
      <div className={styles.finaleSplit}>
        <div className={`${styles.finalePane} ${styles.finaleShopper}`}>
          <div>
            <p className={styles.eyebrow} style={{ color: "var(--lavender-deep)" }}>For shoppers</p>
            <h2 className={`${styles.display} ${styles.displayM}`} style={{ marginTop: "0.8rem", color: "var(--ink)" }}>
              {STORY.finale.shopperTitle}
            </h2>
            <p className={styles.bodyL} style={{ marginTop: "0.9rem", color: "var(--ink-soft)" }}>
              {STORY.finale.shopperBody}
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap", justifyContent: "flex-start" }}>
            <motion.div className={styles.finaleArt} initial={reduced ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 0.7, ease: EASE }} style={{ width: "clamp(150px, 26vw, 250px)" }}>
              <Mira size={240} pose="waving" />
            </motion.div>
            <Link href="/register?role=buyer" className={`${styles.btn} ${styles.btnOnDark}`} style={{ marginBottom: "1.5rem" }}>
              {STORY.finale.shopperCta}
            </Link>
          </div>
          <span data-thread="finale-shopper" data-thread-color="#5A43B8" className={styles.threadAnchor} style={{ left: "30%", top: "40%" }} />
        </div>

        <div className={`${styles.finalePane} ${styles.finaleMerchant}`}>
          <div>
            <p className={styles.eyebrow} style={{ color: "var(--butter-deep)" }}>For businesses</p>
            <h2 className={`${styles.display} ${styles.displayM}`} style={{ marginTop: "0.8rem", color: "var(--ink)" }}>
              {STORY.finale.merchantTitle}
            </h2>
            <p className={styles.bodyL} style={{ marginTop: "0.9rem", color: "#3A310A" }}>
              {STORY.finale.merchantBody}
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap", justifyContent: "flex-start" }}>
            <Link href="/register?role=merchant" className={`${styles.btn} ${styles.btnOnButter}`} style={{ marginBottom: "1.5rem" }}>
              {STORY.finale.merchantCta}
            </Link>
            <motion.div className={styles.finaleArt} initial={reduced ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 0.7, delay: reduced ? 0 : 0.1, ease: EASE }} style={{ width: "clamp(150px, 26vw, 250px)" }}>
              <Dev size={240} pose="waving" />
            </motion.div>
            <div className="hidden md:block" style={{ position: "absolute", right: "1.5rem", top: "1.5rem", width: 120, opacity: 0.75 }}>
              <Storefront size={120} />
            </div>
          </div>
          <span data-thread="finale-merchant" data-thread-color="#D9A91F" className={styles.threadAnchor} style={{ right: "30%", top: "40%", left: "auto" }} />
        </div>
      </div>

      {/* seam knot */}
      <div style={{ position: "relative", height: 0 }}>
        <div style={{ position: "absolute", left: "50%", top: "-4rem", transform: "translateX(-50%)", zIndex: 30 }}>
          <div className={styles.receiptStamp} style={{ color: "var(--ink)", width: "6.4rem", height: "6.4rem", background: "var(--paper-light)" }}>
            <span style={{ display: "block", fontSize: "0.55rem" }}>MERCANT</span>
            <span style={{ display: "block", fontSize: "0.55rem" }}>THREAD</span>
          </div>
        </div>
        <span data-thread="finale-seal" data-thread-color="#15151D" className={styles.threadAnchor} style={{ left: "50%", top: "-2rem" }} />
      </div>
    </section>
  );
}
