import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { ParallaxImage } from "@/components/site/ParallaxImage";
import { CtaBand } from "@/components/site/CtaBand";
import { getContentValue } from "@/lib/content";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Dine",
  description:
    "Fine dining, café and premium bar at Vela by Svasti, vip square, Raipur. Menu and hours are confirmed with our team.",
  alternates: { canonical: "/dine" },
};

export default async function DinePage() {
  const [restaurantBody, cafeBody, barBody] = await Promise.all([
    getContentValue(
      "dine.restaurant_body",
      "An unhurried fine dining experience at Vela. Menu, seating and operating hours are shared by our team.",
    ),
    getContentValue(
      "dine.cafe_body",
      "A café for slow mornings, working lunches and catch-ups over coffee.",
    ),
    getContentValue(
      "dine.bar_body",
      "A premium bar to end the day well — measured, warm and entirely your own.",
    ),
  ]);

  const venues = [
    {
      eyebrow: "Fine Dining",
      title: "An unhurried table",
      body: restaurantBody,
      image: "/images/hotel-restaurant.jpg",
      alt: "Fine dining restaurant at Vela by Svasti",
      note: "Long lunches, quiet dinners, and the conversations in between.",
    },
    {
      eyebrow: "Café",
      title: "Slow mornings",
      body: cafeBody,
      image: "/images/hotel-cafe.jpg",
      alt: "Café at Vela by Svasti",
      note: "Coffee, working lunches and the easy pause between one part of the day and the next.",
    },
    {
      eyebrow: "Bar",
      title: "Evenings, well kept",
      body: barBody,
      image: "/images/hotel-bar.jpg",
      alt: "Premium bar at Vela by Svasti",
      note: "The end of the day, given its own room.",
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Dine"
        title="Gather at the table"
        intro="Three venues, one idea — shared plates and unhurried conversations. Menu, seating and operating hours are confirmed by our team."
        image="/images/hotel-restaurant.jpg"
        imageAlt="Dining at Vela by Svasti"
        meta="Fine dining · Café · Bar"
        actions={
          <Link href="/enquire" className="btn-brass">
            Enquire for dining
          </Link>
        }
      />

      <section className="bg-cream section" aria-labelledby="dining-venues">
        <div className="shell">
          <SectionHeading
            eyebrow="Three ways to gather"
            index="01"
            title="A table for the day you are having"
            body="Whether it is a long lunch, a working coffee or a quiet drink at the end of the day, there is a room at Vela that fits the moment."
            id="dining-venues"
          />

          <div className="mt-16 space-y-20 lg:space-y-28">
            {venues.map((venue, index) => (
              <article
                key={venue.eyebrow}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
              >
                <Reveal
                  variant="clip"
                  className={`lg:col-span-7 ${index % 2 === 1 ? "lg:order-2" : ""}`}
                >
                  <ParallaxImage
                    src={venue.image}
                    alt={venue.alt}
                    className="aspect-[4/3] w-full"
                    sizes="(min-width: 1024px) 58vw, 92vw"
                    speed={54}
                  />
                </Reveal>

                <div className={`lg:col-span-5 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <p className="flex items-center gap-4 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-brass-deep">
                    <span className="font-display text-[0.95rem] tracking-[0.05em] opacity-70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
                    {venue.eyebrow}
                  </p>
                  <h2 className="display mt-5 text-[clamp(2rem,3.6vw,3rem)] leading-[1.03] text-ink">
                    {venue.title}
                  </h2>
                  {venue.body ? (
                    <p className="mt-5 text-[1rem] leading-[1.85] text-stone">{venue.body}</p>
                  ) : null}
                  <p className="mt-4 border-l-2 border-brass pl-4 text-[0.86rem] leading-relaxed text-fog">
                    {venue.note}
                  </p>
                  <Link href="/enquire" className="btn-outline mt-7">
                    Enquire
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-sand" aria-labelledby="menus-hours">
        <div className="shell grid gap-8 py-14 lg:grid-cols-[1fr_1.4fr_auto] lg:items-center lg:gap-12 lg:py-16">
          <div>
            <p className="eyebrow">Menus &amp; hours</p>
            <h2 id="menus-hours" className="display mt-3 text-[1.8rem] leading-tight text-ink">
              Details, confirmed personally.
            </h2>
          </div>
          <p className="max-w-2xl text-[0.95rem] leading-[1.8] text-stone">
            Menu details and operating hours are being finalised and will be published here. For
            reservations and private dining, send an enquiry and our team will assist you directly.
          </p>
          <Link href="/enquire" className="btn-primary shrink-0">
            Enquire for dining
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
