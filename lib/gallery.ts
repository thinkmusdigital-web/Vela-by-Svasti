import type { GalleryCategory } from "@/lib/constants";

export interface SourceGalleryItem {
  id: string;
  title: string;
  alt: string;
  category: GalleryCategory;
  url: string;
  /** CSS aspect ratio for the masonry tile, e.g. "4 / 5". */
  aspect: string;
}

/**
 * Source-controlled gallery of authentic Vela by Svasti property photography.
 * This keeps the public gallery useful while database-backed gallery
 * management remains deferred. Images are never presented as stock.
 */
export const SOURCE_GALLERY: SourceGalleryItem[] = [
  {
    id: "exterior-arrival",
    title: "Arrival",
    alt: "The exterior of Vela by Svasti at vip square, Raipur",
    category: "EXTERIOR",
    url: "/images/hotel-exterior.jpg",
    aspect: "4 / 3",
  },
  {
    id: "lobby-wide",
    title: "The lobby",
    alt: "The lobby at Vela by Svasti",
    category: "INTERIOR",
    url: "/images/hotel-lobby-wide.jpg",
    aspect: "16 / 10",
  },
  {
    id: "lobby",
    title: "A sense of arrival",
    alt: "Lobby seating and interiors at Vela by Svasti",
    category: "INTERIOR",
    url: "/images/hotel-lobby.jpg",
    aspect: "3 / 4",
  },
  {
    id: "corridor",
    title: "Corridor light",
    alt: "A guest corridor at Vela by Svasti",
    category: "INTERIOR",
    url: "/images/hotel-corridor.jpg",
    aspect: "4 / 5",
  },
  {
    id: "room-teal",
    title: "Deluxe Room",
    alt: "Deluxe Room at Vela by Svasti",
    category: "ROOMS",
    url: "/images/hotel-room-teal.jpg",
    aspect: "4 / 3",
  },
  {
    id: "room-crimson",
    title: "Premium Room",
    alt: "Premium Room at Vela by Svasti",
    category: "ROOMS",
    url: "/images/hotel-room-crimson.jpg",
    aspect: "4 / 5",
  },
  {
    id: "executive-suite",
    title: "Executive Suite",
    alt: "Executive Suite at Vela by Svasti",
    category: "ROOMS",
    url: "/images/executive-suite.png",
    aspect: "4 / 3",
  },
  {
    id: "restaurant",
    title: "Fine dining",
    alt: "The fine dining restaurant at Vela by Svasti",
    category: "RESTAURANT",
    url: "/images/hotel-restaurant.jpg",
    aspect: "4 / 3",
  },
  {
    id: "cafe",
    title: "The café",
    alt: "The café at Vela by Svasti",
    category: "CAFE",
    url: "/images/hotel-cafe.jpg",
    aspect: "3 / 4",
  },
  {
    id: "bar",
    title: "The bar",
    alt: "The premium bar at Vela by Svasti",
    category: "BAR",
    url: "/images/hotel-bar.jpg",
    aspect: "4 / 3",
  },
  {
    id: "spa",
    title: "Spa",
    alt: "A spa treatment room at Vela by Svasti",
    category: "SPA",
    url: "/images/spa-hotel.png",
    aspect: "4 / 5",
  },
  {
    id: "gym",
    title: "Fitness room",
    alt: "The fitness room at Vela by Svasti",
    category: "GYM",
    url: "/images/gym-enhanced.png",
    aspect: "4 / 3",
  },
  {
    id: "pool",
    title: "Rooftop pool",
    alt: "The rooftop swimming pool at Vela by Svasti",
    category: "POOL",
    url: "/images/rooftop-pool-enhanced.png",
    aspect: "16 / 10",
  },
  {
    id: "events",
    title: "Celebrations",
    alt: "Banquet and event space at Vela by Svasti",
    category: "EVENTS",
    url: "/images/hotel-events.jpg",
    aspect: "4 / 3",
  },
];

/** Categories that actually have photography, in display order. */
export const SOURCE_GALLERY_CATEGORIES = Array.from(
  new Set(SOURCE_GALLERY.map((image) => image.category)),
);
