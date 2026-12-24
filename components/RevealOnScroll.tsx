"use client";

import { useEffect } from "react";

/**
 * Fades elements marked with `data-reveal` up into view as they scroll in.
 * Renders nothing. Without JavaScript (or with reduced motion) everything
 * simply stays visible, because the hidden state only applies once
 * `reveal-ready` is set on <html>.
 */
export function RevealOnScroll() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window) || els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );

    // Anything already on screen shows at once, so nothing flickers.
    const vh = window.innerHeight;
    for (const el of els) {
      if (el.getBoundingClientRect().top < vh) el.classList.add("is-visible");
      else io.observe(el);
    }
    document.documentElement.classList.add("reveal-ready");

    return () => io.disconnect();
  }, []);

  return null;
}
