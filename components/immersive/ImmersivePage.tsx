"use client";

import * as React from "react";
import { ImmersiveNav } from "./sections/Nav";
import { HeroChapter } from "./sections/Hero";
import { ChaosChapter } from "./sections/Chaos";
import { BusinessChapter } from "./sections/Business";
import { ShopperChapter } from "./sections/Shopper";
import { JourneyChapter } from "./sections/Journey";
import { TrustChapter } from "./sections/Trust";
import { FinaleChapter } from "./sections/Finale";
import { ImmersiveFooter } from "./sections/Footer";
import { MercantThread } from "./motion/MercantThread";
import styles from "./immersive.module.css";

export function ImmersivePage() {
  const rootRef = React.useRef<HTMLDivElement>(null);

  return (
    <div ref={rootRef} className={styles.root} id="top">
      <ImmersiveNav />
      <MercantThread rootRef={rootRef} className={styles.threadLayer} />
      <main className={styles.contentLayer}>
        <HeroChapter />
        <ChaosChapter />
        <BusinessChapter />
        <ShopperChapter />
        <JourneyChapter />
        <TrustChapter />
        <FinaleChapter />
      </main>
      <ImmersiveFooter />
    </div>
  );
}
