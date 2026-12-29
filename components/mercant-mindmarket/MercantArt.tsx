"use client";

import styles from "./mercant-mindmarket.module.css";

export function HeroExchangeArt() {
  return (
    <svg
      className={styles.heroArtSvg}
      viewBox="0 0 880 390"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustration showing a shopper request flowing to a store offer, checked by Mercant rules, and approved to buy."
    >
      <path
        d="M150 220C280 220 300 130 440 130C580 130 600 220 730 220"
        stroke="#15151D"
        strokeWidth="3"
        strokeDasharray="6 10"
        strokeLinecap="round"
        opacity="0.35"
      />
      <path
        d="M150 220C280 220 300 130 440 130C580 130 600 220 730 220"
        stroke="#15151D"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="180 620"
        className={styles.signalPath}
      />
      <g transform="translate(24 98) rotate(-3)">
        <rect x="6" y="8" width="236" height="196" rx="26" fill="#15151D" opacity="0.12" />
        <rect width="236" height="196" rx="26" fill="#DDD3FA" stroke="#15151D" strokeWidth="2.5" />
        <circle cx="34" cy="34" r="12" fill="#15151D" />
        <path d="M34 27L36 32L41 34L36 36L34 41L32 36L27 34L32 32L34 27Z" fill="#F8D66D" />
        <text x="56" y="39" fill="#15151D" fontSize="15" fontWeight="600" letterSpacing="-0.02em">Shopper (AI)</text>
        <rect x="20" y="60" width="196" height="72" rx="14" fill="#FFFFFF" stroke="#15151D" strokeWidth="1.5" opacity="0.96" />
        <text x="34" y="88" fill="#15151D" fontSize="14.5" fontWeight="600" letterSpacing="-0.02em">&ldquo;Starter pour-over kit</text>
        <text x="34" y="109" fill="#15151D" fontSize="14.5" fontWeight="600" letterSpacing="-0.02em">under ₹3,500.&rdquo;</text>
        <text x="22" y="156" fill="#15151D" fontSize="12" fontWeight="500" opacity="0.72">Limit set: ₹3,500</text>
        <rect x="22" y="166" width="192" height="8" rx="4" fill="#FFFFFF" stroke="#15151D" strokeWidth="1.5" />
        <rect x="22" y="166" width="124" height="8" rx="4" fill="#3559E0" />
        <circle cx="146" cy="170" r="8" fill="#3559E0" stroke="#FFFFFF" strokeWidth="2" />
      </g>
      <g transform="translate(324 56)">
        <rect x="4" y="6" width="232" height="120" rx="28" fill="#15151D" opacity="0.14" />
        <rect width="232" height="120" rx="28" fill="#FFFFFF" stroke="#15151D" strokeWidth="2.5" />
        <rect x="20" y="20" width="112" height="26" rx="13" fill="#F8D66D" />
        <text x="34" y="37" fill="#15151D" fontSize="12" fontWeight="600" letterSpacing="-0.01em">RULES CHECK</text>
        <circle cx="44" cy="78" r="19" fill="#1F8A4C" />
        <path d="M35 78L41.5 84.5L53 71.5" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="74" y="75" fill="#15151D" fontSize="17" fontWeight="600" letterSpacing="-0.03em">Approved to buy</text>
        <text x="74" y="96" fill="#15151D" fontSize="13.5" fontWeight="500" opacity="0.65">Within limit · ₹2,398</text>
      </g>
      <g transform="translate(612 96) rotate(3)">
        <rect x="6" y="8" width="244" height="202" rx="26" fill="#15151D" opacity="0.12" />
        <rect width="244" height="202" rx="26" fill="#C7E8D3" stroke="#15151D" strokeWidth="2.5" />
        <rect x="20" y="22" width="24" height="24" rx="8" fill="#15151D" />
        <text x="54" y="39" fill="#15151D" fontSize="15" fontWeight="600" letterSpacing="-0.02em">Merchant Store</text>
        <rect x="20" y="60" width="204" height="56" rx="14" fill="#FFFFFF" stroke="#15151D" strokeWidth="1.5" />
        <rect x="32" y="72" width="32" height="32" rx="9" fill="#FAF6EE" stroke="#15151D" strokeWidth="1.4" />
        <path d="M40 94L48 78L56 94H40Z" fill="#EF6548" />
        <text x="74" y="86" fill="#15151D" fontSize="13.5" fontWeight="600" letterSpacing="-0.02em">Ceramic Dripper</text>
        <text x="74" y="103" fill="#15151D" fontSize="12" fontWeight="500" opacity="0.62">₹1,899 · In stock</text>
        <circle cx="204" cy="88" r="9" fill="#1F8A4C" />
        <path d="M200 88L203 91L208.5 85" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="20" y="126" width="204" height="56" rx="14" fill="#FFFFFF" stroke="#15151D" strokeWidth="1.5" />
        <rect x="32" y="138" width="32" height="32" rx="9" fill="#FAF6EE" stroke="#15151D" strokeWidth="1.4" />
        <rect x="40" y="146" width="16" height="16" rx="4" fill="#3559E0" />
        <text x="74" y="152" fill="#15151D" fontSize="13.5" fontWeight="600" letterSpacing="-0.02em">Paper Filters (100)</text>
        <text x="74" y="169" fill="#15151D" fontSize="12" fontWeight="500" opacity="0.62">₹499 · Matched add-on</text>
        <circle cx="204" cy="154" r="9" fill="#1F8A4C" />
        <path d="M200 154L203 157L208.5 151" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g transform="translate(302 274)">
        <rect width="276" height="58" rx="29" fill="#15151D" />
        <circle cx="32" cy="29" r="14" fill="#F8D66D" />
        <path d="M27 29H37M32 24V34" stroke="#15151D" strokeWidth="2.4" strokeLinecap="round" />
        <text x="58" y="34" fill="#FAF6EE" fontSize="14.5" fontWeight="500" letterSpacing="-0.02em">Signed receipt recorded after capture</text>
      </g>
    </svg>
  );
}

