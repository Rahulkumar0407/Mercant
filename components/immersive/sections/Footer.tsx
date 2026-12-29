"use client";

import Link from "next/link";
import { STORY } from "../brand/copy";
import styles from "../immersive.module.css";

export function ImmersiveFooter() {
  return (
    <footer className={styles.footerStrip}>
      <div className={styles.container} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
          <span className={styles.display} style={{ fontSize: "1.35rem", fontStyle: "italic", color: "var(--ink)" }}>
            mercant
          </span>
          <span className={styles.body} style={{ fontSize: "0.9rem" }}>
            {STORY.footer.line}
          </span>
        </div>
        <nav aria-label="Footer" style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
          <Link href="/products">Demo store</Link>
          <Link href="/chat">Store assistant</Link>
          <Link href="/agent-activity">Buyer activity</Link>
          <Link href="/dashboard">Merchant dashboard</Link>
        </nav>
        <p className={styles.mono} style={{ color: "var(--ink-muted)" }}>
          {STORY.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
