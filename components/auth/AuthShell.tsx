"use client";

import Link from "next/link";
import { BrandSymbol } from "@/components/landing/MercantEditorialArt";
import styles from "./auth.module.css";

type AuthMode = "login" | "register";
type AuthRole = "buyer" | "merchant";

function BackArrow() {
  return (
    <svg viewBox="0 0 18 18" width="14" height="14" fill="none" aria-hidden="true">
      <path
        d="M11 4L6 9L11 14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CanvasRibbon({ accent }: { accent: AuthRole }) {
  const stripe = accent === "merchant" ? "#79A0FC" : "#FFD84D";
  return (
    <svg
      className={styles.canvasRibbon}
      viewBox="0 0 720 900"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      {/* Sweeps cleanly along the lower-right perimeter — never crosses headlines or captions */}
      <path
        d="M770 290C660 400 540 430 430 530C300 650 510 770 760 885"
        stroke="rgba(255,255,255,0.44)"
        strokeWidth="32"
        strokeLinecap="round"
      />
      <path
        d="M782 304C672 414 552 444 442 544C312 664 522 784 772 899"
        stroke={stripe}
        strokeWidth="11"
        strokeLinecap="round"
        opacity="0.9"
      />
    </svg>
  );
}

export function AuthShell({
  mode,
  role = "buyer",
  hideModeSwitch = false,
  title,
  subtitle,
  children,
  footer,
}: {
  mode: AuthMode;
  role?: AuthRole;
  hideModeSwitch?: boolean;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  const accent: AuthRole = mode === "register" && role === "merchant" ? "merchant" : "buyer";

  const artwork =
    mode === "login"
      ? {
          src: "/mercant-editorial/layers/hero-full-cutout.webp",
          alt: "Editorial illustration of a merchant and shopper exchanging a wrapped parcel with a flowing ribbon.",
          w: 934,
          h: 609,
          kicker: "The beginning of an exchange",
          headline: "Better shopping. Better business.",
          caption: "AI helps businesses sell smarter and shoppers buy better — within the rules you set.",
        }
      : role === "merchant"
        ? {
            src: "/mercant-editorial/layers/closing-cutout.webp",
            alt: "Editorial illustration of a merchant and shopper walking together with a tote and wrapped parcel.",
            w: 595,
            h: 602,
            kicker: "For businesses",
            headline: "Sell smarter. Stay profitable.",
            caption: "Recommend relevant bundles, protect your margins, and welcome AI-powered buyers.",
          }
        : {
            src: "/mercant-editorial/layers/ch1-cutout.webp",
            alt: "Editorial illustration of a shopper releasing a paper airplane along a sweeping blue ribbon.",
            w: 907,
            h: 686,
            kicker: "For shoppers",
            headline: "Your rules. Your budget.",
            caption: "Let AI find the right products and handle checkout while staying inside your limits.",
          };

  return (
    <div className={styles.page}>
      <aside className={styles.canvas} data-accent={accent}>
        <CanvasRibbon accent={accent} />

        <div className={styles.canvasTop}>
          <Link href="/" className={styles.brand} aria-label="Mercant home">
            <BrandSymbol />
            <span>mercant</span>
          </Link>
          <Link href="/" className={styles.backLink}>
            <BackArrow />
            <span>Home</span>
          </Link>
        </div>

        <div className={styles.canvasHeadlineWrap}>
          <span className={styles.canvasKicker}>{artwork.kicker}</span>
          <p className={styles.canvasTitle}>{artwork.headline}</p>
          <p className={styles.canvasCaption}>{artwork.caption}</p>
        </div>

        <div className={styles.artStage}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={artwork.src}
            src={artwork.src}
            alt={artwork.alt}
            width={artwork.w}
            height={artwork.h}
            fetchPriority="high"
            decoding="sync"
            className={styles.artImg}
          />
        </div>

        <div className={styles.canvasFooter}>
          <span className={styles.trustDot} aria-hidden="true" />
          <span>Razorpay test mode · No real money moves</span>
        </div>
      </aside>

      <section className={styles.formPane}>
        <div className={styles.formWrap}>
          {!hideModeSwitch && (
            <nav className={styles.modeSwitch} aria-label="Authentication mode">
              <span
                aria-hidden="true"
                className={`${styles.modeThumb} ${mode === "register" ? styles.modeThumbRegister : ""}`}
              />
              <Link
                href="/login"
                className={`${styles.modeLink} ${mode === "login" ? styles.modeLinkActive : ""}`}
                aria-current={mode === "login" ? "page" : undefined}
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className={`${styles.modeLink} ${mode === "register" ? styles.modeLinkActive : ""}`}
                aria-current={mode === "register" ? "page" : undefined}
              >
                Create account
              </Link>
            </nav>
          )}

          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>

          <div className={styles.formBody}>{children}</div>

          <div className={styles.formFooter}>{footer}</div>
          <p className={styles.mobileTrustNote}>Razorpay test mode · No real money moves</p>
        </div>
      </section>
    </div>
  );
}
