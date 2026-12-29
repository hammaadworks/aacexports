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
  title: "RASIKH Global Resources | Madanapalli White & Granite Exports",
  description:
    "Square blocks. Zero guesswork. Madanapalli White (Viscont White), Jet Black, Kuppam Green, and Black Galaxy granite blocks and slabs from South India.",
  keywords: [
    "Madanapalli White granite",
    "Madanapalle White granite",
    "Viscont White granite exporter",
    "Silver Cloud granite India",
    "Jet Black granite blocks",
    "Kuppam Green granite slabs",
    "Black Galaxy granite Andhra Pradesh",
    "South India granite exporter",
    "HS 2516.11 granite blocks",
    "RASIKH Global Resources",
    "Bengaluru granite exports",
  ],
  category: "Natural Stone & Granite Exports",
  alternates: {
    canonical: "/rasikh",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 36'%3E%3Cpath d='M18 3L31 10.5L18 18L5 10.5L18 3Z' fill='%237D9674'/%3E%3Cpath d='M5 10.5L18 18V33L5 25.5V10.5Z' fill='%231E3021'/%3E%3Cpath d='M31 10.5L18 18V33L31 25.5V10.5Z' fill='%23141A16'/%3E%3C/svg%3E",
        type: "image/svg+xml",
      },
    ],
  },
  openGraph: {
    title: "RASIKH Global Resources | Madanapalli White & Granite Exports",
    description:
      "Square blocks. Zero guesswork. Madanapalli White, Jet Black, Kuppam Green, and Black Galaxy granite blocks and slabs inspected wet and dry.",
    url: "/rasikh",
    siteName: "RASIKH Global Resources",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/rasikh/about-yard.webp",
        width: 1600,
        height: 900,
        alt: "South Indian granite quarry yard with stacked dimensional blocks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RASIKH Global Resources | Granite Blocks & Slabs",
    description:
      "Square blocks. Zero guesswork. South Indian granite blocks and slabs with wet & dry lot proof.",
    images: ["/rasikh/about-yard.webp"],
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
