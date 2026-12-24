import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Factory,
  Handshake,
  Palette,
  Phone,
  Ruler,
  ShieldCheck,
} from "lucide-react";
import { Button } from "./Button";
import { SectionHeading } from "./SectionHeading";
import {
  brandPartners,
  portfolioProjects,
  processPhases,
  processSteps,
  services,
  stats,
  testimonials,
} from "@/lib/data";
import { serviceAreaGroups, site } from "@/lib/site";

const container = "mx-auto max-w-7xl px-4 sm:px-6 md:px-8";
const yearsInBusiness = new Date().getFullYear() - site.since;

/* -- 1. Who we are: since when, and what sets us apart ------------------- */
export function AboutIntro() {
  return (
    <section className="bg-paper py-20 md:py-24">
      <div className={`${container} grid items-center gap-10 md:grid-cols-2 md:gap-16`}>
        <div>
          <SectionHeading
            label="Who we are"
            title={`Building Bengaluru homes since ${site.since}.`}
            intro={`For ${yearsInBusiness} years, Glenn Interior has designed, manufactured and installed custom home interiors. Design, manufacturing and installation all happen in-house, so quality, finish and cost stay in our control from start to finish.`}
          />
          <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="border-l-2 border-ember pl-4">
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

/* -- 2. What we do: the four services ------------------------------------ */
export function ServicesOverview() {
  return (
    <section className="bg-warm py-20 md:py-24">
      <div className={container}>
        <SectionHeading
          label="What we do"
          title="Complete interiors for every room of your home."
          intro="Four services, all designed and manufactured in-house."
        />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Link
              key={service.slug}
              href="/services"
              className="group flex flex-col overflow-hidden rounded-lg border border-ink/10 bg-paper"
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
                <span className="absolute left-4 top-4 rounded-full bg-paper px-3 py-1 text-xs font-bold text-ink">
                  0{i + 1}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold text-ink group-hover:text-ember">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{service.short}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-ink/80">
                  {service.benefits.slice(0, 3).map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
                      {b}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-ember">
                  Learn more <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -- 3. How we work: 8 steps in three phases ----------------------------- */
export function HowWeWork() {
  return (
    <section className="bg-ink py-20 md:py-24">
      <div className={container}>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ember">How we work</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold leading-tight text-paper sm:text-4xl">
          From first meeting to handover, in 8 clear steps.
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-paper/75">
          You always know what stage your home is at and what comes next.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[2fr_1fr_1fr] lg:gap-6">
          {processPhases.map((phase, p) => (
            <div key={phase.name}>
              <div className="flex items-center gap-3 border-b border-paper/15 pb-3">
                <span className="font-display text-sm font-bold uppercase tracking-[0.18em] text-ember">
                  Phase {p + 1}
                </span>
                <span className="font-display text-lg font-bold text-paper">{phase.name}</span>
              </div>
              <ol
                className={`mt-6 grid gap-4 sm:grid-cols-2 ${
                  phase.steps.length === 4 ? "lg:grid-cols-2" : "lg:grid-cols-1"
                }`}
              >
                {phase.steps.map((num) => {
                  const step = processSteps.find((s) => s.number === num)!;
                  return (
                    <li key={num} className="rounded-lg bg-paper/5 p-5 ring-1 ring-paper/10">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ember font-display text-sm font-bold text-paper">
                        {step.number}
                      </span>
                      <h3 className="mt-4 font-display text-lg font-bold text-paper">{step.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-paper/70">{step.description}</p>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Button href="/contact">Start with step 1: a free consultation</Button>
        </div>
      </div>
    </section>
  );
}

/* -- 4. What we offer: why choose us ------------------------------------- */
const offerings = [
  {
    icon: Handshake,
    title: "Free design consultation",
    text: "We visit, listen and suggest a plan for your space and budget before you commit to anything.",
  },
  {
    icon: Ruler,
    title: "Custom, made-to-measure design",
    text: "Every unit is designed to fit your exact room, not adjusted from a standard catalogue.",
  },
  {
    icon: Factory,
    title: "Our own manufacturing unit",
    text: "Furniture is built and pre-assembled in our facility, so finish and quality stay in our hands.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted, branded materials",
    text: "Boards, laminates, hardware and appliances from brands like Hettich, Blum, Centuryply and Häfele.",
  },
  {
    icon: CalendarCheck,
    title: "Clear timelines and costs",
    text: "A defined scope and schedule agreed up front, with one team accountable for delivering it.",
  },
  {
    icon: Palette,
    title: "One point of contact",
    text: "A single team handles design, production and installation. No juggling separate vendors.",
  },
];

export function WhatWeOffer() {
  return (
    <section className="bg-paper py-20 md:py-24">
      <div className={container}>
        <SectionHeading
          label="What we offer"
          title="What you get when you work with us."
          intro="The reasons homeowners across Bengaluru have trusted us for over two decades."
        />
        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {offerings.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-ember/10 text-ember">
                <Icon size={22} />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink/70">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -- 5. Brand partners marquee ------------------------------------------- */
export function BrandPartners() {
  const loop = [...brandPartners, ...brandPartners];
  return (
    <section className="border-y border-ink/10 bg-paper py-14 md:py-16">
      <div className={container}>
        <SectionHeading center label="Brand partners" title="Our trusted brand partners." />
      </div>
      <div className="marquee group relative mt-10 overflow-hidden">
        <ul className="marquee-track flex w-max items-center gap-14 group-hover:[animation-play-state:paused] md:gap-20">
          {loop.map((b, i) => (
            <li key={`${b.file}-${i}`} aria-hidden={i >= brandPartners.length} className="shrink-0">
              <Image
                src={`/images/brands/${b.file}.png`}
                alt={i < brandPartners.length ? b.name : ""}
                width={b.w}
                height={b.h}
                className="h-12 w-auto object-contain md:h-14"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* -- 6. What we've done: selected projects ------------------------------- */
const featuredIds = [
  "contemporary-residence",
  "warm-minimal-kitchen",
  "luxe-master-bedroom",
  "contemporary-villa",
  "luxury-kitchen",
  "complete-home-transformation",
];

export function LavishLiving() {
  const featured = featuredIds
    .map((id) => portfolioProjects.find((p) => p.id === id))
    .filter((p) => p !== undefined);

  return (
    <section className="bg-warm py-20 md:py-24">
      <div className={container}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            label="What we've done"
            title="5000+ homes delivered. Here are a few."
            intro="Apartments, villas and independent homes, each designed and built by our own team."
          />
          <Button href="/portfolio" variant="outline" className="shrink-0">
            See full portfolio
          </Button>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <figure key={project.id} className="overflow-hidden rounded-lg bg-paper">
              <div className="relative aspect-[4/3] bg-ink/5">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  quality={85}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ember">
                  {project.category.join(" · ")}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-ink">{project.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{project.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -- Testimonials (static, no slider) ------------------------------------ */
export function ClientWords() {
  return (
    <section className="bg-paper py-20 md:py-24">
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

/* -- Areas we serve ------------------------------------------------------ */
export function ServiceAreas() {
  return (
    <section className="bg-warm py-20 md:py-24">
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

/* -- Closing call to action ---------------------------------------------- */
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
