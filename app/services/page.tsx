import type { Metadata } from "next";
import { ServicesList } from "@/components/ServicesList";
import { SectionHeading } from "@/components/SectionHeading";
import { buildMetadata, baseKeywords } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Home Interior Design Services in Bangalore & Karnataka | Glenn Interior",
  description:
    "Home interior design services in Bengaluru and Karnataka: full home interiors, modular kitchens, living rooms, bedrooms, wardrobes, home offices and turnkey projects, designed and manufactured in-house.",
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
