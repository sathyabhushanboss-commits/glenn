import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import {
  AboutIntro,
  ClientWords,
  ContactStrip,
  LavishLiving,
  ServiceAreas,
  ServicesOverview,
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
      <AboutIntro />
      <LavishLiving />
      <ServicesOverview />
      <ClientWords />
      <ServiceAreas />
      <ContactStrip />
    </>
  );
}
