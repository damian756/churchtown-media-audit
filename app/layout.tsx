import type { Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import JsonLd from "./components/JsonLd";
import { rootMetadata } from "@/lib/seo";
import { siteGraph } from "@/lib/schema";

/**
 * Two faces, the files Well Tendered serves (7 Dec 2026): Inter for text, labels and buttons, Bricolage Grotesque for
 * headlines. Both are variable fonts under the SIL Open Font Licence (app/fonts/OFL-*.txt).
 */
const sans = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  variable: "--font-sans",
  display: "swap",
  weight: "100 900",
});
const head = localFont({
  src: "./fonts/bricolage-grotesque-latin-opsz-normal.woff2",
  variable: "--font-head",
  display: "swap",
  weight: "200 800",
});

export const viewport: Viewport = {
  themeColor: "#f5f3ef",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata = rootMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${sans.variable} ${head.variable} scroll-smooth`}>
      <head>
        <script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="Vjz4nA8LqwXN3ma/wV/sWg"
          async
        />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:bg-white focus:px-3 focus:py-2">
          Skip to content
        </a>
        <JsonLd data={siteGraph()} />
        <div className="wrap">
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
