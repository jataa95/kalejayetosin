import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist, Geist_Mono } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Geist({
  subsets: ["latin", "latin-ext", "vietnamese"],
  variable: "--font-sans",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin", "latin-ext", "vietnamese"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tosin Kalejaye — Painter & textile artist",
  description:
    "Tosin Kalejaye (b. 1992) is a Nigerian contemporary artist working across painting and textile — Aṣọ-Òkè, Ghana Must Go weave, jute, oil and charcoal — on identity, memory, migration and belonging.",
  openGraph: {
    title: "Tosin Kalejaye — Painter & textile artist",
    description:
      "Painting and textile works on Black identity, cultural memory, migration and belonging.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0a08",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <noscript>
          <style>{`.preloader{display:none!important}[data-reveal],[data-word]{opacity:1!important;transform:none!important}.hero [data-rise],.loom-strip-in,.loom-caption{transform:none!important;opacity:1!important}.loom-seam{clip-path:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
