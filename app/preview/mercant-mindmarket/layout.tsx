import type { ReactNode } from "react";
import { Inter } from "next/font/google";

const inter = Inter({
  variable: "--font-study-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export default function MercantMindMarketLayout({ children }: { children: ReactNode }) {
  return <div className={inter.variable}>{children}</div>;
}
