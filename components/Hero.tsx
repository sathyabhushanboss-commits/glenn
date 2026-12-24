import Image from "next/image";
import type { CSSProperties } from "react";
import { Button } from "./Button";
import { site } from "@/lib/site";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section className="relative flex h-[78svh] min-h-[540px] max-h-[760px] items-center overflow-hidden bg-ink">
      <Image
        src="/images/living-sunlit.webp"
        alt="A sunlit living room designed by Glenn Interior in Bengaluru"
        fill
        priority
        quality={90}
        sizes="100vw"
        className="animate-ken-burns object-cover"
      />
      {/* Even dark wash so the text stays readable on any part of the photo */}
      <div className="absolute inset-0 bg-ink/55" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 md:px-8">
        <p
          className="animate-rise-in font-display text-2xl font-extrabold tracking-[0.12em] text-paper sm:text-3xl"
          style={delay(0)}
        >
          GLENN <span className="text-ember">INTERIOR</span>
        </p>
        <h1
          className="animate-rise-in mt-5 max-w-3xl font-display text-4xl font-bold leading-tight text-paper sm:text-5xl md:text-6xl"
          style={delay(150)}
        >
          Home interiors designed around you.
        </h1>
        <p
          className="animate-rise-in mt-5 max-w-xl text-lg leading-relaxed text-paper/90"
          style={delay(300)}
        >
          Design, in-house manufacturing and installation for homes across
          Bengaluru and Karnataka since {site.since}.
        </p>
        <div className="animate-rise-in mt-8 flex flex-wrap gap-3" style={delay(450)}>
          <Button href="/contact">Get a Free Consultation</Button>
          <Button href="/portfolio" variant="light">
            View Our Work
          </Button>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        aria-hidden
        className="absolute bottom-6 left-1/2 hidden h-10 w-6 -translate-x-1/2 justify-center rounded-full border-2 border-paper/60 pt-2 md:flex"
      >
        <span className="animate-scroll-cue block h-2 w-1 rounded-full bg-paper" />
      </div>
    </section>
  );
}
