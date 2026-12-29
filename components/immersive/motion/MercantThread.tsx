"use client";

import * as React from "react";
import { animate, motion, useMotionValue, useScroll } from "motion/react";
import { useHydratedReducedMotion } from "./useHydratedReducedMotion";

export type ThreadColor = string;

type Point = { x: number; y: number; color: string };

function bumpPath(points: Point[]): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const mx = (a.x + b.x) / 2;
    d += ` C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
  }
  return d;
}

function distance(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export function MercantThread({
  rootRef,
  className,
}: {
  rootRef: React.RefObject<HTMLElement | null>;
  className?: string;
}) {
  const reduced = useHydratedReducedMotion();
  const { scrollY } = useScroll();
  const progress = useMotionValue(reduced ? 1 : 0);
  const pathRef = React.useRef<SVGPathElement | null>(null);
  const beadRef = React.useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = React.useState(false);
  const [size, setSize] = React.useState({ width: 0, height: 0 });
  const [points, setPoints] = React.useState<Point[]>([]);

  const measure = React.useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    const rootRect = root.getBoundingClientRect();
    const anchors = [...root.querySelectorAll<HTMLElement>("[data-thread]")].filter((el) => {
      const rect = el.getBoundingClientRect();
      return rect.width > 0 || rect.height > 0;
    });
    const mapped: Point[] = anchors
      .map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          x: rect.left + rect.width / 2 - rootRect.left,
          y: rect.top + rect.height / 2 - rootRect.top,
          color: el.dataset.threadColor || "",
        };
      })
      .sort((a, b) => a.y - b.y || a.x - b.x);

    const palette = [
      "#3559E0",
      "#3559E0",
      "#EF6548",
      "#EF6548",
      "#D9A91F",
      "#5A43B8",
      "#157A56",
      "#16834B",
      "#F8D66D",
    ];
    mapped.forEach((p, i) => {
      if (!p.color) p.color = palette[Math.min(i, palette.length - 1)];
    });

    setPoints(mapped);
    setSize({ width: rootRect.width, height: rootRect.height });
    setReady(mapped.length > 1);
  }, [rootRef]);

  React.useEffect(() => {
    measure();
    const root = rootRef.current;
    if (!root) return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(root);
    const fontsReady = (document as Document & { fonts?: { ready: Promise<unknown> } }).fonts?.ready;
    fontsReady?.then(() => measure()).catch(() => {});
    const timer = window.setTimeout(measure, 250);
    return () => {
      ro.disconnect();
      window.clearTimeout(timer);
    };
  }, [measure, rootRef]);

  React.useEffect(() => {
    if (reduced) {
      progress.set(1);
      return;
    }
    const controls = animate(progress, 1, {
      duration: 1.5,
      ease: [0.22, 1, 0.36, 1],
      delay: 0.25,
    });
    return () => controls.stop();
  }, [progress, reduced]);

  React.useEffect(() => {
    if (reduced) return;
    const update = (scrollYValue: number) => {
      if (!ready || points.length < 2) return;
      const root = rootRef.current;
      if (!root) return;
      const rootRect = root.getBoundingClientRect();
      const targetY = scrollYValue + window.innerHeight * 0.62 - rootRect.top;
      let total = 0;
      const lengths: number[] = [0];
      for (let i = 0; i < points.length - 1; i++) {
        const len = distance(points[i], points[i + 1]);
        total += len;
        lengths.push(total);
      }
      if (total === 0) return;
      let idx = 0;
      while (idx < points.length - 2 && targetY > points[idx + 1].y) idx++;
      const a = points[idx];
      const b = points[Math.min(idx + 1, points.length - 1)];
      const span = Math.max(1, b.y - a.y);
      const local = Math.max(0, Math.min(1, (targetY - a.y) / span));
      const segLen = distance(a, b);
      const value = (lengths[idx] + segLen * local) / total;
      progress.set(Math.max(0, Math.min(1, value)));
    };

    const unsubscribe = scrollY.on("change", update);
    update(window.scrollY);
    return () => unsubscribe();
  }, [ready, points, progress, reduced, rootRef, scrollY]);

  React.useEffect(() => {
    if (!ready) return;
    const path = pathRef.current;
    const bead = beadRef.current;
    if (!path) return;
    const total = path.getTotalLength();
    const unsubscribe = progress.on("change", (value) => {
      if (!bead) return;
      const point = path.getPointAtLength(total * value);
      bead.style.transform = `translate(${point.x}px, ${point.y}px) translate(-50%, -50%)`;
    });
    const point = path.getPointAtLength(total * progress.get());
    if (bead) bead.style.transform = `translate(${point.x}px, ${point.y}px) translate(-50%, -50%)`;
    return () => unsubscribe();
  }, [ready, progress]);

  const d = React.useMemo(() => bumpPath(points), [points]);
  const gradientId = React.useId().replace(/:/g, "");

  if (!ready) return null;

  return (
    <div className={className} aria-hidden="true">
      <svg
        width={size.width}
        height={size.height}
        viewBox={`0 0 ${size.width} ${size.height}`}
        className="block"
        style={{ overflow: "visible", opacity: 0.72 }}
      >
        <defs>
          <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={size.height}>
            {points.map((p, i) => (
              <stop
                key={i}
                offset={`${Math.max(0, Math.min(100, (p.y / Math.max(1, size.height)) * 100))}%`}
                stopColor={p.color}
              />
            ))}
          </linearGradient>
        </defs>
        <path
          d={d}
          fill="none"
          stroke="rgba(21, 21, 29, 0.08)"
          strokeWidth={8.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <motion.path
          ref={pathRef}
          d={d}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={3.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ pathLength: progress }}
        />
      </svg>
      {!reduced && (
        <div ref={beadRef} className="threadBead" style={{ left: 0, top: 0 }} />
      )}
    </div>
  );
}
