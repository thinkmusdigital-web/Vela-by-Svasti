import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { MediaImage } from "@/components/site/MediaImage";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { TextEffect } from "@/components/core/text-effect";
import { getContentValue } from "@/lib/content";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Experience Vela by Svasti, Raipur — Stay, Dine, Meet, Unwind, Recharge and Celebrate.",
  alternates: { canonical: "/experience" },
};

const PILLARS = [
  {
    title: "Stay",
    phrase: "Rest in rooms that feel like a pause.",
    href: "/rooms",
    image: "/images/hotel-room-teal.jpg",
    alt: "A room at Vela by Svasti",
  },
  {
    title: "Dine",
    phrase: "Gather — restaurant, café and bar.",
    href: "/dine",
    image: "/images/hotel-restaurant.jpg",
    alt: "The restaurant at Vela by Svasti",
  },
  {
    title: "Meet",
    phrase: "Hold it well. Meetings, conferences, banquets.",
    href: "/events",
    image: "/images/hotel-events.jpg",
    alt: "Event space at Vela by Svasti",
  },
  {
    title: "Unwind",
    phrase: "Treatments at the spa, stillness on purpose.",
    href: "/wellness",
    image: "/images/spa-hotel.png",
    alt: "The spa at Vela by Svasti",
  },
  {
    title: "Recharge",
    phrase: "The gym, then the rooftop pool.",
    href: "/leisure",
    image: "/images/rooftop-pool-enhanced.png",
    alt: "The rooftop pool at Vela by Svasti",
  },
  {
    title: "Celebrate",
    phrase: "Weddings, anniversaries, private nights.",
    href: "/events",
    image: "/images/hotel-events.jpg",
    alt: "A celebration at Vela by Svasti",
  },
];

export default async function ExperiencePage() {
  const body = await getContentValue(
    "experience.page_body",
    "Vela is built around six simple ways to spend your time.",
  );

  return (
    <>
      <PageHero
        eyebrow="Experience"
        title="Time, well spent"
        intro={body}
        image="/images/hotel-lobby-wide.jpg"
        imageAlt="Experience at Vela by Svasti"
        meta="Six ways to spend your time"
        actions={
          <Link href="/enquire" className="btn-brass">
            Plan your stay
          </Link>
        }
      />

      <section className="bg-cream section" aria-labelledby="experience-pillars">
        <div className="shell">
          <SectionHeading
            eyebrow="The Vela way"
            index="01"
            title="Six ways to spend your time"
            body="Stay, dine, meet, unwind, recharge, celebrate. Move between them as the day asks."
            id="experience-pillars"
          />

          <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((pillar, index) => (
              <Reveal key={pillar.title + index} variant="fade" delay={index * 60}>
                <Link
                  href={pillar.href}
                  className="group flex h-full flex-col bg-cream transition-colors duration-500 hover:bg-sand"
                >
                  <div className="relative aspect-[16/11] overflow-hidden bg-espresso">
                    <MediaImage
                      src={pillar.image}
                      alt={pillar.alt}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 92vw"
                      className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" />
                    <p className="absolute left-5 top-5 font-display text-[0.95rem] tracking-[0.05em] text-champagne-gold">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="display text-[2rem] leading-none text-ink transition-colors group-hover:text-brass-deep">
                      {pillar.title}
                    </p>
                    <p className="mt-3 flex-1 text-[0.92rem] leading-[1.75] text-stone">{pillar.phrase}</p>
                    <span className="mt-6 inline-flex items-center gap-2 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-brass-deep">
                      Explore
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        aria-hidden="true"
                        className="transition-transform duration-300 ease-out group-hover:translate-x-1"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-espresso text-cream" aria-labelledby="experience-cta">
        <div className="shell py-20 text-center lg:py-28">
          <p className="eyebrow-light">Make it yours</p>
          <h2 id="experience-cta" className="display mx-auto mt-5 max-w-2xl text-[clamp(2rem,5vw,3.4rem)] text-cream">
            <TextEffect inView per="char" stagger={14}>
              Tell us what you need — we’ll shape the stay
            </TextEffect>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[1rem] leading-[1.8] text-cream/72">
            <TextEffect inView per="word" stagger={18} delay={100}>
              Rooms, dining, events or a combination — one enquiry covers it.
            </TextEffect>
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/enquire" className="btn-brass">
              Enquire now
            </Link>
            <Link href="/events" className="btn-light-outline">
              Plan an event
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
