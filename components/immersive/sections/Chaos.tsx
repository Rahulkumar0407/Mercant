"use client";

import * as React from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ChaosIcon, Squiggle } from "../artwork";
import { STORY } from "../brand/copy";
import styles from "../immersive.module.css";
import { useHydratedReducedMotion } from "../motion/useHydratedReducedMotion";

const TASKS = [
  { label: "Search", icon: "search" as const, pos: { left: "8%", top: "16%" }, offset: { x: 40, y: 30 } },
  { label: "Compare", icon: "compare" as const, pos: { left: "min(62%, 210px)", top: "10%" }, offset: { x: -60, y: 40 } },
  { label: "Check prices", icon: "price" as const, pos: { left: "6%", top: "46%" }, offset: { x: 50, y: -40 } },
  { label: "Add to cart", icon: "cart" as const, pos: { left: "min(66%, 225px)", top: "50%" }, offset: { x: -50, y: -30 } },
  { label: "Checkout", icon: "card" as const, pos: { left: "40%", top: "6%" }, offset: { x: 0, y: 60 } },
];

function ChaosChip({ task, index, progress }: { task: typeof TASKS[number]; index: number; progress: MotionValue<number> }) {
  const x = useTransform(progress, [0, 1], [0, task.offset.x]);
  const y = useTransform(progress, [0, 1], [0, task.offset.y]);
  const rot = useTransform(progress, [0, 1], [index % 2 === 0 ? -3 : 4, 0]);
  const scale = useTransform(progress, [0, 1], [1, 0.72]);
  const opacity = useTransform(progress, [0, 1], [1, 0.35]);
  return (
    <motion.div
      className={styles.chaosChip}
      style={{ left: task.pos.left, top: task.pos.top, x, y, rotate: rot, scale, opacity }}
    >
      <ChaosIcon kind={task.icon} size={18} />
      {task.label}
    </motion.div>
  );
}

export function ChaosChapter() {
  const reduced = useHydratedReducedMotion();
  const ref = React.useRef<HTMLElement | null>(null);
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start 80%", "end 30%"],
  });
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const chipProgress = useTransform(progress, [0, 0.65], [0, 1]);
  const askScale = useTransform(progress, [0.45, 0.75], [0.88, 1]);
  const askOpacity = useTransform(progress, [0.45, 0.75], [0.35, 1]);
  const askY = useTransform(progress, [0.45, 0.75], [18, 0]);
  const scribbleOpacity = useTransform(progress, [0, 0.4], [0.7, 0]);
  const cleanLength = useTransform(progress, [0.35, 0.85], [0, 1]);

  return (
    <section id="chaos" ref={ref} className={`${styles.section} ${styles.surfacePaperDeep} ${styles.chaosSection}`}>
      <div className={styles.container}>
        <div style={{ maxWidth: "44rem" }}>
          <p className={styles.eyebrow}>{STORY.chaos.eyebrow}</p>
          <h2 className={`${styles.display} ${styles.displayM}`} style={{ marginTop: "0.8rem" }}>
            {STORY.chaos.title}
          </h2>
          <p className={styles.bodyL} style={{ marginTop: "1rem" }}>
            {STORY.chaos.body}
          </p>
        </div>

        <div
          ref={stageRef}
          className={styles.chaosStage}
          style={{ marginTop: "2.5rem", position: "sticky", top: "6.5rem", height: "min(70vh, 560px)" }}
        >
          <span className="mrc-float-slow" style={{ position: "absolute", left: "6%", top: "4%", width: 120, height: 40, opacity: 0.5, display: "inline-block" }}>
            <Squiggle width={120} />
          </span>

          {/* messy scribble */}
          <svg className={styles.scribble} viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true">
            <motion.path
              d="M 120 120 C 300 40, 420 260, 260 320 S 80 500, 220 440 C 400 360, 620 120, 760 200 S 900 420, 820 480"
              fill="none"
              stroke="var(--coral)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="6 10"
              style={{ opacity: reduced ? 0 : scribbleOpacity }}
            />
          </svg>

          {reduced ? (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", justifyContent: "center", alignItems: "center", height: "100%" }}>
              {TASKS.map((t) => (
                <span key={t.label} className={styles.chaosChip}>
                  <ChaosIcon kind={t.icon} size={18} />
                  {t.label}
                </span>
              ))}
            </div>
          ) : (
            TASKS.map((t, i) => (
              <ChaosChip key={t.label} task={t} index={i} progress={chipProgress} />
            ))
          )}

          {/* clean ask */}
          <motion.div
            className={styles.askBubble}
            style={{
              position: "absolute",
              left: "50%",
              bottom: "12%",
              x: "-50%",
              scale: reduced ? 1 : askScale,
              opacity: reduced ? 1 : askOpacity,
              y: reduced ? 0 : askY,
            }}
          >
            <p className={styles.display} style={{ fontSize: "clamp(1.3rem, 3vw, 1.9rem)", lineHeight: 1.05 }}>
              “{STORY.chaos.ask}”
            </p>
            <p className={styles.mono} style={{ marginTop: "0.6rem", color: "var(--green)" }}>
              {STORY.chaos.result}
            </p>
            <span data-thread="chaos-ask" data-thread-color="#3559E0" className={styles.threadAnchor} style={{ left: "50%", top: "50%" }} />
          </motion.div>

          {/* clean ribbon line */}
          <svg style={{ position: "absolute", left: "12%", right: "12%", bottom: "6%", height: 40, width: "76%", pointerEvents: "none" }} viewBox="0 0 760 40" aria-hidden="true">
            <motion.path
              d="M 20 20 C 200 4, 560 36, 740 20"
              fill="none"
              stroke="var(--green)"
              strokeWidth="3"
              strokeLinecap="round"
              style={{ pathLength: reduced ? 1 : cleanLength }}
            />
          </svg>

          <span data-thread="chaos-exit" data-thread-color="#5A43B8" className={styles.threadAnchor} style={{ left: "50%", bottom: "2%" }} />
        </div>
      </div>
    </section>
  );
}
