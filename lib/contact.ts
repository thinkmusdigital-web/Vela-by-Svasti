/**
 * Central contact configuration for Vela by Svasti.
 *
 * Keep official phone and WhatsApp details here so every public component reads
 * from a single source. Admin-managed content can still override these values
 * (see lib/content.ts); these are the approved defaults.
 */

export const HOTEL_CONTACT = {
  phone: {
    display: "+91 7225-017706",
    href: "tel:+917225017706",
  },
  whatsapp: {
    display: "+91 7225-017700",
    href: "https://wa.me/917225017700",
  },
} as const;

/** Exact Google Maps location link supplied by the hotel. */
export const HOTEL_DIRECTIONS_URL = "https://maps.app.goo.gl/abkprBRwUzjS5frJ9";

/**
 * Legacy shape kept for existing callers. Prefer HOTEL_CONTACT for the two
 * official public contacts.
 */
export const CONTACT = {
  /** Official phone numbers, shown in order (primary first). */
  phones: [HOTEL_CONTACT.phone.display, HOTEL_CONTACT.whatsapp.display] as const,
  /** WhatsApp is intentionally a single dedicated number. */
  whatsapp: HOTEL_CONTACT.whatsapp.display,
  /** Exact Google Maps location link supplied by the hotel. */
  directionsUrl: HOTEL_DIRECTIONS_URL,
} as const;

/**
 * Build a dialler-safe telephone link. Keeps the leading "+" and digits only,
 * so "+91 7225-017706" becomes "tel:+917225017706".
 */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/**
 * Build the official WhatsApp click-to-chat URL. The number must contain only
 * digits (no spaces, hyphens or plus sign), so "+91 7225-017700" becomes
 * "https://wa.me/917225017700".
 */
export function whatsappHref(whatsapp: string): string {
  const number = whatsapp.replace(/\D/g, "");
  return `https://wa.me/${number}`;
}
