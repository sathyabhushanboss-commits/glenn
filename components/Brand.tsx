import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

/**
 * Logo mark + the company name as real text, so the name always reads
 * clearly at any size instead of being shrunk inside the logo image.
 */
export function Brand({
  tone = "dark",
  size = "md",
  onClick,
}: {
  /** "dark" = dark text for light backgrounds, "light" = white text. */
  tone?: "dark" | "light";
  size?: "md" | "lg";
  onClick?: () => void;
}) {
  const mark = size === "lg" ? "h-12" : "h-10 md:h-11";
  const name = size === "lg" ? "text-3xl" : "text-xl md:text-2xl";

  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${site.name} home`}
      className="inline-flex items-center gap-3"
    >
      <Image
        src={tone === "dark" ? "/images/logo-mark-dark.webp" : "/images/logo-mark-light.webp"}
        alt=""
        width={443}
        height={619}
        priority
        className={`${mark} w-auto`}
      />
      <span className="leading-none">
        <span
          className={`block font-display font-extrabold tracking-[0.08em] ${name} ${
            tone === "dark" ? "text-ink" : "text-paper"
          }`}
        >
          GLENN
        </span>
        <span className="mt-1 block text-xs font-bold tracking-[0.4em] text-ember">
          INTERIOR
        </span>
      </span>
    </Link>
  );
}
