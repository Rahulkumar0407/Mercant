"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PRODUCTS, formatPaise } from "@/lib/data/products";
import { ArrowRight, RotateCcw, ShieldCheck } from "lucide-react";


const STAGES = [
  { id: "intent", label: "01 · Intent", title: "Buyer intent appears.", copy: "A buyer asks for a pour-over setup within a budget. The system starts from a goal, not a preselected cart." },
  { id: "discovery", label: "02 · Discover", title: "Products are discovered.", copy: "Kindred’s catalog is the shared reference. The agent brings back products that fit the request." },
  { id: "recommendation", label: "03 · Recommend", title: "Merchant agent shapes the bundle.", copy: "The merchant-side agent recommends a complete setup and can suggest complementary essentials." },
  { id: "evaluation", label: "04 · Evaluate", title: "Buyer agent checks the bundle.", copy: "Price, stock, category, and budget are checked before the transaction can proceed." },
  { id: "gate", label: "05 · Gate", title: "Policy Gate checks authority.", copy: "Mercant’s deterministic gate checks mandate, price source, margin, caps, and velocity." },
  { id: "outcome", label: "06 · Outcome", title: "Approved quote preview.", copy: "The flow ends with a quote preview. No live payment or server-side transaction is created here." },
] as const;

type StageId = (typeof STAGES)[number]["id"];

function Nav() {
  return (
    <header className="d-nav">
      <Link href="/" className="d-wordmark" aria-label="Mercant home"><span>d</span>mercant</Link>
      <nav aria-label="Mercant navigation" className="d-links">
        <Link href="/products">Product</Link>
        <Link href="/chat">Merchant agent</Link>
        <Link href="/login">Sign in</Link>
      </nav>
      <div className="d-nav-actions"><Link href="/register" className="d-cta d-cta-primary">Explore Mercant</Link><Link href="/prototype/d" className="d-cta d-cta-secondary">Watch how it works</Link></div>
    </header>
  );
}

