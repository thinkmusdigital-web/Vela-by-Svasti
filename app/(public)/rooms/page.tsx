import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { RoomCard } from "@/components/site/RoomCard";
import { CtaBand } from "@/components/site/CtaBand";
import { getContentValue } from "@/lib/content";
import { PUBLIC_ROOM_TYPES } from "@/lib/room-types";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description:
    "Explore rooms at Vela by Svasti, vip square, Raipur — more than 70 rooms for business and leisure stays. Enquire for availability.",
  alternates: { canonical: "/rooms" },
};

export default async function RoomsPage() {
  const intro = await getContentValue(
    "rooms.page_intro",
    "More than 70 rooms across comfortable room types. Choose a room, then enquire for availability.",
  );

  return (
    <>
      <PageHero
        eyebrow="Stay"
        title="Rooms for every kind of stay"
        intro={intro}
        image="/images/hotel-room-teal.jpg"
        imageAlt="Rooms at Vela by Svasti"
        meta="Rooms & suites · vip square, Raipur"
        actions={
          <>
            <Link href="/enquire" className="btn-brass">
              Enquire for availability
            </Link>
            <Link href="#room-types" className="btn-light-outline">
              Browse room types
            </Link>
          </>
        }
      />

      <section id="room-types" className="bg-cream section" aria-labelledby="room-types-heading">
        <div className="shell">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Room types"
              index="01"
              title="Choose your space"
              body="Three room categories, each with the essentials taken care of. Every stay begins with a personal enquiry."
              id="room-types-heading"
            />
            <div className="shrink-0 border border-line bg-sand px-6 py-5">
              <p className="font-sans text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-fog">
                At a glance
              </p>
              <p className="display mt-2 text-2xl text-ink">70+ rooms</p>
              <p className="mt-1 text-[0.8rem] text-stone">Business &amp; leisure stays</p>
            </div>
          </div>

          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {PUBLIC_ROOM_TYPES.map((room, index) => (
              <RoomCard key={room.id} room={room} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-sand" aria-label="Availability and rates">
        <div className="shell grid gap-8 py-14 lg:grid-cols-[0.9fr_1.4fr_auto] lg:items-center lg:gap-12 lg:py-16">
          <div>
            <p className="eyebrow">Availability &amp; rates</p>
            <p className="display mt-3 text-[1.8rem] leading-tight text-ink">
              Confirmed by a person, not an algorithm.
            </p>
          </div>
          <p className="max-w-2xl text-[0.95rem] leading-[1.8] text-stone">
            Pricing and availability vary by date. Share your dates and our reservations team will
            call you to confirm what is available — this website does not take online bookings or
            payments.
          </p>
          <Link href="/enquire" className="btn-primary shrink-0">
            Request a stay
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
