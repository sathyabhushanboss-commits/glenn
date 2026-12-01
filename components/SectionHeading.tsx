import type { ReactNode } from "react";

/** Small label + heading + optional intro line, used at the top of every section. */
export function SectionHeading({
  label,
  title,
  intro,
  center = false,
  as: Tag = "h2",
}: {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  center?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ember">{label}</p>
      <Tag className="mt-3 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
        {title}
      </Tag>
      {intro && <p className="mt-4 text-lg leading-relaxed text-ink/75">{intro}</p>}
    </div>
  );
}
