import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Inter,
  JetBrains_Mono,
} from "next/font/google";
import "@/styles/globals.css";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { ScrollProgress } from "@/components/layout/ScrollProgress";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
  variable: "--font-display",
});

const sans = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://luminite.studio"),
  title: {
    default: "LUMINITE — Cinematic Perfume Atelier",
    template: "%s · LUMINITE",
  },
  description:
    "LUMINITE is an independent perfume atelier engineering compositions at the intersection of scent, material, and cinematic experience.",
  openGraph: {
    title: "LUMINITE — Cinematic Perfume Atelier",
    description:
      "Futuristic luxury perfumery. Editorial compositions, engineered.",
    type: "website",
    siteName: "LUMINITE",
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      {
        url:
          "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><circle cx='16' cy='16' r='13' fill='none' stroke='%23c9a96a' stroke-width='2'/><path d='M10 10v12h10' fill='none' stroke='%23c9a96a' stroke-width='2' stroke-linecap='round'/></svg>",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#050507",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="relative">
        <SmoothScroll>
          <ScrollProgress />
          <Navigation />
          <main className="relative z-10">{children}</main>
          <Footer />
          <CartDrawer />
        </SmoothScroll>
      </body>
    </html>
  );
}