export function JourneyStageArt({ activeStep }: { activeStep: number }) {
  const stepColors = ["#DDD3FA", "#C7E8D3", "#F8D66D", "#EF6548", "#3559E0", "#15151D"];
  const stepTitles = ["Plain request", "Catalog match", "Smart bundle", "Rule check", "Safe payment", "Signed receipt"];
  const stepSub = [
    "\u201cNeed a clean pour-over setup under \u20b93,500.\u201d",
    "3 matching items found from live store data",
    "Brewer + filters paired \u00b7 margin stays safe",
    "Budget, category, price, and expiry verified",
    "Test-mode checkout authorized via Razorpay",
    "Tamper-evident record appended to history",
  ];
  const bg = stepColors[activeStep] ?? stepColors[0];
  const darkText = activeStep !== 4 && activeStep !== 5;
  const fg = darkText ? "#15151D" : "#FAF6EE";
  return (
    <div className={styles.stageCard} style={{ background: bg, color: fg }}>
      <div className={styles.stageCardTop}>
        <span className={styles.stageCounter} style={{ borderColor: fg }}>Step 0{activeStep + 1} / 06</span>
        <span className={styles.stageSimPill} style={{ color: "#15151D" }}>Illustrative flow</span>
      </div>
      <h3 className={styles.stageTitle}>{stepTitles[activeStep]}</h3>
      <p className={styles.stageDesc}>{stepSub[activeStep]}</p>
      <div className={styles.stageVisualBox}>
        <div className={styles.stageNodes}>
          {stepTitles.map((label, idx) => (
            <div key={label} className={styles.stageNodeWrap}>
              <span className={styles.stageNode} style={{ background: idx <= activeStep ? fg : "transparent", borderColor: fg, opacity: idx <= activeStep ? 1 : 0.35 }} />
              {idx < stepTitles.length - 1 && (
                <span className={styles.stageConnector} style={{ background: fg, opacity: idx < activeStep ? 0.9 : 0.25 }} />
              )}
            </div>
          ))}
        </div>
        <div className={styles.stageMiniPreview} style={{ borderColor: fg }}>
          <div className={styles.stagePreviewRow}><span>Total</span><strong>₹2,398</strong></div>
          <div className={styles.stagePreviewRow}><span>Limit</span><strong>₹3,500</strong></div>
          <div className={styles.stagePreviewRow}><span>Status</span><strong>{activeStep < 3 ? "Preparing" : activeStep === 3 ? "Checking rules" : activeStep === 4 ? "Authorized" : "Recorded"}</strong></div>
        </div>
      </div>
    </div>
  );
}

export function TrustGlyph({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 40 40" width="36" height="36" fill="none" aria-hidden="true">
        <rect x="6" y="10" width="28" height="20" rx="6" stroke="currentColor" strokeWidth="2.5" />
        <path d="M12 20H28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="22" cy="20" r="4" fill="currentColor" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 40 40" width="36" height="36" fill="none" aria-hidden="true">
        <path d="M20 5L33 10.5V20.5C33 27.8 27.4 33.4 20 35.5C12.6 33.4 7 27.8 7 20.5V10.5L20 5Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M14.5 20.5L18.5 24.5L26 16.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" width="36" height="36" fill="none" aria-hidden="true">
      <rect x="9" y="6" width="22" height="28" rx="4" stroke="currentColor" strokeWidth="2.5" />
      <path d="M14 14H26M14 20H26M14 26H21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
