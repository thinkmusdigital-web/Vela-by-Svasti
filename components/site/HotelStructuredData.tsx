import { getContactDetails } from "@/lib/content";
import { jsonLdString } from "@/lib/sanitize";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export async function HotelStructuredData() {
  const contact = await getContactDetails();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: "Vela by Svasti",
    description:
      "Stay at a contemporary lifestyle hotel in vip square, Raipur. Enjoy comfortable rooms, fine dining, wellness, and celebration venues, all under one roof.",
    url: SITE_URL,
    // TODO: Replace with a real property photograph (absolute URL) once available.
    image: `${SITE_URL}/images/hotel-exterior.jpg`,
    slogan: "Stay. Dine. Unwind. Celebrate. Your lifestyle hotel in the heart of Raipur.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "vip square",
      addressLocality: "Raipur",
      addressRegion: "Chhattisgarh",
      addressCountry: "IN",
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Restaurant" },
      { "@type": "LocationFeatureSpecification", name: "Café" },
      { "@type": "LocationFeatureSpecification", name: "Bar" },
      { "@type": "LocationFeatureSpecification", name: "Spa" },
      { "@type": "LocationFeatureSpecification", name: "Fitness centre" },
      { "@type": "LocationFeatureSpecification", name: "Rooftop swimming pool" },
      { "@type": "LocationFeatureSpecification", name: "Banquet and event facilities" },
    ],
    // Official numbers are supplied via the central contact configuration.
    hasMap: contact.directionsUrl,
    ...(contact.phone && {
      telephone: contact.phone,
      contactPoint: contact.phones.map((phone, index) => ({
        "@type": "ContactPoint",
        telephone: phone,
        contactType: index === 0 ? "reservations" : "front desk",
        availableLanguage: ["en", "hi"],
      })),
    }),
    ...(contact.email && { email: contact.email }),
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
  );
}
