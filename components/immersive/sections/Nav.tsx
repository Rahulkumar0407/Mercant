"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { STORY } from "../brand/copy";
import styles from "../immersive.module.css";

export function ImmersiveNav() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={styles.navPill}>
        <a href="#top" className={styles.display} style={{ fontSize: "1.35rem", color: "var(--ink)", textDecoration: "none", fontStyle: "italic" }}>
          mercant
        </a>
        <nav className={styles.navLinks} aria-label="Primary">
          {STORY.nav.map((n) => (
            <a key={n.label} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Link href="/login" className={styles.navCta} style={{ background: "transparent", color: "var(--ink)", border: "1.5px solid var(--rule-strong)" }}>
            Sign in
          </Link>
          <Link href="/register" className={styles.navCta}>
            Get started
          </Link>
          <button
            type="button"
            className={styles.navMenuBtn}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="immersive-mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>
      {open && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          style={{ position: "fixed", inset: 0, zIndex: 57, background: "rgba(21,21,29,0.12)", border: 0, backdropFilter: "blur(2px)" }}
        />
      )}
      {open && (
        <div id="immersive-mobile-menu" className={styles.mobileMenu}>
          {STORY.nav.map((n) => (
            <a key={n.label} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
          <div style={{ display: "flex", gap: "0.75rem", paddingTop: "0.75rem", flexWrap: "wrap" }}>
            <Link href="/login" onClick={() => setOpen(false)} className={`${styles.btn} ${styles.btnSecondary}`} style={{ minHeight: "2.6rem", padding: "0.55rem 1rem" }}>
              Sign in
            </Link>
            <Link href="/register" onClick={() => setOpen(false)} className={`${styles.btn} ${styles.btnPrimary}`} style={{ minHeight: "2.6rem", padding: "0.55rem 1rem", color: "#FAF6EE" }}>
              Get started
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
