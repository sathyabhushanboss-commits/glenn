import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import {
  AboutIntro,
  BrandPartners,
  ClientWords,
  HowWeWork,
  ContactStrip,
  Faq,
  LavishLiving,
  ServiceAreas,
  ServicesOverview,
  WhatWeOffer,
} from "@/components/HomeSections";
import { buildMetadata, baseKeywords, faqJsonLd } from "@/lib/seo";
import { faqs } from "@/lib/data";

export const metadata: Metadata = buildMetadata({
  title: "Glenn Interior | Best Home Interior Designers in Bangalore & Karnataka",
  description:
    "Glenn Interior: residential interior designers in Bengaluru since 2003. 5000+ homes, modular kitchens, wardrobes and turnkey interiors, made in-house, across Bengaluru and Karnataka. Free consultation.",
  path: "/",
  keywords: baseKeywords,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutIntro />        {/* Who we are + since when */}
      <ServicesOverview />  {/* What we do */}
      <HowWeWork />         {/* How we do it, step by step */}
      <WhatWeOffer />       {/* What we offer */}
      <BrandPartners />     {/* Brands we build with */}
      <LavishLiving />      {/* What we have done */}
      <ClientWords />
      <ServiceAreas />
      <Faq />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
      />
      <ContactStrip />
      <RevealOnScroll />
    </>
  );
}
