import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";

const serif = Instrument_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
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
  themeColor: "#f2ece2",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
