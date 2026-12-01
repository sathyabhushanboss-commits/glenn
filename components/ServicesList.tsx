import Image from "next/image";
import { Check } from "lucide-react";
import { services } from "@/lib/data";

export function ServicesList() {
  return (
    <div className="divide-y divide-ink/10">
      {services.map((service) => (
        <article key={service.slug} id={service.slug} className="py-14 first:pt-0">
          <div className="grid gap-6 md:grid-cols-2 md:gap-12">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                {service.title}
              </h2>
              <p className="mt-3 text-lg text-ink/80">{service.short}</p>
            </div>
            <div>
              <p className="leading-relaxed text-ink/75">{service.description}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-ink">
                    <Check size={16} className="mt-0.5 shrink-0 text-ember" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {service.gallery.map((src, i) => (
              <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-lg bg-ink/5">
                <Image
                  src={src}
                  alt={`${service.title} by Glenn Interior, photo ${i + 1}`}
                  fill
                  quality={85}
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
