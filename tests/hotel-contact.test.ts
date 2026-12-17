import { describe, expect, it } from "vitest";
import {
  getPhoneHref,
  getWhatsAppHref,
  HOTEL_CONTACT,
} from "../lib/hotel-contact";

describe("hotel contact links", () => {
  it("uses the official sales phone display and dial link", () => {
    expect(HOTEL_CONTACT.salesPhone).toEqual({
      display: "+91 7225-017706",
      href: "tel:+917225017706",
    });
    expect(getPhoneHref(HOTEL_CONTACT.salesPhone.display)).toBe(
      "tel:+917225017706",
    );
  });

  it("creates a WhatsApp link only for a configured number", () => {
    expect(getWhatsAppHref("+91 7225-017706")).toBe(
      "https://wa.me/917225017706",
    );
    expect(getWhatsAppHref("")).toBe("");
  });
});
