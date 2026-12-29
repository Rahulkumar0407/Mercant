import type { Metadata } from "next";
import { Geist, Geist_Mono, Manrope, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import { ThemeProvider } from "@/lib/theme";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ConditionalHeader } from "@/components/ConditionalHeader";
import { Footer } from "@/components/Footer";
import { ConditionalFooter } from "@/components/ConditionalFooter";
import { Toaster } from "@/components/ui/sonner";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mercant.tech";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mercant",
    template: "%s · Mercant",
  },
  description:
    "AI makes the sale. You set the limits. Businesses sell smarter and AI buyers check out inside a 7-rule Policy Gate with signed receipts and a hash-chained audit trail.",
  openGraph: {
    title: "Mercant — AI makes the sale. You set the limits.",
    description:
      "Merchants sell smarter and AI buyers check out inside a 7-rule Policy Gate with signed receipts and a hash-chained audit trail.",
    url: "/",
    siteName: "Mercant",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Mercant — AI makes the sale. You set the limits." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mercant — AI makes the sale. You set the limits.",
    description:
      "Merchants sell smarter and AI buyers check out inside a 7-rule Policy Gate with signed receipts and a hash-chained audit trail.",
    images: ["/twitter-image"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover" as const,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('mercant-theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`,
          }}
        />
        <ThemeProvider>
          <TooltipProvider>
            <CartProvider>
              <ConditionalHeader />
              <main className="flex flex-1 flex-col">{children}</main>
              <ConditionalFooter>
                <Footer />
              </ConditionalFooter>
              <Toaster />
            </CartProvider>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}