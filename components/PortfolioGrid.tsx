"use client";

import Image from "next/image";
import { useState } from "react";
import { portfolioFilters, portfolioProjects, type PortfolioCategory } from "@/lib/data";

export function PortfolioGrid() {
  const [filter, setFilter] = useState<"ALL" | PortfolioCategory>("ALL");
  const shown =
    filter === "ALL"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category.includes(filter));

  return (
    <div>
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {portfolioFilters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium ${
              filter === f
                ? "border-ember bg-ember text-paper"
                : "border-ink/15 text-ink hover:border-ink/40"
            }`}
          >
            {f === "ALL" ? "All" : f}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((project) => (
          <article key={project.id}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-ink/5">
              <Image
                src={project.image}
                alt={project.title}
                fill
                quality={85}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.15em] text-ember">
              {project.category.join(" · ")}
            </p>
            <h2 className="mt-1 font-display text-lg font-bold text-ink">{project.title}</h2>
            <p className="mt-1 text-sm text-ink/60">{project.location}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">{project.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
