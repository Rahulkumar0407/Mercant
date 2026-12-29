"use client";

import { useState } from "react";
import { HeroExchangeArt, JourneyStageArt, TrustGlyph } from "./MercantArt";
import styles from "./mercant-mindmarket.module.css";

const NAV_LINKS = [
  { label: "For business", href: "#business" },
  { label: "For shoppers", href: "#shoppers" },
  { label: "How it works", href: "#journey" },
  { label: "Trust", href: "#trust" },
];

export function MercantMindMarketPage() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    "Someone describes what they need.",
    "Mercant finds relevant products.",
    "A business assembles a suitable offer.",
    "The shopper's spending rules are checked.",
    "An approved purchase can proceed.",
    "The outcome is recorded.",
  ];

  const trustItems = [
    { title: "You decide what can be purchased.", desc: "Set spending limits, categories, and expiry. Mercant never exceeds them." },
    { title: "Mercant checks the rules before proceeding.", desc: "Every proposal is evaluated by the Policy Gate before payment." },
    { title: "You can review what happened.", desc: "A signed receipt records every action for audit." },
  ];

  return (
    <div className={styles.page}>
      {/* Navigation */}
      <nav className={styles.navDesktop} aria-label="Primary">
        <div className={styles.navGroup}>
          <div className={styles.navBar}>
            <a href="#top" className={styles.brand}>
              <span className={styles.brandBadge} />
              <span className={styles.brandName}>Mercant</span>
            </a>
            <div className={styles.navLinks}>
              {NAV_LINKS.map((l) => (
                <a key={l.label} href={l.href} className={styles.navLink}>
                  {l.label}
                </a>
              ))}
            </div>
            <a href="#business" className={styles.ctaIsland}>
              <span className={styles.ctaIslandIcon} />
              Let&apos;s talk
            </a>
          </div>
        </div>
      </nav>

      <nav className={styles.navMobile} aria-label="Primary mobile">
        <div className={styles.navMobileBar}>
          <a href="#top" className={styles.brand}>
            <span className={styles.brandBadge} />
            <span className={styles.brandName}>Mercant</span>
          </a>
          <div className={styles.navMobileRight}>
            <a href="#business" className={styles.mobileCta}>
              Let&apos;s talk
            </a>
            <button type="button" className={styles.mobileBurger} aria-label="Open menu">
              ☰
            </button>
          </div>
        </div>
      </nav>

      {/* 01 Hero */}
      <section className={styles.hero} id="top">
        <div className={styles.container}>
          <div className={styles.heroInner}>
            <h1 className={styles.heroTitle}>
              Shopping, with a little{" "}
              <span className={styles.heroHighlight}>more intelligence.</span>
            </h1>
            <p className={styles.heroSub}>
              Mercant helps businesses sell and shoppers buy using AI — within the rules you set.
            </p>
            <div className={styles.heroActions}>
              <a href="#business" className={styles.btnPrimary}>
                For business
              </a>
              <a href="#shoppers" className={styles.btnSecondary}>
                For shoppers
              </a>
            </div>
          </div>
          <div className={styles.heroArtStage}>
            <HeroExchangeArt />
          </div>
        </div>
      </section>

      {/* 02 Intro */}
      <section className={styles.introChapter} id="intro">
        <div className={styles.container}>
          <div className={styles.introGrid}>
            <h2 className={styles.introHeading}>
              Online shopping is messy. Mercant brings it together.
            </h2>
            <p className={styles.introBody}>
              Too many tabs, too many comparisons, too many choices. Mercant turns a scattered search into one clear request — and an answer you can trust.
            </p>
          </div>
          <div className={styles.introContrastRow}>
            <div className={styles.contrastBox}>
              <span className={styles.contrastLabel}>Without Mercant</span>
              <p className={styles.contrastText}>
                Scattered searches, guesswork, and purchases that drift past your budget.
              </p>
            </div>
            <div className={`${styles.contrastBox} ${styles.contrastBoxHighlight}`}>
              <span className={styles.contrastLabel}>With Mercant</span>
              <p className={styles.contrastText}>
                One request, a matched offer, rules checked, and a clear record of what happened.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 03 Journey */}
      <section className={styles.journeyChapter} id="journey">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionKicker}>How it works</span>
            <h2 className={styles.sectionTitle}>One connected Mercant story.</h2>
            <p className={styles.sectionLead}>
              Watch a single request move from need to a recorded, approved purchase.
            </p>
          </div>
          <div className={styles.journeyLayout}>
            <div className={styles.journeyStickyCol}>
              <JourneyStageArt activeStep={activeStep} />
            </div>
            <div className={styles.journeyStepsCol}>
              {steps.map((step, i) => (
                <button
                  key={step}
                  type="button"
                  className={`${styles.stepItem} ${i === activeStep ? styles.stepItemActive : ""}`}
                  onClick={() => setActiveStep(i)}
                >
                  <span className={styles.stepIndex}>0{i + 1}</span>
                  <h3 className={styles.stepHeading}>{step}</h3>
                  <p className={styles.stepBody}>
                    {i === 0 && "Plain words, no filters or forms."}
                    {i === 1 && "Matched against the live catalogue."}
                    {i === 2 && "Brewer, filters, and roast paired together."}
                    {i === 3 && "Budget, category, price, and expiry verified."}
                    {i === 4 && "Test-mode checkout authorized via Razorpay."}
                    {i === 5 && "A tamper-evident receipt appended to history."}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04 Business */}
      <section className={styles.businessChapter} id="business">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionKicker}>For business</span>
            <h2 className={styles.sectionTitle}>
              One customer request becomes a better offer.
            </h2>
            <p className={styles.sectionLead}>
              Mercant&apos;s AI sales assistant understands intent, recommends relevant products, and protects your margins.
            </p>
          </div>
          <div className={styles.demoShell}>
            <div className={styles.demoTopRow}>
              <span className={styles.demoLabelPill}>Illustrative catalog preview</span>
            </div>
            <div className={styles.demoRequestBubble}>
              <span className={styles.demoEyebrow}>Customer request</span>
              <p className={styles.demoRequestText}>
                &ldquo;I need an easy pour-over starter kit under ₹3,000.&rdquo;
              </p>
            </div>
            <div className={styles.demoGrid}>
              <div className={styles.demoItemsCol}>
                <div className={styles.demoProductRow}>
                  <div className={styles.demoProductBase}>
                    <div className={styles.demoProductInfo}>
                      <span className={styles.demoProductName}>Ceramic Dripper</span>
                      <span className={styles.demoProductMeta}>₹1,899 · In stock</span>
                    </div>
                  </div>
                  <span className={styles.demoProductRole}>Primary match</span>
                </div>
                <div className={styles.demoProductRow}>
                  <div className={styles.demoProductBase}>
                    <div className={styles.demoProductInfo}>
                      <span className={styles.demoProductName}>Paper Filters (100)</span>
                      <span className={styles.demoProductMeta}>₹499 · Matched add-on</span>
                    </div>
                  </div>
                  <span className={styles.demoProductRole}>Add-on</span>
                </div>
              </div>
              <div className={styles.demoSummaryCard}>
                <div className={styles.demoSummaryLine}>
                  <span>Order total</span>
                  <strong>₹2,398</strong>
                </div>
                <div className={styles.demoSummaryLine}>
                  <span>Estimated margin</span>
                  <strong>52%</strong>
                </div>
                <div className={styles.demoSummaryLine}>
                  <span>Profit floor</span>
                  <strong className={styles.statusGood}>All items clear</strong>
                </div>
                <p className={styles.demoNote}>
                  Pairs the brewer with exact-fit filters so the customer gets a complete setup in one checkout.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 Shopper */}
      <section className={styles.shopperChapter} id="shoppers">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionKicker}>For shoppers</span>
            <h2 className={styles.sectionTitle}>Buy within your own rules.</h2>
            <p className={styles.sectionLead}>
              Set a spending limit. Mercant checks the rules before anything is purchased.
            </p>
          </div>
          <div className={styles.demoShell}>
            <div className={styles.demoRequestBubble}>
              <span className={styles.demoEyebrow}>Shopper rule</span>
              <p className={styles.demoRequestText}>
                &ldquo;Keep my coffee setup under ₹3,500.&rdquo;
              </p>
            </div>
            <div className={styles.shopperControlPanel}>
              <div className={styles.sliderHeader}>
                <span className={styles.sliderValue}>Limit: ₹3,500</span>
              </div>
              <input
                type="range"
                min={1000}
                max={5000}
                step={100}
                defaultValue={3500}
                className={styles.budgetSlider}
                aria-label="Spending limit"
              />
              <div className={styles.sliderScale}>
                <span>₹1,000</span>
                <span>₹5,000</span>
              </div>
            </div>
            <div className={styles.verdictCard}>
              <div className={styles.verdictApproved}>
                <span className={styles.verdictStamp}>Approved</span>
                <p className={styles.verdictReason}>
                  Total ₹2,398 is within the ₹3,500 limit. Rules checked before purchase.
                </p>
                <div className={styles.verdictFoot}>
                  <span>Policy Gate · test mode</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 Trust */}
      <section className={styles.trustChapter} id="trust">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionKicker}>Trust</span>
            <h2 className={styles.sectionTitle}>You decide. Mercant checks. You review.</h2>
            <p className={styles.sectionLead}>Three simple ideas behind every transaction.</p>
          </div>
          <div className={styles.trustGrid}>
            {trustItems.map((t, i) => (
              <div key={t.title} className={styles.trustCard}>
                <div className={styles.trustCardTop}>
                  <TrustGlyph index={i} />
                </div>
                <h3 className={styles.trustCardTitle}>{t.title}</h3>
                <p className={styles.trustCardDesc}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 Closing */}
      <footer className={styles.footer} id="closing">
        <div className={styles.container}>
          <div className={styles.footerTop}>
            <div>
              <h2 className={styles.footerHeading}>Start selling smarter. Start buying safer.</h2>
              <p className={styles.footerSub}>
                Mercant connects businesses and shoppers through a trusted transaction system.
              </p>
              <div className={styles.footerCtas}>
                <a href="#business" className={styles.btnPrimary}>
                  For business
                </a>
                <a href="#shoppers" className={styles.btnSecondary}>
                  For shoppers
                </a>
              </div>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <span>© 2026 Mercant</span>
            <span>Test mode only — no real money moves.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
