import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "./Button";
import { SectionHeading } from "./SectionHeading";
import { services, stats, testimonials } from "@/lib/data";
import { serviceAreaGroups, site } from "@/lib/site";

const container = "mx-auto max-w-7xl px-4 sm:px-6 md:px-8";

/* ── About + key numbers ─────────────────────────────────────────────── */
export function AboutIntro() {
  return (
    <section className="bg-paper py-20 md:py-24">
      <div className={`${container} grid items-center gap-10 md:grid-cols-2 md:gap-16`}>
        <div>
          <SectionHeading
            label="About us"
            title="Designed, made and installed by one team."
            intro="For over two decades, Glenn Interior has created custom interiors for homes across Bengaluru. Design, manufacturing and installation happen under one roof, so quality, finish and cost stay in our control."
          />
          <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4">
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
          <div className="mt-10">
            <Button href="/about" variant="outline">
              More about us
            </Button>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
          <Image
            src="/images/living-wood-panel.webp"
            alt="Living room with custom wood panelling by Glenn Interior"
            fill
            quality={85}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

/* ── Lavish living gallery ───────────────────────────────────────────── */
const lavish = [
  { src: "/images/living-arched-windows.webp", title: "Elegant Living Room" },
  { src: "/images/bedroom-luxury.webp", title: "Luxury Master Bedroom" },
  { src: "/images/kitchen-white-island.webp", title: "Modern Island Kitchen" },
  { src: "/images/living-white-luxe.webp", title: "Bright Family Lounge" },
  { src: "/images/dining-green.webp", title: "Dining Space" },
  { src: "/images/living-open-plan.webp", title: "Open-Plan Living" },
];

export function LavishLiving() {
  return (
    <section className="bg-warm py-20 md:py-24">
      <div className={container}>
        <SectionHeading
          label="Lavish living"
          title="Interiors made for everyday luxury."
          intro="A few of the spaces we love to create."
        />
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lavish.map((item) => (
            <figure key={item.src}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-ink/5">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  quality={85}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 font-medium text-ink">{item.title}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10">
          <Button href="/portfolio" variant="outline">
            See full portfolio
          </Button>
        </div>
      </div>
    </section>
  );
}

/* ── Services ────────────────────────────────────────────────────────── */
export function ServicesOverview() {
  return (
    <section className="bg-paper py-20 md:py-24">
      <div className={container}>
        <SectionHeading
          label="Our services"
          title="What we do."
          intro="Everything is designed and manufactured in-house."
        />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Link
              key={service.slug}
              href="/services"
              className="group block overflow-hidden rounded-lg border border-ink/10 bg-paper"
            >
              <div className="relative aspect-[4/3] bg-ink/5">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  quality={85}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-bold text-ink group-hover:text-ember">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{service.short}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Testimonials (static, no slider) ────────────────────────────────── */
export function ClientWords() {
  return (
    <section className="bg-warm py-20 md:py-24">
      <div className={container}>
        <SectionHeading label="Testimonials" title="What our clients say." />
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <blockquote
              key={t.id}
              className="rounded-lg border border-ink/10 bg-paper p-6 text-lg leading-relaxed text-ink"
            >
              &ldquo;{t.quote}&rdquo;
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Areas we serve ──────────────────────────────────────────────────── */
export function ServiceAreas() {
  return (
    <section className="bg-paper py-20 md:py-24">
      <div className={container}>
        <SectionHeading
          label="Areas we serve"
          title="Interior designers across Bengaluru."
          intro="We take up home interior projects in all major localities of the city."
        />
        <dl className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
          {serviceAreaGroups.map((group) => (
            <div key={group.region} className="grid gap-2 py-5 md:grid-cols-[180px_1fr] md:gap-8">
              <dt className="font-display text-base font-bold text-ink">{group.region} Bengaluru</dt>
              <dd className="text-[15px] leading-relaxed text-ink/75">{group.areas.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ── Closing call to action ──────────────────────────────────────────── */
export function ContactStrip() {
  return (
    <section className="bg-ink py-16 md:py-20">
      <div className={`${container} flex flex-col items-start justify-between gap-8 md:flex-row md:items-center`}>
        <div>
          <h2 className="font-display text-3xl font-bold text-paper sm:text-4xl">
            Planning your home interiors?
          </h2>
          <p className="mt-3 text-lg text-paper/80">
            Talk to us for a free consultation.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Get a Free Consultation</Button>
          <Button href={site.phoneHref} variant="light">
            <Phone size={16} /> {site.phone}
          </Button>
        </div>
      </div>
    </section>
  );
}
