export interface PublicRoomType {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  sizeSqft: number;
  bedType: string;
  maxOccupancy: number;
  image: string;
  amenities: string[];
}

/**
 * In-room amenities are the verified set seeded for every room category.
 * Nothing is added here that is not already part of the property's data.
 */
export const ROOM_AMENITIES = [
  "Air conditioning",
  "High-speed Wi-Fi",
  "LED television",
  "Work desk",
  "Tea & coffee maker",
  "In-room safe",
  "Hair dryer",
] as const;

/**
 * Honest, enquiry-based policies. Rates and cancellation terms are agreed with
 * the reservations team rather than invented on the website.
 */
export const ROOM_POLICIES = [
  {
    title: "Enquiry-based availability",
    body: "This website does not take online bookings or payments. Share your dates and our reservations team will confirm availability and rates personally.",
  },
  {
    title: "Check-in & check-out",
    body: "Check-in and check-out timings are confirmed with you when your stay is finalised, along with any early arrival or late departure options.",
  },
  {
    title: "Cancellation",
    body: "Cancellation terms for confirmed stays are shared by our team at the time of confirmation and depend on your dates and rate.",
  },
  {
    title: "Room allocation",
    body: "Photographs represent the room category. The exact room allocated is confirmed on arrival, subject to availability.",
  },
] as const;

// Source-controlled public catalogue while database-backed room management is deferred.
export const PUBLIC_ROOM_TYPES: PublicRoomType[] = [
  {
    id: "deluxe-room",
    name: "Deluxe Room",
    slug: "deluxe-room",
    shortDescription: "A comfortable, well-appointed room for business and leisure stays.",
    description:
      "The Deluxe Room is an easy choice for short stays and city visits — a restful bed, a work-friendly layout and the essentials taken care of. Share your dates to enquire about availability and rates.",
    sizeSqft: 320,
    bedType: "King or twin beds",
    maxOccupancy: 3,
    image: "/images/hotel-room-teal.jpg",
    amenities: [...ROOM_AMENITIES],
  },
  {
    id: "premium-room",
    name: "Premium Room",
    slug: "premium-room",
    shortDescription: "A more spacious room with room to settle in for longer stays.",
    description:
      "The Premium Room offers extra space to work, unwind and stay a little longer. Enquire with your dates and our reservations team will come back with the best available option.",
    sizeSqft: 400,
    bedType: "King bed",
    maxOccupancy: 3,
    image: "/images/hotel-room-crimson.jpg",
    amenities: [...ROOM_AMENITIES],
  },
  {
    id: "executive-suite",
    name: "Executive Suite",
    slug: "executive-suite",
    shortDescription: "A suite with a separate living area for work, hosting and unhurried stays.",
    description:
      "The Executive Suite pairs a separate living space with a restful bedroom — suited to longer business stays, hosting and special visits. Request a stay and our team will contact you with details.",
    sizeSqft: 560,
    bedType: "King bed",
    maxOccupancy: 4,
    image: "/images/executive-suite.png",
    amenities: [...ROOM_AMENITIES],
  },
];

export function getRoomType(slug: string): PublicRoomType | undefined {
  return PUBLIC_ROOM_TYPES.find((room) => room.slug === slug);
}
