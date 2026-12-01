import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ContactLinks } from "@/components/site/ContactLinks";
import { CONTACT, telHref, whatsappHref } from "@/lib/contact";

describe("contact configuration", () => {
  it("lists both official phone numbers, primary first", () => {
    expect(CONTACT.phones).toEqual(["+91 7225-017706", "+91 7225-017700"]);
  });

  it("uses the dedicated WhatsApp number", () => {
    expect(CONTACT.whatsapp).toBe("+91 7225-017700");
  });

  it("uses the supplied Google Maps location link unchanged", () => {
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

describe("footer contact links", () => {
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

  it("shows the primary phone and WhatsApp number as separate links without a chat button", () => {
    const html = renderToStaticMarkup(
      createElement(ContactLinks, { contact, phoneWhatsappPair: true }),
    );

    expect(html).toContain('href="tel:+917225017706"');
    expect(html).toContain('href="https://wa.me/917225017700"');
    expect(html).toContain("+91 7225-017700");
    expect(html).not.toContain("Chat on WhatsApp");
    expect(html).not.toContain('href="tel:+917225017700"');
    expect(html).toContain('href="mailto:hello@velabysvasti.com"');
  });

  it("preserves the standard contact links outside the footer variant", () => {
    const html = renderToStaticMarkup(createElement(ContactLinks, { contact }));

    expect(html).toContain("Chat on WhatsApp");
    expect(html).toContain('href="tel:+917225017706"');
    expect(html).toContain('href="tel:+917225017700"');
  });
});
