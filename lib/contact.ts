/**
 * Central contact configuration for Vela by Svasti.
 *
 * Keep official phone numbers, the WhatsApp number and the Google Maps
 * location here so the public site, footer and contact areas all read from a
 * single source. Admin-managed content can still override these values (see
 * lib/content.ts); these are the approved defaults.
 */
export const CONTACT = {
  /** Official phone numbers, shown in order (primary first). */
  phones: ["+91 7225-017706", "+91 7225-017700"] as const,
  /** WhatsApp is intentionally a single dedicated number. */
  whatsapp: "+91 7225-017700",
  /** Exact Google Maps location link supplied by the hotel. */
  directionsUrl: "https://maps.app.goo.gl/abkprBRwUzjS5frJ9",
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
