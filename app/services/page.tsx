import type { Metadata } from "next";
import { ServicesList } from "@/components/ServicesList";
import { SectionHeading } from "@/components/SectionHeading";
import { buildMetadata, baseKeywords } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Residential Interior Design Services | Glenn Interior",
  description:
    "Residential interior design services in Bengaluru — full home interiors, modular kitchens and living rooms, bedrooms and home offices, and turnkey projects, all designed and manufactured in-house.",
  path: "/services",
  keywords: baseKeywords,
});

export default function ServicesPage() {
  return (
    <section className="bg-paper py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <SectionHeading
          as="h1"
          label="Services"
          title="What we do."
          intro="From a single modular kitchen to a complete home, we handle design, manufacturing, assembly and installation, all in-house."
        />
        <div className="mt-14">
          <ServicesList />
        </div>
      </div>
    </section>
  );
}
