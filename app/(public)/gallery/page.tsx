import type { Metadata } from "next";
import type { Prisma } from "@prisma/client";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { getContentValue } from "@/lib/content";
import { SOURCE_GALLERY } from "@/lib/gallery";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A look inside Vela by Svasti — rooms, restaurant, café, bar, spa, gym, rooftop pool, events and interiors at vip square, Raipur.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const intro = await getContentValue(
    "gallery.intro",
    "A look around the property — architecture, rooms, dining, wellness and the spaces in between.",
  );

  const gallery: Prisma.GalleryImageGetPayload<object>[] = []; // Deferred until a database is provisioned.

  const images =
    gallery.length > 0
      ? gallery.map((image) => ({
          id: image.id,
          title: image.title,
          alt: image.alt,
          category: image.category,
          url: image.url,
        }))
      : SOURCE_GALLERY;

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A look around"
        intro={intro}
        image="/images/hotel-lobby-wide.jpg"
        imageAlt="The lobby at Vela by Svasti"
        meta={`${images.length} photographs · vip square, Raipur`}
      />

      <section className="bg-cream section" aria-label="Gallery">
        <div className="shell">
          <GalleryGrid images={images} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
