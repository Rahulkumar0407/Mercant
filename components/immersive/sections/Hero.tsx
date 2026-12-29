import * as React from "react";
import { STORY } from "../brand/copy";
import styles from "../immersive.module.css";

const DESKTOP_THREAD =
  "M 168 112 C 290 112 352 238 600 238 C 848 238 910 112 1032 112";
const TABLET_THREAD =
  "M 130 92 C 230 92 276 150 384 150 C 492 150 538 92 638 92";
const MOBILE_THREAD =
  "M 28 68 C 42 101 20 125 38 151 C 50 168 31 188 38 212";

export function HeroChapter() {
  return (
    <section id="top" className={`${styles.section} ${styles.surfacePaper} ${styles.heroRoot}`}>
      <div className={styles.heroInner}>
        <div className={styles.heroCopyBlock}>
          <p className={styles.eyebrow}>{STORY.hero.eyebrow}</p>

          <h1 className={styles.heroHeadline}>
            <span className={styles.heroHeadlineLine}>{STORY.hero.titleLine1}</span>
            <span className={`${styles.heroHeadlineLine} ${styles.heroHeadlineLineTwo} ${styles.heroHeadlineAccent}`}>
              {STORY.hero.titleLine2}
            </span>
          </h1>

          <p className={styles.heroLead}>{STORY.hero.body}</p>

          <div className={styles.heroActionsRow}>
            <a href="#chaos" className={`${styles.btn} ${styles.btnPrimary} ${styles.heroCta}`}>
              {STORY.hero.primaryCta}
              <span aria-hidden="true" className={styles.heroCtaArrow}>
                →
              </span>
            </a>
            <a href="#shoppers" className={`${styles.btn} ${styles.btnSecondary} ${styles.heroCta}`}>
              {STORY.hero.secondaryCta}
            </a>
          </div>
        </div>

        <div
          className={styles.heroArt}
          role="group"
          aria-label="A shopper shares what they need. Mercant AI connects that intent with a merchant's fitting offer."
        >
          <span className={`${styles.heroMoment} ${styles.heroShopper}`}>
            <span className={styles.heroMomentLabel}>Shopper</span>
            <span className={styles.heroMomentText}>{STORY.hero.request}</span>
          </span>

          <span className={`${styles.heroMoment} ${styles.heroMerchant}`}>
            <span className={styles.heroMomentLabel}>Merchant</span>
            <span className={styles.heroMomentText}>{STORY.hero.response}</span>
          </span>

          <svg
            className={styles.heroThread}
            viewBox="0 0 1200 320"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="mrc-hero-thread-draw"
              d={DESKTOP_THREAD}
              pathLength={1}
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="168" cy="112" r="5" fill="currentColor" />
            <circle cx="1032" cy="112" r="5" fill="currentColor" />
          </svg>

          <span className={styles.heroAi}>Mercant AI</span>
        </div>

        <div
          className={styles.heroCompact}
          role="group"
          aria-label="A shopper shares what they need. Mercant AI connects that intent with a merchant's fitting offer."
        >
          <span className={`${styles.heroMoment} ${styles.heroCompactShopper}`}>
            <span className={styles.heroMomentLabel}>Shopper</span>
            <span className={styles.heroMomentText}>{STORY.hero.request}</span>
          </span>

          <svg
            className={styles.heroCompactThread}
            viewBox="0 0 768 190"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="mrc-hero-thread-draw"
              d={TABLET_THREAD}
              pathLength={1}
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="130" cy="92" r="5" fill="currentColor" />
            <circle cx="638" cy="92" r="5" fill="currentColor" />
          </svg>

          <span className={`${styles.heroAi} ${styles.heroCompactAi}`}>Mercant AI</span>

          <span className={`${styles.heroMoment} ${styles.heroCompactMerchant}`}>
            <span className={styles.heroMomentLabel}>Merchant</span>
            <span className={styles.heroMomentText}>{STORY.hero.response}</span>
          </span>
        </div>

        <div
          className={styles.heroMobile}
          role="group"
          aria-label="A shopper shares what they need. Mercant AI connects that intent with a merchant's fitting offer."
        >
          <span className={`${styles.heroMoment} ${styles.heroMobileShopper}`}>
            <span className={styles.heroMomentLabel}>Shopper</span>
            <span className={styles.heroMomentText}>{STORY.hero.request}</span>
          </span>

          <svg
            className={styles.heroMobileThread}
            viewBox="0 0 360 244"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="mrc-hero-thread-draw"
              d={MOBILE_THREAD}
              pathLength={1}
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="28" cy="68" r="5" fill="currentColor" />
            <circle cx="38" cy="212" r="5" fill="currentColor" />
          </svg>

          <span className={`${styles.heroAi} ${styles.heroMobileAi}`}>Mercant AI</span>

          <span className={`${styles.heroMoment} ${styles.heroMobileMerchant}`}>
            <span className={styles.heroMomentLabel}>Merchant</span>
            <span className={styles.heroMomentText}>{STORY.hero.response}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
