"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { navLinks, site } from "@/lib/site";
import { Brand } from "./Brand";

export function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[60] flex flex-col bg-paper px-4 py-3 md:hidden"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex items-center justify-between">
        <Brand onClick={onClose} />
        <button aria-label="Close menu" onClick={onClose} className="p-2 text-ink">
          <X size={26} />
        </button>
      </div>

      <ul className="mt-8 flex flex-col">
        {navLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={onClose}
              className="block border-b border-ink/10 py-4 text-xl font-semibold text-ink"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-col gap-3 pb-4">
        <a
          href={site.phoneHref}
          className="rounded-full border border-ink/20 py-3.5 text-center text-sm font-semibold text-ink"
        >
          Call {site.phone}
        </a>
        <Link
          href="/contact"
          onClick={onClose}
          className="rounded-full bg-ember py-3.5 text-center text-sm font-semibold text-paper"
        >
          Free Consultation
        </Link>
      </div>
    </div>
  );
}
