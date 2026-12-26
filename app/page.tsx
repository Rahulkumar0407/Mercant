import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { MercantLandingPage } from "@/components/landing/MercantLandingPage";

const inter = Inter({
  variable: "--font-study-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mercant — Better shopping. Better business.",
  description:
    "AI that helps businesses sell smarter and shoppers buy better — within the rules you set. Test-mode demo powered by deterministic policy checks.",
};

export default function Home() {
  return (
    <div className={inter.variable}>
      <MercantLandingPage />
    </div>
  );
}
