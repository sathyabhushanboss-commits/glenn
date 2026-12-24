import type { Metadata } from "next";
import { karnatakaCities, site } from "./site";

const defaultOgImage = `${site.url}/images/og-image.webp`;

export function buildMetadata({
  title,
  description,
  path,
  keywords,
  ogImage,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
}): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: ogImage ?? defaultOgImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage ?? defaultOgImage],
    },
  };
}

// Search phrases people use, for Bengaluru first and then the rest of Karnataka.
const bengaluruKeywords = [
  "Interior Designers in Bangalore",
  "Interior Designers in Bengaluru",
  "Best Interior Designers in Bangalore",
  "Top Interior Designers in Bengaluru",
  "Residential Interior Designers Bangalore",
  "Home Interior Designers Bangalore",
  "Home Interiors Bangalore",
  "Interior Design Company in Bangalore",
  "Interior Decorators in Bangalore",
  "Villa Interior Designers Bangalore",
  "Apartment Interior Designers Bangalore",
  "2BHK Interior Design Bangalore",
  "3BHK Interior Design Bangalore",
  "Modular Kitchen Designers Bangalore",
  "Modular Kitchen Manufacturers Bangalore",
  "Wardrobe Designers Bangalore",
  "Living Room Interior Designers Bangalore",
  "Bedroom Interior Designers Bangalore",
  "Home Office Interior Design Bangalore",
  "Office Interior Designers Bangalore",
  "Custom Furniture Manufacturers Bangalore",
  "Turnkey Interior Designers Bangalore",
  "Affordable Interior Designers Bangalore",
  "Luxury Interior Designers Bangalore",
];

const karnatakaKeywords = [
  "Interior Designers in Karnataka",
  "Best Interior Designers in Karnataka",
  "Home Interior Designers Karnataka",
  "Residential Interior Designers Karnataka",
  "Modular Kitchen Designers Karnataka",
  "Turnkey Interior Contractors Karnataka",
  ...karnatakaCities.slice(0, 12).map((city) => `Interior Designers in ${city}`),
  ...["Mysuru", "Mangaluru", "Hubballi", "Belagavi"].map((city) => `Modular Kitchen ${city}`),
];

export const baseKeywords = [...bengaluruKeywords, ...karnatakaKeywords];

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    image: defaultOgImage,
    telephone: site.phoneRaw,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "29th, 34th Cross Rd, Purnapragnya Layout, Poornapragna Housing Society Layout",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560061",
      addressCountry: "IN",
    },
    url: site.url,
    areaServed: [
      { "@type": "City", name: "Bengaluru" },
      ...karnatakaCities.map((name) => ({ "@type": "City", name })),
      { "@type": "State", name: "Karnataka" },
    ],
    foundingDate: "2003",
    slogan: "Design • Manufacture • Assemble • Install",
    description:
      "Residential interior designers in Bengaluru, Karnataka since 2003. Full home interiors, modular kitchens, wardrobes, bedrooms, living rooms and turnkey projects, designed and manufactured in-house, for homes across Bengaluru and Karnataka.",
    knowsAbout: [
      "Residential interior design",
      "Modular kitchens",
      "Wardrobes",
      "Custom furniture manufacturing",
      "Turnkey interiors",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Interior design services",
      itemListElement: [
        "Full Home Interiors",
        "Modular Kitchen & Living Room",
        "Bedroom & Home Office",
        "Turnkey Projects",
      ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: `${site.url}/favicon.ico`,
    foundingDate: "2003",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phoneRaw,
      contactType: "customer service",
      areaServed: "IN",
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    publisher: { "@id": `${site.url}/#organization` },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function faqJsonLd(faqs: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
