import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Ammar Al-Saadi — Full-Stack Software Engineer | Laravel, Nuxt/Next.js, Python AI & IT Systems",
  description:
    "Full-Stack Software Engineer at DCTech in Amman, Jordan building production e-commerce platforms, Arabic ERP & financial systems, on-premise biometric AI appliances, and hardware-accelerated CCTV streaming utilities.",
  keywords: [
    "Ammar Al-Saadi",
    "Full-Stack Software Engineer Jordan",
    "Laravel Developer Amman",
    "Nuxt.js",
    "Next.js",
    "Python Computer Vision",
    "InsightFace",
    "Enterprise Systems",
    "IT Infrastructure",
  ],
  openGraph: {
    title: "Ammar Al-Saadi — Full-Stack Software Engineer",
    description:
      "Production enterprise web platforms, applied AI systems, live online demos, and end-to-end IT infrastructure. Amman, Jordan.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-obsidian-950 font-sans text-slate-200 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-emerald-500 focus:px-4 py-2 text-sm font-semibold text-slate-950"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main" className="relative">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
