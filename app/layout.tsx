import type { Metadata } from "next";
import { Geist, Geist_Mono, Merriweather } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { portfolioRepository } from "@/server/repositories/portfolio.repository";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Suleiman Kenan Onyango (Kasu) — Software Developer & IT Support",
    template: "%s | Suleiman Kenan Onyango",
  },
  description:
    "Portfolio of Suleiman Kenan Onyango . Building practical web applications and supporting the network and IT systems behind them.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const profile = await portfolioRepository.findProfile();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${merriweather.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-surface text-navy selection:bg-pale-blue selection:text-navy">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar brandMark={profile.brandMark} />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer profile={profile} />
      </body>
    </html>
  );
}