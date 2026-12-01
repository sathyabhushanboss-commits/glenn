import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/lib/site";

/** Desktop-only floating WhatsApp link (mobile uses the bottom bar). */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Glenn Interior on WhatsApp"
      className="fixed bottom-8 right-8 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-paper shadow-lg md:flex"
    >
      <MessageCircle size={26} fill="currentColor" />
    </a>
  );
}
