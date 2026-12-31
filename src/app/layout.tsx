import type { Metadata } from "next";
import { Figtree, Noto_Serif } from "next/font/google";
import localFont from "next/font/local";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const serif = Noto_Serif({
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
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Deeply Well Daughters — a community for women across generations",
    template: "%s",
  },
  description:
    "Deeply Well Daughters, LLC is a community for women across generations. Say Grace — A Dinner Invitation is our signature dinner in Charlotte.",
  openGraph: {
    siteName: SITE_NAME,
    images: [{ url: "/og.jpg", width: 1200, height: 630, type: "image/jpeg" }],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${serif.variable} ${sans.variable} ${hand.variable}`}>{children}</body>
    </html>
  );
}