function PrototypeD() {
  const reduce = useReducedMotion();
  const [stage, setStage] = React.useState<StageId>("intent");
  const [playing, setPlaying] = React.useState(true);
  const [budget, setBudget] = React.useState(25000);
  const stageIndex = STAGES.findIndex((s) => s.id === stage);
  const current = STAGES[stageIndex];
  const showRecommendation = stageIndex >= 2;
  const showEvaluation = stageIndex >= 3;
  const showGate = stageIndex >= 4;
  const showOutcome = stageIndex >= 5;

  React.useEffect(() => {
    if (!playing || reduce) return;
    const timer = window.setTimeout(() => {
      const next = Math.min(STAGES.length - 1, stageIndex + 1);
      setStage(STAGES[next].id);
      if (next === STAGES.length - 1) setPlaying(false);
    }, stageIndex === 0 ? 1300 : 1550);
    return () => window.clearTimeout(timer);
  }, [playing, reduce, stageIndex]);

  return (
    <main className="proto proto-d">
      <Nav />
      <section className="d-hero">
        <div className="d-copy">
          <div className="d-kicker">Mercant · Commerce beyond the click</div>
          <h1><span>Sell smarter.</span><span>Buy autonomously.</span></h1>
          <p>AI agents that grow merchant revenue and turn buyer intent into trusted transactions.</p>
          <div className="d-actions">
            <Link href="/register" className="d-button d-button-primary">Explore Mercant <ArrowRight size={16} /></Link>
            <Link href="/prototype/d" className="d-button d-button-secondary">Watch how it works</Link>
          </div>
          <div className="d-quiet-proof"><span>Two intelligent agents</span><span>One Policy Gate</span><span>Prototype simulation · No real money</span></div>
        </div>

        <div className="d-scene" role="group" aria-label="Interactive commerce sequence">
          <div className="d-scene-head">
            <div><span className="d-scene-label">LIVE COMMERCE SEQUENCE</span><strong>{current.title}</strong></div>
            <div className="d-scene-controls">
              <button type="button" onClick={() => setPlaying((v) => !v)} aria-pressed={playing}>{playing ? "Pause" : "Play"}</button>
              <button type="button" onClick={() => { setStage("intent"); setPlaying(true); }}><RotateCcw size={14} /> Replay</button>
            </div>
          </div>
          <div className="d-stage-track">
            {STAGES.map((item, index) => (
              <button key={item.id} type="button" onClick={() => { setStage(item.id); setPlaying(false); }} className={`d-stage-marker ${index <= stageIndex ? "done" : ""} ${item.id === stage ? "active" : ""}`} aria-current={item.id === stage ? "step" : undefined}>
                <span>{String(index + 1).padStart(2, "0")}</span><small>{item.label.replace(/^\d+\s*·\s*/, "")}</small>
              </button>
            ))}
          </div>
          <div className="d-stage-body">
            <AnimatePresence mode="wait">
              <motion.div key={stage} className="d-stage-copy" initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -10 }} transition={{ duration: reduce ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}>
                <p>{current.copy}</p>
                <div className="d-stage-meta">
                  <span><b>Buyer budget</b> ₹{budget.toLocaleString("en-IN")}</span>
                  <span><b>Merchant</b> Kindred Coffee Supply</span>
                  <span><b>State</b> {showOutcome ? "Illustrative quote preview" : "Simulation in progress"}</span>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="d-scene-canvas">
              <div className="d-layer d-layer-intent">
                <div className="d-panel d-panel-buyer">
                  <div className="d-panel-head"><span>Buyer agent</span><span>{showOutcome ? "Complete" : "Active"}</span></div>
                  <div className="d-chat-line">“Find a pour-over setup under ₹{budget.toLocaleString("en-IN")}.”</div>
                  <div className="d-chat-line d-chat-line-agent">I found a V60 dripper, gooseneck kettle, and filters.</div>
                  {showEvaluation && <div className="d-evaluation"><span><CheckIcon /> Budget fits</span><span><CheckIcon /> In stock</span><span><CheckIcon /> Merchant rules checked</span></div>}
                </div>
                <div className="d-connector" aria-hidden="true"><span className="d-connector-dot" /></div>
                <div className="d-panel d-panel-merchant">
                  <div className="d-panel-head"><span>Merchant agent</span><span>{showRecommendation ? "Recommending" : "Waiting"}</span></div>
                  <div className="d-product-row">{[0, 1, 2].map((i) => {
                    const p = (i === 0 ? "v60-dripper-02" : i === 1 ? "gooseneck-kettle-stagg" : "paper-filters-v60-100");
                    const prod = PRODUCTS.find((x) => x.slug === p)!;
                    return <div key={p} className={`d-product-card ${showRecommendation && i < 2 ? "selected" : ""}`}><img src={prod.image === "/prototype/coffee-pour.jpg" ? "/prototype/coffee-equipment.jpg" : prod.image} alt={prod.name} /><span>{prod.name}</span><small>{formatPaise(prod.pricePaise)}</small></div>;
                  })}</div>
                  {showRecommendation && <div className="d-agent-note">Recommended: V60 Dripper + Gooseneck Kettle + filters. Bundle fits the buyer budget.</div>}
                </div>
              </div>
              <div className={`d-layer d-layer-gate ${showGate ? "is-visible" : ""}`}>
                <div className="d-gate-card">
                  <div className="d-gate-head"><ShieldCheck size={18} /><span>Policy Gate</span><small>Deterministic · illustrative</small></div>
                  <div className="d-gate-rules">
                    <span className={showGate ? "pass" : ""}>Mandate validity</span>
                    <span className={showGate ? "pass" : ""}>Category whitelist</span>
                    <span className={showGate ? "pass" : ""}>Price source of truth</span>
                    <span className={showGate ? "pass" : ""}>Margin floor</span>
                    <span className={showGate ? "pass" : ""}>Per-order cap</span>
                    <span className={showGate ? "pass" : ""}>Rolling daily cap</span>
                    <span className={showGate ? "pass" : ""}>Velocity</span>
                  </div>
                  <div className="d-gate-result">{showGate ? "Illustrative checks passed" : "Waiting for proposal"}</div>
                </div>
              </div>
              <div className={`d-layer d-layer-outcome ${showOutcome ? "is-visible" : ""}`}>
                <div className="d-outcome-card">
                  <span className="d-outcome-kicker">Quote preview</span>
                  <strong>₹6,897</strong>
                  <p>V60 Dripper 02 + Gooseneck Kettle — Stagg + V60 Paper Filters. No server quote or payment created.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="d-footnote"><span>Mercant</span><span>Two intelligent agents. One trusted commerce platform.</span><span>Prototype simulation · No real money</span></div>
    </main>
  );
}

function CheckIcon() {
  return <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5" /></svg>;
}



export function HeroPrototypes({ variant }: { variant: "a" | "b" | "c" | "d" }) {
  return <div className="p-8 text-center">Prototype {variant} (placeholder)</div>;
}
