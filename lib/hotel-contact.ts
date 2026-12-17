export const HOTEL_CONTACT = {
  salesPhone: {
    display: "+91 7225-017706",
    href: "tel:+917225017706",
  },
  whatsapp: {
    display: "",
    href: "",
  },
} as const;

export function getPhoneHref(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (!digits) return "";
  return `tel:${value.trim().startsWith("+") ? "+" : ""}${digits}`;
}

export function getWhatsAppHref(value: string): string {
  const digits = value.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : "";
}
