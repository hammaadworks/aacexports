import { AppFooter } from "@/components/layout/AppFooter";
import { AppHeader } from "@/components/layout/AppHeader";
import { Navbar } from "@/components/layout/Navbar";
import { Providers } from "@/components/providers";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import React from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Al Ahmad Continental | Global Merchandise Exports",
  description:
    "Established in 1996. Premier exporter of Natural Stones, Fresh Produce, Food Ingredients, and Iron & Steel. Delivering trust and quality globally.",
  icons: {
    icon: [
      { url: "/brandkit/favicons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/brandkit/favicons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/brandkit/favicons/favicon.ico",
    apple: "/brandkit/favicons/apple-touch-icon.png",
  },
  manifest: "/brandkit/favicons/site.webmanifest",
};

export default function AacLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary`}
    >
      <Providers>
        <AppHeader />
        <main className="min-h-screen lg:pt-4">{children}</main>
        <AppFooter />
        <Navbar />
      </Providers>
    </div>
  );
}
