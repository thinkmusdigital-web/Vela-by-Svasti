import { getContentValue } from "@/lib/content";

const DEFAULT_RESTAURANT_LINK = "/dine#hibachi";
const DEFAULT_CAFE_LINK = "/dine#kohii";

function isVisible(value: string): boolean {
  return value.trim().toLowerCase() !== "false";
}

function safeInternalLink(value: string, fallback: string): string {
  const href = value.trim();
  return href.startsWith("/") && !href.startsWith("//") ? href : fallback;
}

export async function getDiningVenueSettings() {
  const [
    restaurantName,
    restaurantVisible,
    restaurantLink,
    cafeName,
    cafeVisible,
    cafeLink,
  ] = await Promise.all([
    getContentValue("dine.restaurant_name", "Hibachi"),
    getContentValue("dine.restaurant_visible", "true"),
    getContentValue("dine.restaurant_link", DEFAULT_RESTAURANT_LINK),
    getContentValue("dine.cafe_name", "Kohii"),
    getContentValue("dine.cafe_visible", "true"),
    getContentValue("dine.cafe_link", DEFAULT_CAFE_LINK),
  ]);

  return {
    restaurant: {
      name: restaurantName.trim() || "Hibachi",
      visible: isVisible(restaurantVisible),
      href: safeInternalLink(restaurantLink, DEFAULT_RESTAURANT_LINK),
    },
    cafe: {
      name: cafeName.trim() || "Kohii",
      visible: isVisible(cafeVisible),
      href: safeInternalLink(cafeLink, DEFAULT_CAFE_LINK),
    },
  };
}
