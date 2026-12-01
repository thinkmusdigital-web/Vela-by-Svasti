import { getContactDetails } from "@/lib/content";
import { whatsappHref } from "@/lib/contact";
import { WhatsAppIcon } from "@/components/site/icons";

/**
 * Floating WhatsApp entry point shown on every public page. A single dedicated
 * number (CONTACT.whatsapp / contact.whatsapp) keeps the CTA consistent with
 * the contact section and footer.
 */
export async function FloatingWhatsApp() {
  const contact = await getContactDetails();
  if (!contact.whatsapp) return null;

  return (
    <a
      href={whatsappHref(contact.whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Vela by Svasti on WhatsApp (opens in a new tab)"
      className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-espresso-deep text-champagne shadow-[0_12px_30px_rgba(59,23,19,0.35)] ring-1 ring-copper/50 transition-transform duration-300 hover:scale-105 hover:bg-chocolate focus-visible:outline-offset-4 sm:bottom-7 sm:right-7"
    >
      <WhatsAppIcon className="h-7 w-7" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-sm bg-espresso-deep px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-champagne opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:block"
      >
        Chat on WhatsApp
      </span>
    </a>
  );
}
