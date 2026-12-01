import Image from "next/image";
import { Button } from "./Button";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative flex h-[78svh] min-h-[540px] max-h-[760px] items-center bg-ink">
      <Image
        src="/images/living-sunlit.webp"
        alt="A sunlit living room designed by Glenn Interior in Bengaluru"
        fill
        priority
        quality={90}
        sizes="100vw"
        className="object-cover"
      />
      {/* Even dark wash so the text stays readable on any part of the photo */}
      <div className="absolute inset-0 bg-ink/55" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 md:px-8">
        <p className="font-display text-2xl font-extrabold tracking-[0.12em] text-paper sm:text-3xl">
          GLENN <span className="text-ember">INTERIOR</span>
        </p>
        <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-tight text-paper sm:text-5xl md:text-6xl">
          Home interiors designed around you.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-paper/90">
          Design, in-house manufacturing and installation for homes across
          Bengaluru since {site.since}.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/contact">Get a Free Consultation</Button>
          <Button href="/portfolio" variant="light">
            View Our Work
          </Button>
        </div>
      </div>
    </section>
  );
}
