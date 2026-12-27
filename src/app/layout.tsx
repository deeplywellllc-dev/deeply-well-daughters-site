import type { Metadata } from "next";
import { Cormorant_Garamond, Figtree } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
});

const sans = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

const hand = localFont({
  src: [
    { path: "../fonts/Caveat-Medium.ttf", weight: "500", style: "normal" },
    { path: "../fonts/Caveat-SemiBold.ttf", weight: "600", style: "normal" },
  ],
  variable: "--font-hand",
});

export const metadata: Metadata = {
  title: "Deeply Well Daughters · Charlotte",
  description:
    "Deeply Well Daughters, LLC is a Charlotte hospitality house gathering women across generations around one unhurried table, with Say Grace table goods to bring that warmth home.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <meta property="og:title" content="Deeply Well Daughters" />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body className={`${serif.variable} ${sans.variable} ${hand.variable}`}>{children}</body>
    </html>
  );
}
