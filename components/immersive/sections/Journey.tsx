"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { useHydratedReducedMotion } from "../motion/useHydratedReducedMotion";
import { MessageObject, BagObject, GateObject, Receipt } from "../artwork";
import { STORY } from "../brand/copy";
import styles from "../immersive.module.css";

const EASE = [0.22, 1, 0.36, 1] as const;

const OBJECTS = [
  <MessageObject key="m" size={150} />,
  <BagObject key="b" size={150} />,
  <GateObject key="g" size={150} status="checked" />,
  <Receipt key="r" width={170} lines={[{ label: "DESK LAMP", value: "₹2,499" }, { label: "LAPTOP STAND", value: "₹1,999" }, { label: "TOTAL", value: "₹4,498" }]} stamp="APPROVED" />,
];

export function JourneyChapter() {
  const reduced = useHydratedReducedMotion();
  const [active, setActive] = React.useState(0);
  const stepRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  React.useEffect(() => {
    const els = stepRefs.current.filter(Boolean) as HTMLButtonElement[];
    if (els.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = els.indexOf(e.target as HTMLButtonElement);
            if (idx >= 0) setActive(idx);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0.1 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const scrollToStep = (idx: number) => {
    setActive(idx);
    stepRefs.current[idx]?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
  };

  return (
    <section id="journey" className={`${styles.section} ${styles.surfaceMintSoft}`}>
      <div className={styles.container}>
        <div style={{ maxWidth: "40rem" }}>
          <p className={styles.eyebrow}>{STORY.journey.eyebrow}</p>
          <h2 className={`${styles.display} ${styles.displayM}`} style={{ marginTop: "0.8rem" }}>
            {STORY.journey.title}
          </h2>
          <p className={styles.bodyL} style={{ marginTop: "1rem" }}>
            {STORY.journey.body}
          </p>
        </div>

        <div className={styles.journeyGrid} style={{ marginTop: "2.5rem" }}>
          <div className={`${styles.journeyStage} hidden md:block`}>
            <svg viewBox="0 0 320 520" width="100%" height="100%" aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
              {/* base path */}
              <path d="M 90 60 C 230 60, 230 170, 90 170 C 90 280, 230 280, 230 390 C 230 470, 90 470, 90 500" fill="none" stroke="var(--rule-strong)" strokeWidth="4" strokeLinecap="round" />
              <motion.path
                d="M 90 60 C 230 60, 230 170, 90 170 C 90 280, 230 280, 230 390 C 230 470, 90 470, 90 500"
                fill="none"
                stroke="var(--green)"
                strokeWidth="4"
                strokeLinecap="round"
                animate={{ pathLength: (active + 1) / 4 }}
                transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
              />
              {[0, 1, 2, 3].map((i) => {
                const y = 60 + i * 145;
                const x = i % 2 === 0 ? 90 : 230;
                const done = i <= active;
                return (
                  <g key={i}>
                    <circle cx={x} cy={y} r={13} fill={done ? "var(--green)" : "var(--paper)"} stroke={done ? "var(--green)" : "var(--ink-muted)"} strokeWidth="2.5" />
                    <text x={x} y={y + 4} textAnchor="middle" fontFamily="var(--font-geist-mono)" fontSize="9" fontWeight="700" fill={done ? "var(--paper)" : "var(--ink-muted)"}>
                      0{i + 1}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div className={styles.journeyObject}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={reduced ? false : { opacity: 0, scale: 0.9, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, scale: 0.9, y: -12 }}
                  transition={{ duration: reduced ? 0 : 0.35, ease: EASE }}
                >
                  {OBJECTS[active]}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className={styles.journeyStepList}>
            {STORY.journey.steps.map((step, i) => (
              <button
                key={step.title}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                type="button"
                className={`${styles.journeyStep} ${i === active ? styles.journeyStepActive : ""}`}
                style={{ textAlign: "left" }}
                onClick={() => scrollToStep(i)}
                aria-current={i === active ? "step" : undefined}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
                  <span className={styles.mono} style={{ color: i === active ? "var(--ink)" : "var(--ink-muted)" }}>
                    0{i + 1} · {step.badge}
                  </span>
                </div>
                <h3 style={{ marginTop: "0.5rem" }}>{step.title}</h3>
                <p className={styles.body} style={{ marginTop: "0.4rem" }}>
                  {step.note}
                </p>
                <div className="md:hidden" style={{ marginTop: "0.8rem" }}>
                  {OBJECTS[i]}
                </div>
              </button>
            ))}
          </div>
        </div>

        <span data-thread="journey-top" data-thread-color="#157A56" className={styles.threadAnchor} style={{ left: "50%", top: "12%" }} />
        <span data-thread="journey-exit" data-thread-color="#16834B" className={styles.threadAnchor} style={{ left: "50%", bottom: "2%" }} />
      </div>
    </section>
  );
}
