import { stats } from "@/lib/data";

/**
 * Key numbers with a one-line explanation each. Plain markup (no hidden
 * duplicate labels), so copied or read-aloud text says each thing once:
 * "20+ Years of Experience. Designing and building interiors ...".
 */
export function StatsGrid({ className = "" }: { className?: string }) {
  return (
    <ul className={`grid grid-cols-1 gap-6 xs:grid-cols-2 ${className}`}>
      {stats.map((s) => (
        <li key={s.label} className="border-l-2 border-ember pl-4">
          <p className="font-display text-3xl font-bold text-ink">
            {s.value}
            {s.suffix}
            <span className="sr-only"> </span>
            <span className="mt-1 block font-body text-sm font-semibold text-ink">{s.label}</span>
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-ink/65">{s.detail}</p>
        </li>
      ))}
    </ul>
  );
}
