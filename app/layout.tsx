import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const plusJakartaSans = localFont({
  src: [
    {
      path: "./fonts/plus-jakarta-sans-latin.woff2",
      weight: "400 800",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ammar Al-Saadi — Full-Stack Software Engineer",
  description:
    "Full-Stack Software Engineer in Amman, Jordan building production MVC web applications, RESTful Web APIs, Arabic financial systems, and on-premise AI software.",
  icons: {
    icon: [{ url: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/favicon.png`, type: "image/png" }],
    apple: [{ url: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/favicon.png`, type: "image/png" }],
  },
  openGraph: {
    title: "Ammar Al-Saadi — Full-Stack Software Engineer",
    description:
      "Production web platforms, Arabic financial systems, on-premise AI software, and zero-login interactive demos. Amman, Jordan.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} scroll-smooth`}>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased selection:bg-brand-700 selection:text-paper">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-700 focus:px-4 focus:py-2 text-sm font-semibold text-paper"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
