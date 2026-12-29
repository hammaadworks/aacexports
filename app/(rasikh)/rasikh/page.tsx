import { RasikhShowcase } from "@/components/rasikh/RasikhShowcase";
import {
  MADANAPALLI_SPOTLIGHT,
  RASIKH_CONFIG,
  STONE_SPECIMENS,
} from "@/lib/rasikh/data";
import React from "react";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://aacexports.in/rasikh#webpage",
      url: "https://aacexports.in/rasikh",
      name: "RASIKH Global Resources | Madanapalli White & Granite Exports",
      description:
        "Square blocks. Zero guesswork. Dimensional granite blocks, finished slabs, and Madanapalli White (Viscont White) exports from South India.",
      inLanguage: "en",
      isPartOf: {
        "@type": "WebSite",
        name: "Al Ahmad Continental",
        url: "https://aacexports.in",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://aacexports.in/rasikh#organization",
      name: RASIKH_CONFIG.legalName,
      alternateName: RASIKH_CONFIG.brandName,
      url: "https://aacexports.in/rasikh",
      description:
        "Dimensional rough granite blocks, finished slabs, and natural stones sourced across South India from Bengaluru. Name reserved (MCA), incorporation in progress.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      parentOrganization: {
        "@type": "Organization",
        name: RASIKH_CONFIG.parentLabel,
        url: "https://aacexports.in",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: `+${RASIKH_CONFIG.whatsappNumber}`,
        availableLanguage: ["English"],
      },
    },
    {
      "@type": "ItemList",
      name: "South Indian Granite Varieties",
      itemListElement: STONE_SPECIMENS.map((stone, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Product",
          name: stone.altName
            ? `${stone.name} (${stone.altName})`
            : stone.name,
          description: `${stone.tagline} Origin: ${stone.origin}. Formats: ${stone.formats.join(", ")}. Finishes: ${stone.finishes.join(", ")}.`,
          image: `https://aacexports.in${stone.image.replace(/^\/aacexports/, "")}`,
          category: "Natural Granite",
          material: "Granite",
          countryOfOrigin: { "@type": "Country", name: "India" },
          brand: { "@type": "Brand", name: RASIKH_CONFIG.brandName },
        },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you share both wet and dry granite block photos before dispatch?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. High-resolution wet and dry face photos along with real block dimensions and cubic-metre measurements are sent on WhatsApp before you confirm any lot.",
          },
        },
        {
          "@type": "Question",
          name: "What formats is Madanapalli White (Viscont White) available in?",
          acceptedAnswer: {
            "@type": "Answer",
            text: MADANAPALLI_SPOTLIGHT.body,
          },
        },
        {
          "@type": "Question",
          name: "Which granite formats and HS code do you supply?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Dimensional rough granite blocks (HS 2516.11), 20mm and 30mm gangsaw or cutter slabs, monuments, and cut-to-size stone with fumigated seaworthy packing and FCL/LCL container loading photos.",
          },
        },
      ],
    },
  ],
};

export default function RasikhPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <RasikhShowcase />
    </>
  );
}
