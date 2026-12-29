"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  BrandSymbol,
  TimelineRibbonDesktop,
  TimelineRibbonMobile,
  TrustGlyph,
} from "./MercantEditorialArt";
import styles from "./landing.module.css";

const ShopperLimitDemo = dynamic(
  () => import("./MercantDemos").then((m) => m.ShopperLimitDemo),
  { ssr: false, loading: () => <div className={styles.demoPlaceholder} aria-hidden="true" /> },
);

const BusinessBundleDemo = dynamic(
  () => import("./MercantDemos").then((m) => m.BusinessBundleDemo),
  { ssr: false, loading: () => <div className={styles.demoPlaceholder} aria-hidden="true" /> },
);

const NAV_LINKS = [
  { label: "Story", href: "#chapter-one" },
  { label: "Try it", href: "#playground" },
  { label: "Trust", href: "#trust" },
  { label: "Catalog", href: "/products" },
];

function ArrowRight() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
      <path
        d="M4.5 10H15.5M11 5.5L15.5 10L11 14.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BurgerIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
      <path d="M3.5 7H16.5M3.5 13H16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function MercantLandingPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoMode, setDemoMode] = useState<"business" | "shopper">("shopper");
  const [navScrolled, setNavScrolled] = useState(false);

  /* MindMarket-grade continuous scroll choreography.
     - Initialized immediately via gsap.matchMedia() + gsap.context() (no idle pop).
     - Weighted ScrollTrigger scrubbing (scrub: 0.95–1.15) for fluid forward/reverse motion.
     - GPU-composited properties only (transform, clip-path, stroke-dashoffset).
     - opacity: 1 baseline guaranteed so content is never trapped invisible. */
  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 72);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !rootRef.current) {
      return () => window.removeEventListener("scroll", onScroll);
    }

    let cancelled = false;
    let revertFn: (() => void) | null = null;
    const onLoadRefresh: Array<() => void> = [];

    const initGsap = async () => {
      if (cancelled || !rootRef.current) return;
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !rootRef.current) return;

      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia(rootRef.current);

      /* Shared ribbon draw + hero entrance across all viewports */
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-enter-item", {
          y: 22,
          duration: 0.72,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform",
        });

        /* Live SVG Organic Ribbon Path Draw */
        gsap.utils.toArray<SVGPathElement>("[data-ribbon-draw]").forEach((pathEl) => {
          const len = pathEl.getTotalLength();
          gsap.set(pathEl, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(pathEl, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: "#timeline-sheet",
              start: "top 78%",
              end: "bottom 72%",
              scrub: 1.05,
            },
          });
        });

        /* Intro gentle buoyant settle */
        gsap.fromTo(
          "[data-scene='intro']",
          { y: 26, rotate: -1.6 },
          {
            y: -18,
            rotate: 1.2,
            ease: "none",
            scrollTrigger: { trigger: "#intro", start: "top 92%", end: "bottom 10%", scrub: 1.0 },
          },
        );

        /* Closing reunion crescendo */
        gsap.fromTo(
          "[data-closing-scene]",
          { y: 30, scale: 0.96 },
          {
            y: -12,
            scale: 1.03,
            ease: "none",
            scrollTrigger: { trigger: "footer", start: "top 92%", end: "bottom bottom", scrub: 1.0 },
          },
        );
      });

      /* Desktop (≥1024px): full cinematic multi-depth layer choreography */
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const heroTl = gsap.timeline({
          scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: 1.0 },
        });
        heroTl
          .to("[data-layer='hero-headline']", { y: -58, scale: 0.985, ease: "none" }, 0)
          .to("[data-layer='hero-scene']", { y: -32, scale: 1.055, transformOrigin: "50% 100%", ease: "none" }, 0);

        /* Ch.01 — Arcing paper airplane glide along flowing ribbon */
        const ch1Tl = gsap.timeline({
          scrollTrigger: { trigger: "#chapter-one", start: "top 92%", end: "bottom 14%", scrub: 1.05 },
        });
        ch1Tl
          .fromTo("[data-obj='ch1-shopper']", { y: 18 }, { y: -10, ease: "none" }, 0)
          .fromTo("[data-obj='ch1-ribbon']", { x: -24, scale: 0.94, transformOrigin: "20% 60%" }, { x: 22, scale: 1.04, ease: "none" }, 0)
          .fromTo(
            "[data-obj='ch1-airplane']",
            { x: -108, y: 46, rotate: -14, transformOrigin: "50% 50%" },
            {
              keyframes: [
                { x: -18, y: -10, rotate: -2, ease: "none" },
                { x: 74, y: -36, rotate: 8, ease: "none" },
              ],
            },
            0,
          );

        /* Ch.02 — Multi-depth bundle lift & convergence */
        const ch2Tl = gsap.timeline({
          scrollTrigger: { trigger: "#chapter-two", start: "top 92%", end: "bottom 14%", scrub: 1.05 },
        });
        ch2Tl
          .fromTo("[data-obj='ch2-carafe']", { y: 24, scale: 0.96, transformOrigin: "55% 65%" }, { y: -10, scale: 1.02, ease: "none" }, 0)
          .fromTo(
            "[data-obj='ch2-parcel']",
            { x: -58, y: 28, rotate: -7, transformOrigin: "22% 62%" },
            { x: 0, y: -4, rotate: 0, ease: "none" },
            0,
          );

        /* Ch.03 — Signature 7-Rule Policy Gate: approved glides through, blocked hits resistance & deflects */
        const ch3Tl = gsap.timeline({
          scrollTrigger: { trigger: "#chapter-three", start: "top 90%", end: "bottom 14%", scrub: 1.1 },
        });
        ch3Tl
          .fromTo("[data-obj='ch3-arch']", { y: 14 }, { y: -6, ease: "none" }, 0)
          .fromTo(
            "[data-obj='ch3-approved']",
            { y: 34, scale: 0.9, transformOrigin: "50% 76%" },
            { y: -10, scale: 1.04, ease: "none" },
            0,
          )
          .fromTo(
            "[data-obj='ch3-blocked']",
            { x: -18, rotate: -2, transformOrigin: "18% 72%" },
            {
              keyframes: [
                { x: -4, rotate: 0, ease: "none" },
                { x: -28, rotate: -6, ease: "none" },
              ],
            },
            0,
          );

        /* Ch.04 — Receipt unrolls smoothly, then wax seal stamps with spring settle */
        const ch4Tl = gsap.timeline({
          scrollTrigger: { trigger: "#chapter-four", start: "top 88%", end: "center 36%", scrub: 0.95 },
        });
        ch4Tl
          .fromTo(
            "[data-obj='ch4-receipt']",
            { clipPath: "inset(0% 0% 28% 0%)", y: 22 },
            { clipPath: "inset(0% 0% 0% 0%)", y: -6, ease: "none" },
            0,
          )
          .fromTo(
            "[data-obj='ch4-seal']",
            { scale: 1.62, y: -26, rotate: -18 },
            { scale: 1, y: 0, rotate: 0, ease: "back.out(1.7)" },
            0.48,
          );
      });

      /* Mobile & Tablet (<1024px): tight, lag-free scrubbed choreography */
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        const heroMob = gsap.timeline({
          scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: 0.9 },
        });
        heroMob.to("[data-layer='hero-scene']", { y: -16, scale: 1.025, transformOrigin: "50% 100%", ease: "none" }, 0);

        gsap.fromTo(
          "[data-obj='ch1-airplane']",
          { x: -36, y: 18, rotate: -8 },
          { x: 24, y: -14, rotate: 4, ease: "none", scrollTrigger: { trigger: "#chapter-one", start: "top 92%", end: "bottom 18%", scrub: 0.9 } },
        );
        gsap.fromTo(
          "[data-obj='ch2-parcel']",
          { x: -20, y: 12, rotate: -3 },
          { x: 0, y: 0, rotate: 0, ease: "none", scrollTrigger: { trigger: "#chapter-two", start: "top 92%", end: "bottom 18%", scrub: 0.9 } },
        );
        gsap.fromTo(
          "[data-obj='ch3-approved']",
          { y: 18, scale: 0.94 },
          { y: -4, scale: 1.02, ease: "none", scrollTrigger: { trigger: "#chapter-three", start: "top 92%", end: "bottom 18%", scrub: 0.9 } },
        );
        gsap.fromTo(
          "[data-obj='ch3-blocked']",
          { x: -12, rotate: -2 },
          { x: -18, rotate: -4, ease: "none", scrollTrigger: { trigger: "#chapter-three", start: "top 92%", end: "bottom 18%", scrub: 0.9 } },
        );
        const ch4Mob = gsap.timeline({
          scrollTrigger: { trigger: "#chapter-four", start: "top 90%", end: "center 40%", scrub: 0.85 },
        });
        ch4Mob
          .fromTo("[data-obj='ch4-receipt']", { clipPath: "inset(0% 0% 22% 0%)", y: 12 }, { clipPath: "inset(0% 0% 0% 0%)", y: -2, ease: "none" }, 0)
          .fromTo("[data-obj='ch4-seal']", { scale: 1.4, y: -16, rotate: -12 }, { scale: 1, y: 0, rotate: 0, ease: "back.out(1.6)" }, 0.48);
      });

      /* Refresh ScrollTrigger once lazy/eager images finish decoding to avoid jump */
      const imgs = Array.from(rootRef.current.querySelectorAll("img"));
      let pendingRefresh = 0;
      const scheduleRefresh = () => {
        if (cancelled) return;
        window.clearTimeout(pendingRefresh);
        pendingRefresh = window.setTimeout(() => {
          if (!cancelled) ScrollTrigger.refresh();
        }, 120);
      };
      imgs.forEach((img) => {
        if (!img.complete) {
          const handler = () => scheduleRefresh();
          img.addEventListener("load", handler, { once: true });
          onLoadRefresh.push(() => img.removeEventListener("load", handler));
        }
      });
      ScrollTrigger.refresh();

      revertFn = () => {
        window.clearTimeout(pendingRefresh);
        mm.revert();
      };
    };

    void initGsap();

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", onScroll);
      onLoadRefresh.forEach((fn) => fn());
      revertFn?.();
    };
  }, []);

  return (
    <div ref={rootRef} className={styles.page}>
      {/* Two-island floating desktop navigation */}
      <nav
        className={styles.navDesktop}
        data-scrolled={navScrolled ? "true" : "false"}
        aria-label="Primary"
      >
        <div className={styles.navGroup}>
          <div className={styles.navBar}>
            <a href="#top" className={styles.brand} aria-label="Mercant home">
              <BrandSymbol />
              <span className={styles.brandName}>mercant</span>
            </a>
            <div className={styles.navInner}>
              <div className={styles.navLinks}>
                {NAV_LINKS.map((item) =>
                  item.href.startsWith("#") ? (
                    <a key={item.label} href={item.href} className={styles.navLink}>
                      {item.label}
                    </a>
                  ) : (
                    <Link key={item.label} href={item.href} className={styles.navLink}>
                      {item.label}
                    </Link>
                  ),
                )}
                <Link href="/login" className={styles.navLink}>
                  Sign in
                </Link>
              </div>
            </div>
          </div>
          <Link href="/register?role=merchant" className={styles.quotePill}>
            <span>Get started</span>
            <span className={styles.quoteIcon}>
              <ArrowRight />
            </span>
          </Link>
        </div>
      </nav>

      {/* Mobile navigation */}
      <nav className={styles.navMobile} aria-label="Primary mobile">
        <div className={styles.navMobileBar}>
          <a href="#top" className={styles.brand} aria-label="Mercant home">
            <BrandSymbol />
            <span className={styles.brandName}>mercant</span>
          </a>
          <div className={styles.navMobileRight}>
            <Link href="/register?role=merchant" className={styles.mobileQuote}>
              Get started
            </Link>
            <button
              type="button"
              className={styles.mobileBurger}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              <BurgerIcon />
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className={styles.mobileDrawer}>
            {NAV_LINKS.map((item) =>
              item.href.startsWith("#") ? (
                <a
                  key={item.label}
                  href={item.href}
                  className={styles.mobileDrawerLink}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className={styles.mobileDrawerLink}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ),
            )}
            <Link
              href="/login"
              className={styles.mobileDrawerLink}
              onClick={() => setMobileMenuOpen(false)}
            >
              Sign in
            </Link>
          </div>
        )}
      </nav>

      {/* 01 — Hero */}
      <section id="top" className={styles.hero}>
        <div className={styles.heroContent} data-layer="hero-headline">
          <h1 className={`${styles.heroTitle} hero-enter-item`}>
            <span>Better shopping.</span>
            <span>Better business.</span>
          </h1>
          <p className={`${styles.heroTagline} hero-enter-item`}>
            AI that helps businesses sell smarter and shoppers buy better — within the
            rules you set.
          </p>
          <div className={`${styles.heroActions} hero-enter-item`}>
            <a href="#playground" className={`${styles.btn} ${styles.btnInk}`}>
              <span>Try live demo</span>
              <span className={styles.btnIcon}>
                <ArrowRight />
              </span>
            </a>
            <a href="#intro" className={`${styles.btn} ${styles.btnGhost}`}>
              See how it works
            </a>
          </div>
        </div>
        <div className={styles.heroArtWrap} data-layer="hero-scene">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/mercant-editorial/layers/hero-full-cutout.webp"
            alt="Editorial illustration of a merchant and shopper exchanging a wrapped parcel and flowing receipt ribbon beside a canvas tote overflowing with packages."
            width={934}
            height={609}
            fetchPriority="high"
            decoding="sync"
            className={styles.heroRasterImg}
          />
        </div>
      </section>

      {/* 02 — Cream Timeline Sheet: Single Organic Silk Ribbon + Intro + Chapters 01–04 */}
      <section id="timeline-sheet" className={styles.timeline}>
        <TimelineRibbonDesktop className={styles.tlRibbonDesktop} />
        <TimelineRibbonMobile className={styles.tlRibbonMobile} />

        {/* Introduction */}
        <div id="intro" className={styles.intro}>
          <div className={styles.introGrid}>
            <div className={styles.introCopy}>
              <h2 className={styles.introHeadline}>One request. A better way to shop.</h2>
              <p className={styles.introBody}>
                Tell Mercant what you need in everyday words. Relevant products come
                together, offers stay fair for the business, and every purchase stays
                inside your limits.
              </p>
              <a href="#chapter-one" className={styles.btn}>
                <span>Follow the story</span>
                <span className={styles.btnIcon}>
                  <ArrowRight />
                </span>
              </a>
            </div>
            <div className={styles.introArtCol} data-scene="intro">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/mercant-editorial/layers/intro-cutout.webp"
                alt="Editorial still life of a sweeping blue and yellow ribbon uniting a folded note, wrapped parcel, ceramic vessel, and shopping tote."
                width={851}
                height={575}
                className={styles.introRasterImg}
              />
            </div>
          </div>
        </div>

        {/* Chapters 01–04 with varied editorial compositions */}
        <div className={styles.chapters}>
          {/* Chapter 01 — Coral Panel + Art Left (independent shopper, ribbon & airplane) */}
          <div id="chapter-one" className={styles.chapterRow}>
            <div className={styles.chapterArt} data-scene="ch1">
              <div
                className={styles.chapterLayerStage}
                style={{ aspectRatio: "907 / 686" }}
                role="img"
                aria-label="Shopper releasing a paper airplane along a sweeping blue silk ribbon."
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mercant-editorial/layers/ch1-ribbon.webp"
                  alt=""
                  width={907}
                  height={686}
                  loading="lazy"
                  data-obj="ch1-ribbon"
                  className={styles.chapterLayerImg}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mercant-editorial/layers/ch1-shopper.webp"
                  alt=""
                  width={907}
                  height={686}
                  loading="lazy"
                  data-obj="ch1-shopper"
                  className={styles.chapterLayerImg}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mercant-editorial/layers/ch1-airplane.webp"
                  alt=""
                  width={907}
                  height={686}
                  loading="lazy"
                  data-obj="ch1-airplane"
                  className={styles.chapterLayerImg}
                />
              </div>
            </div>
            <article className={styles.panelCoral}>
              <span className={styles.chapterKicker}>Chapter 01</span>
              <h3 className={styles.tileTitle}>One clear request.</h3>
              <p className={styles.tileDesc}>
                Tell Mercant what you need, in your own words. No endless search tabs, no
                rigid filters, no guesswork.
              </p>
              <div className={styles.storyPillRow}>
                <span className={styles.storyPill}>&ldquo;Pour-over kit under ₹3,000&rdquo;</span>
              </div>
              <a href="#chapter-two" className={styles.btn}>
                <span>Next chapter</span>
                <span className={styles.btnIcon}>
                  <ArrowRight />
                </span>
              </a>
            </article>
          </div>

          {/* Chapter 02 — Unboxed Editorial Type + Art Right */}
          <div
            id="chapter-two"
            className={`${styles.chapterRow} ${styles.chapterRowReverse}`}
          >
            <article className={styles.panelUnboxed}>
              <span className={styles.chapterKicker}>Chapter 02</span>
              <h3 className={styles.tileTitle}>Better recommendations.</h3>
              <p className={styles.tileDesc}>
                Relevant products and offers come together around your requirements —
                helping businesses build stronger bundles without sacrificing margin.
              </p>
              <div className={styles.storyPillRow}>
                <span className={styles.storyPill}>V60 Dripper ₹1,899</span>
                <span className={styles.storyPill}>+ Filters ₹499</span>
                <span className={styles.storyPill}>52% margin</span>
              </div>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnYellow}`}
                onClick={() => {
                  setDemoMode("business");
                  document.getElementById("playground")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span>Try business demo</span>
                <span className={styles.btnIcon}>
                  <ArrowRight />
                </span>
              </button>
            </article>
            <div className={styles.chapterArt} data-scene="ch2">
              <div
                className={styles.chapterLayerStage}
                style={{ aspectRatio: "865 / 646" }}
                role="img"
                aria-label="Curated wrapped parcel, ceramic carafe, and emerald shopping tote united by a blue silk ribbon."
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mercant-editorial/layers/ch2-carafe.webp"
                  alt=""
                  width={865}
                  height={646}
                  loading="lazy"
                  data-obj="ch2-carafe"
                  className={styles.chapterLayerImg}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mercant-editorial/layers/ch2-parcel.webp"
                  alt=""
                  width={865}
                  height={646}
                  loading="lazy"
                  data-obj="ch2-parcel"
                  className={styles.chapterLayerImg}
                />
              </div>
            </div>
          </div>

          {/* Chapter 03 — Deep Ink Panel + Spending Boundary Art Left */}
          <div id="chapter-three" className={styles.chapterRow}>
            <div className={styles.chapterArt} data-scene="ch3">
              <div
                className={styles.chapterLayerStage}
                style={{ aspectRatio: "791 / 658" }}
                role="img"
                aria-label="Architectural golden archway enclosing an approved emerald parcel while a coral box waits outside the boundary."
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mercant-editorial/layers/ch3-arch.webp"
                  alt=""
                  width={791}
                  height={658}
                  loading="lazy"
                  data-obj="ch3-arch"
                  className={styles.chapterLayerImg}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mercant-editorial/layers/ch3-approved-parcel.webp"
                  alt=""
                  width={791}
                  height={658}
                  loading="lazy"
                  data-obj="ch3-approved"
                  className={styles.chapterLayerImg}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mercant-editorial/layers/ch3-blocked-box.webp"
                  alt=""
                  width={791}
                  height={658}
                  loading="lazy"
                  data-obj="ch3-blocked"
                  className={styles.chapterLayerImg}
                />
              </div>
            </div>
            <article className={styles.panelInk}>
              <span className={styles.chapterKicker}>Chapter 03</span>
              <h3 className={styles.tileTitle}>Your rules. Your budget.</h3>
              <p className={styles.tileDesc}>
                Mercant checks what is allowed before proceeding — spending limits,
                approved categories, live prices, and permission expiry.
              </p>
              <div className={styles.storyPillRow}>
                <span className={`${styles.storyPill} ${styles.storyPillDark}`}>Allowed ≤ ₹3,000</span>
                <span className={`${styles.storyPill} ${styles.storyPillStop}`}>Over-limit stopped</span>
              </div>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnYellow}`}
                onClick={() => {
                  setDemoMode("shopper");
                  document.getElementById("playground")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span>Test a limit</span>
                <span className={styles.btnIcon}>
                  <ArrowRight />
                </span>
              </button>
            </article>
          </div>

          {/* Chapter 04 — Mint Panel + Unfolding Receipt Art Right */}
          <div
            id="chapter-four"
            className={`${styles.chapterRow} ${styles.chapterRowReverse}`}
          >
            <article className={styles.panelMint}>
              <span className={styles.chapterKicker}>Chapter 04</span>
              <h3 className={styles.tileTitle}>A purchase you can trust.</h3>
              <p className={styles.tileDesc}>
                Authorised transactions run in Razorpay test mode and leave a
                transparent, tamper-evident receipt both sides can review anytime.
              </p>
              <div className={styles.storyPillRow}>
                <span className={styles.storyPill}>Test-mode receipt</span>
                <span className={styles.storyPill}>Audit trail ready</span>
              </div>
              <Link href="/agent-activity" className={styles.btn}>
                <span>View audit trail</span>
                <span className={styles.btnIcon}>
                  <ArrowRight />
                </span>
              </Link>
            </article>
            <div className={styles.chapterArt} data-scene="ch4">
              <div
                className={styles.chapterLayerStage}
                style={{ aspectRatio: "715 / 560" }}
                role="img"
                aria-label="Curling serrated receipt scroll stamped with a vermilion wax seal beside an emerald parcel."
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mercant-editorial/layers/ch4-receipt-clean.webp"
                  alt=""
                  width={715}
                  height={560}
                  loading="lazy"
                  data-obj="ch4-receipt"
                  className={styles.chapterLayerImg}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/mercant-editorial/layers/ch4-seal.webp"
                  alt=""
                  width={715}
                  height={560}
                  loading="lazy"
                  data-obj="ch4-seal"
                  className={`${styles.chapterLayerImg} ${styles.chapterLayerSeal}`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — Compact Segmented Interactive Playground (reuses real demos) */}
      <section id="playground" className={styles.playgroundSection} aria-labelledby="playground-heading">
        <div className={styles.playgroundInner}>
          <div className={styles.playgroundHeader}>
            <div>
              <h2 id="playground-heading" className={styles.playgroundTitle}>
                Try both sides live.
              </h2>
              <p className={styles.playgroundSub}>
                Switch between the business bundle builder and the shopper spending-limit
                check. Real catalog data and real deterministic rules — zero real money.
              </p>
            </div>
            <div className={styles.switcher} role="tablist" aria-label="Interactive demo mode">
              <button
                type="button"
                role="tab"
                aria-selected={demoMode === "shopper"}
                className={`${styles.switchBtn} ${demoMode === "shopper" ? styles.switchBtnActive : ""}`}
                onClick={() => setDemoMode("shopper")}
              >
                For shoppers
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={demoMode === "business"}
                className={`${styles.switchBtn} ${demoMode === "business" ? styles.switchBtnActive : ""}`}
                onClick={() => setDemoMode("business")}
              >
                For businesses
              </button>
            </div>
          </div>

          {demoMode === "shopper" ? <ShopperLimitDemo /> : <BusinessBundleDemo />}
        </div>
      </section>

      {/* 04 — Trust Editorial Triptych */}
      <section id="trust" className={styles.trustSection} aria-labelledby="trust-heading">
        <div className={styles.trustInner}>
          <h2 id="trust-heading" className={styles.trustHeading}>
            Built so people always stay in charge.
          </h2>
          <div className={styles.trustGrid}>
            <div className={styles.trustCol}>
              <TrustGlyph variant="rules" />
              <h3 className={styles.trustColTitle}>You define the rules.</h3>
              <p className={styles.trustColDesc}>
                Set exact budgets, allowed product categories, and time windows before AI
                can act on your behalf.
              </p>
            </div>
            <div className={styles.trustCol}>
              <TrustGlyph variant="check" />
              <h3 className={styles.trustColTitle}>Mercant checks the rules.</h3>
              <p className={styles.trustColDesc}>
                Every proposed order passes through the same deterministic check against
                live store prices and margins.
              </p>
            </div>
            <div className={styles.trustCol}>
              <TrustGlyph variant="record" />
              <h3 className={styles.trustColTitle}>Every decision can be reviewed.</h3>
              <p className={styles.trustColDesc}>
                Approved purchases and stopped attempts both leave a clear, signed record
                you can inspect later.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 05 — Butter Yellow Closing Chapter */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerTop}>
            <div>
              <h2 className={styles.footerHeading}>
                The next customer might not be human.
              </h2>
              <p className={styles.footerSub}>
                Explore Mercant from either side. All payments run safely in Razorpay test
                mode with zero live charges.
              </p>
              <div className={styles.footerCtas}>
                <Link href="/register?role=merchant" className={`${styles.btn} ${styles.btnInk}`}>
                  <span>Start as a business</span>
                  <span className={styles.btnIcon}>
                    <ArrowRight />
                  </span>
                </Link>
                <Link href="/register?role=buyer" className={styles.btn}>
                  <span>Try as a shopper</span>
                  <span className={styles.btnIcon}>
                    <ArrowRight />
                  </span>
                </Link>
              </div>
            </div>

            <div className={styles.closingArtWrap} data-closing-scene>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/mercant-editorial/layers/closing-cutout.webp"
                alt="Merchant and shopper walking together with a cream tote and wrapped coral parcel trailing a white ribbon."
                width={595}
                height={602}
                loading="lazy"
                className={styles.closingRasterImg}
              />
            </div>
          </div>

          <div className={styles.footerLinksBar}>
            <div className={styles.footerLinksGrid}>
              <div>
                <h3 className={styles.footerColTitle}>Product</h3>
                <ul className={styles.footerLinkList}>
                  <li>
                    <Link href="/products" className={styles.footerLink}>
                      Catalog
                    </Link>
                  </li>
                  <li>
                    <Link href="/chat" className={styles.footerLink}>
                      Merchant assistant
                    </Link>
                  </li>
                  <li>
                    <Link href="/buyer" className={styles.footerLink}>
                      Buyer flow
                    </Link>
                  </li>
                  <li>
                    <Link href="/dashboard" className={styles.footerLink}>
                      Dashboard
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className={styles.footerColTitle}>Trust &amp; access</h3>
                <ul className={styles.footerLinkList}>
                  <li>
                    <Link href="/agent-activity" className={styles.footerLink}>
                      Agent activity
                    </Link>
                  </li>
                  <li>
                    <Link href="/purchase-runtime" className={styles.footerLink}>
                      Purchase runtime
                    </Link>
                  </li>
                  <li>
                    <Link href="/login" className={styles.footerLink}>
                      Sign in
                    </Link>
                  </li>
                  <li>
                    <a href="#top" className={styles.footerLink}>
                      Back to top
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <span>&copy; 2026 Mercant</span>
            <span>Razorpay AI Buildathon · Test mode only</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
