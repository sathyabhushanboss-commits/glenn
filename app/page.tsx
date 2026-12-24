import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import {
  AboutIntro,
  BrandPartners,
  ClientWords,
  HowWeWork,
  ContactStrip,
  LavishLiving,
  ServiceAreas,
  ServicesOverview,
  WhatWeOffer,
} from "@/components/HomeSections";
import { buildMetadata, baseKeywords } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Glenn Interior | Residential Interior Designers in Bangalore",
  description:
    "Glenn Interior designs, manufactures and installs home interiors in Bengaluru. Custom design, in-house manufacturing, since 2003.",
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
      <ContactStrip />
    </>
  );
}
