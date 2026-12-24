import Link from "next/link";
import { karnatakaCities, navLinks, site, whatsappHref } from "@/lib/site";
import { Brand } from "./Brand";

export function Footer() {
  return (
    <footer className="bg-charcoal pb-24 pt-14 text-paper md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <Brand tone="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/70">
              Home interior designers in Bengaluru, Karnataka. Design,
              manufacture and install, since {site.since}.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-paper">Pages</h3>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-paper/70 hover:text-paper">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-paper">Contact</h3>
            <address className="mt-4 text-sm not-italic leading-relaxed text-paper/70">
              {site.address.full}
            </address>
            <a href={site.phoneHref} className="mt-3 block text-sm text-paper/70 hover:text-paper">
              {site.phone}
            </a>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 block text-sm text-paper/70 hover:text-paper"
            >
              WhatsApp us
            </a>
          </div>
        </div>

        <p className="mt-10 text-xs leading-relaxed text-paper/50">
          <span className="font-semibold text-paper/70">Interior designers in Bengaluru and across Karnataka: </span>
          {karnatakaCities.join(" · ")}
        </p>

        <div className="mt-6 flex flex-col gap-2 border-t border-paper/10 pt-6 text-xs text-paper/60 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>
            Designed, developed and maintained by{" "}
            <span className="text-paper/80">Sathya Enterprises</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
