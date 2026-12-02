import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ContactLinks } from "@/components/site/ContactLinks";
import { CONTACT, HOTEL_CONTACT, HOTEL_DIRECTIONS_URL, telHref, whatsappHref } from "@/lib/contact";

describe("contact configuration", () => {
  it("exposes the canonical hotel contact details", () => {
    expect(HOTEL_CONTACT.phone).toEqual({
      display: "+91 7225-017706",
      href: "tel:+917225017706",
    });
    expect(HOTEL_CONTACT.whatsapp).toEqual({
      display: "+91 7225-017700",
      href: "https://wa.me/917225017700",
    });
    expect(HOTEL_DIRECTIONS_URL).toBe("https://maps.app.goo.gl/abkprBRwUzjS5frJ9");
  });

  it("keeps the legacy CONTACT shape aligned", () => {
    expect(CONTACT.phones).toEqual(["+91 7225-017706", "+91 7225-017700"]);
    expect(CONTACT.whatsapp).toBe("+91 7225-017700");
    expect(CONTACT.directionsUrl).toBe("https://maps.app.goo.gl/abkprBRwUzjS5frJ9");
  });
});

describe("telHref", () => {
  it("keeps the leading plus and strips spaces and hyphens", () => {
    expect(telHref("+91 7225-017706")).toBe("tel:+917225017706");
    expect(telHref("+91 7225-017700")).toBe("tel:+917225017700");
  });
});

describe("whatsappHref", () => {
  it("builds the official click-to-chat URL with digits only", () => {
    expect(whatsappHref(CONTACT.whatsapp)).toBe("https://wa.me/917225017700");
  });
});

describe("ContactLinks", () => {
  const contact = {
    address: "vip square, Raipur, Chhattisgarh",
    phone: "+91 7225-017706",
    phones: [...CONTACT.phones],
    email: "hello@velabysvasti.com",
    whatsapp: CONTACT.whatsapp,
    mapEmbedUrl: "",
    directionsUrl: CONTACT.directionsUrl,
    socials: [],
  };

  it("renders the primary phone and WhatsApp number with correct links", () => {
    const html = renderToStaticMarkup(createElement(ContactLinks, { contact }));

    expect(html).toContain('href="tel:+917225017706"');
    expect(html).toContain('href="https://wa.me/917225017700"');
    expect(html).toContain("+91 7225-017706");
    expect(html).toContain("+91 7225-017700");
    expect(html).toContain('href="mailto:hello@velabysvasti.com"');
  });

  it("does not render a separate Chat on WhatsApp label", () => {
    const html = renderToStaticMarkup(createElement(ContactLinks, { contact, showEmail: false }));

    expect(html).not.toContain("Chat on WhatsApp");
    expect(html).toContain("+91 7225-017700");
  });

  it("does not assign the WhatsApp href to the primary phone number", () => {
    const html = renderToStaticMarkup(createElement(ContactLinks, { contact, showEmail: false }));

    expect(html).toContain('href="tel:+917225017706"');
    expect(html).not.toContain('href="tel:+917225017700"');
    expect(html).toContain('href="https://wa.me/917225017700"');
  });
});
