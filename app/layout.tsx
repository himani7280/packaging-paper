import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import "./globals.css";
import TopBar from "@/components/chrome/TopBar";
import Navbar from "@/components/chrome/Navbar";
import Footer from "@/components/chrome/Footer";
import { BackToTop, ScrollProgress } from "@/components/chrome/Extras";
import IconMotion from "@/components/chrome/IconMotion";
import { chrome, fonts } from "@/lib/content";
import { BODY_CLASS, HTML_CLASS } from "@/lib/globalStyles";

export const metadata: Metadata = {
  title: { default: chrome.metadata.title, template: `%s | ${chrome.brandName}` },
  description: chrome.metadata.description,
};
export const viewport: Viewport = { themeColor: "#13203a" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={HTML_CLASS} data-scroll-behavior="smooth" style={fonts.variables as CSSProperties}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={fonts.stylesheet} />
      </head>
      <body className={BODY_CLASS}>
        <IconMotion />
        <ScrollProgress />
        <div className="fixed inset-x-0 top-0 z-[100]">
          <TopBar />
          <Navbar />
        </div>
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
