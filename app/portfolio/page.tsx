import type { Metadata } from "next";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { buildMetadata, baseKeywords } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Interior Design Portfolio | Home Interiors in Bangalore & Karnataka",
  description:
    "Browse home interior projects by Glenn Interior: full homes, modular kitchens, living rooms, bedrooms and villas delivered across Bengaluru and Karnataka.",
  path: "/portfolio",
  keywords: baseKeywords,
});

export default function PortfolioPage() {
  return (
    <section className="bg-paper py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <SectionHeading
          as="h1"
          label="Portfolio"
          title="Our recent work."
          intro="A selection of homes designed around the people who live in them."
        />
        <div className="mt-10">
          <PortfolioGrid />
        </div>
      </div>
    </section>
  );
}
