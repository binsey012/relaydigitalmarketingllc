import type { Metadata } from "next";
import { Rajdhani, Sora } from "next/font/google";
import { CallWidget } from "@/components/CallWidget";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";
import { StructuredData } from "@/components/StructuredData";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://relaydigitalmarketing.com"),
  title: {
    default: "Relay Digital Marketing LLC | High-Velocity Growth Systems",
    template: "%s | Relay Digital Marketing LLC",
  },
  description:
    "ROI-focused digital strategy and custom web development engineered for high-performance growth.",
  keywords: [
    "ROI-focused digital strategy",
    "Custom Web Development",
    "Technical SEO",
    "Marketing performance engineering",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Relay Digital Marketing LLC",
    description:
      "Performance-first digital strategy, custom web development, and campaign systems for growth-stage brands.",
    url: "https://relaydigitalmarketing.com",
    siteName: "Relay Digital Marketing LLC",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const criticalCss = `
    .critical-hero{position:relative;overflow:hidden}
    .critical-title{font-family:var(--font-rajdhani);letter-spacing:-0.02em}
    .critical-shell{background:#0A1128;color:#fff}
    .critical-panel{border:1px solid rgba(0,210,255,.2);background:rgba(255,255,255,.04)}
  `;

  return (
    <html lang="en" className={`${sora.variable} ${rajdhani.variable} h-full antialiased`}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: criticalCss }} />
      </head>
      <body className="critical-shell min-h-full flex flex-col">
        <StructuredData />
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <Footer />
        <CallWidget />
      </body>
    </html>
  );
}
