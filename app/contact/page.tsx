import type { Metadata } from "next";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { buildMetadata, baseKeywords, breadcrumbJsonLd } from "@/lib/seo";
import { site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact Glenn Interior | Interior Designers in Bangalore & Karnataka",
  description:
    "Contact Glenn Interior for home interior design in Bengaluru and across Karnataka. Call, WhatsApp or book a free consultation with our designers.",
  path: "/contact",
  keywords: baseKeywords,
});

const mapsEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  site.address.full
)}&output=embed`;

export default function ContactPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <section className="bg-warm py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
          <SectionHeading
            as="h1"
            label="Contact"
            title="Let's talk about your home."
            intro="Tell us about your project and our team will get back to you shortly."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={site.phoneHref}>
              <Phone size={16} /> Call {site.phone}
            </Button>
            <Button href={whatsappHref()} variant="outline">
              <MessageCircle size={16} /> WhatsApp
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 sm:px-6 md:grid-cols-2 md:gap-16 md:px-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              Request a free consultation
            </h2>
            <div className="mt-10">
              <ContactForm />
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              Visit us
            </h2>
            <address className="mt-4 not-italic text-ink">
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              {site.address.line3}
            </address>
            <a
              href={site.phoneHref}
              className="mt-3 block font-medium text-ink hover:text-ember"
            >
              {site.phone}
            </a>

            <div className="mt-8 aspect-[4/3] w-full overflow-hidden rounded-lg border border-ink/10">
              <iframe
                title="Glenn Interior location on Google Maps"
                src={mapsEmbedSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="mt-6">
              <Button href={site.mapsDirectionsUrl} variant="outline">
                <MapPin size={16} /> Get Directions
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
