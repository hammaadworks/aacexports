import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import React from "react";
import "./rasikh.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-rasikh-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-rasikh-body",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-rasikh-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RASIKH Global Resources — Granite Blocks, Slabs & Natural Stone Exports",
  description:
    "Dimensional rough granite blocks, precision-finished slabs, and natural stones sourced across South India for global architectural supply. Direct WhatsApp enquiries.",
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 36'%3E%3Cpath d='M18 3L31 10.5L18 18L5 10.5L18 3Z' fill='%237D9674'/%3E%3Cpath d='M5 10.5L18 18V33L5 25.5V10.5Z' fill='%231E3021'/%3E%3Cpath d='M31 10.5L18 18V33L31 25.5V10.5Z' fill='%23141A16'/%3E%3C/svg%3E",
        type: "image/svg+xml",
      },
    ],
  },
  openGraph: {
    title: "RASIKH Global Resources — Natural Stone & Granite Exports",
    description:
      "Jet Black, Kuppam Green, and Black Galaxy dimensional granite blocks and slabs sourced with lot-level inspection.",
    images: ["/rasikh/about-yard.webp"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F6F7F2",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RasikhLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`rasikh-shell ${bricolage.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      {children}
    </div>
  );
}
