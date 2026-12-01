import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactStrip } from "@/components/HomeSections";
import { processSteps, stats } from "@/lib/data";
import { buildMetadata, baseKeywords } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About Glenn Interior | Interior Design Company in Bangalore",
  description:
    "Since 2003, Glenn Interior has designed, manufactured and installed home interiors across Bengaluru — all under one roof.",
  path: "/about",
  keywords: baseKeywords,
});

const container = "mx-auto max-w-7xl px-4 sm:px-6 md:px-8";

const values = [
  { title: "Function first", text: "Spaces designed around how people actually live." },
  { title: "Made for you", text: "Custom solutions created around individual needs." },
  { title: "Built to last", text: "Materials, finishes and craftsmanship chosen for everyday life." },
  { title: "Cost effective", text: "Considered choices that respect your budget without cutting corners." },
];

export default function AboutPage() {
  return (
    <>
      {/* Our story */}
      <section className="bg-paper py-16 md:py-20">
        <div className={`${container} grid items-center gap-10 md:grid-cols-2 md:gap-16`}>
          <div>
            <SectionHeading
              as="h1"
              label="About us"
              title="Design, manufacturing and installation under one roof."
              intro={`Since ${site.since}, we have designed, manufactured, assembled and installed interiors for homes across Bengaluru. Every project follows a custom, quality-first and cost-effective approach, backed by our own manufacturing unit.`}
            />
            <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl font-bold text-ink">
                    {s.value}
                    {s.suffix}
                  </dd>
                  <p className="mt-1 text-sm text-ink/70">{s.label}</p>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src="/images/living-warm-lounge.webp"
              alt="A warm living room designed by Glenn Interior"
              fill
              priority
              quality={85}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* In-house manufacturing */}
      <section className="bg-warm py-16 md:py-20">
        <div className={`${container} grid items-center gap-10 md:grid-cols-2 md:gap-16`}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg md:order-first">
            <Image
              src="/images/vanity-joinery.webp"
              alt="Custom joinery made in Glenn Interior's own facility"
              fill
              quality={85}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <SectionHeading
            label="In-house manufacturing"
            title="Made by us. Built for you."
            intro="Because we manufacture in-house, we control customisation, quality, finishing, timelines and cost from start to finish."
          />
        </div>
      </section>

      {/* Values */}
      <section className="bg-paper py-16 md:py-20">
        <div className={container}>
          <SectionHeading label="Our approach" title="What we believe in." />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-lg border border-ink/10 p-6">
                <h3 className="font-display text-lg font-bold text-ink">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-warm py-16 md:py-20">
        <div className={container}>
          <SectionHeading label="How we work" title="From idea to handover." />
          <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <li key={step.number} className="rounded-lg bg-paper p-6">
                <span className="text-sm font-semibold text-ember">{step.number}</span>
                <h3 className="mt-2 font-display text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContactStrip />
    </>
  );
}
