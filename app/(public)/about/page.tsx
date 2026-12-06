import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { ParallaxImage } from "@/components/site/ParallaxImage";
import { CtaBand } from "@/components/site/CtaBand";
import { getContentValue } from "@/lib/content";

export const revalidate = 300;

function FacilityIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const metadata: Metadata = {
  title: "About",
  description:
    "About Vela by Svasti — a contemporary lifestyle hotel at vip square, Raipur, Chhattisgarh, with 70+ rooms, dining, wellness, rooftop pool and event spaces.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const body = await getContentValue(
    "home.about_body",
    "Vela by Svasti is a contemporary lifestyle hospitality destination at vip square, Raipur, Chhattisgarh.\n\nWith more than 70 rooms, fine dining, a café, a premium bar, spa, gym, rooftop swimming pool and banquet facilities, Vela brings stays, meals, work, wellness and celebrations together under one roof.\n\nTime well spent — that is the promise behind every stay.",
  );

  const facilities = [
    "70+ rooms",
    "Fine dining restaurant",
    "Café",
    "Premium bar",
    "Spa",
    "Gym",
    "Rooftop swimming pool",
    "Banquet & event facilities",
  ] as const;

  const facilityIcons: Record<(typeof facilities)[number], ReactNode> = {
    "70+ rooms": (
      <>
        <path d="M2 4v16" />
        <path d="M2 8h18a2 2 0 0 1 2 2v10" />
        <path d="M2 17h20" />
        <path d="M6 8v9" />
      </>
    ),
    "Fine dining restaurant": (
      <>
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
        <path d="M7 2v20" />
        <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7" />
      </>
    ),
    "Café": (
      <>
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
        <path d="M6 1v3" />
        <path d="M10 1v3" />
        <path d="M14 1v3" />
      </>
    ),
    "Premium bar": (
      <>
        <path d="M4 3h16L12 12Z" />
        <path d="M12 12v8" />
        <path d="M8 20h8" />
      </>
    ),
    "Spa": (
      <>
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </>
    ),
    "Gym": (
      <>
        <path d="M3 9v6" />
        <path d="M6 7v10" />
        <path d="M18 7v10" />
        <path d="M21 9v6" />
        <path d="M6 12h12" />
      </>
    ),
    "Rooftop swimming pool": (
      <>
        <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 1.3 0 1.9-.5 2.5-1" />
        <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 1.3 0 1.9-.5 2.5-1" />
        <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 1.3 0 1.9-.5 2.5-1" />
      </>
    ),
    "Banquet & event facilities": (
      <>
        <path d="M8 2v4" />
        <path d="M16 2v4" />
        <rect width="18" height="18" x="3" y="4" rx="2" />
        <path d="M3 10h18" />
      </>
    ),
  };

  return (
    <>
      <PageHero
        eyebrow="About"
        title="Vela by Svasti"
        intro="Stay in the Moment — a contemporary lifestyle hotel at vip square, Raipur, Chhattisgarh."
        image="/images/hotel-exterior.jpg"
        imageAlt="About Vela by Svasti"
        meta="Time well spent · vip square, Raipur"
        actions={
          <>
            <Link href="/enquire" className="btn-brass">
              Enquire now
            </Link>
            <Link href="/rooms" className="btn-light-outline">
              Explore rooms
            </Link>
          </>
        }
      />

      <section className="bg-cream section" aria-labelledby="about-story">
        <div className="shell grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Time well spent"
              index="01"
              title="A contemporary address in Raipur"
              id="about-story"
            />
            <div className="mt-7 max-w-prose whitespace-pre-line text-[1.02rem] leading-[1.85] text-stone">
              {body}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/enquire" className="btn-primary">
                Enquire now
              </Link>
              <Link href="/experience" className="btn-outline">
                Explore the experience
              </Link>
            </div>
          </div>

          <Reveal variant="clip" className="relative">
            <ParallaxImage
              src="/images/hotel-lobby.jpg"
              alt="The lobby at Vela by Svasti"
              className="aspect-[4/5] w-full"
              sizes="(min-width: 1024px) 40vw, 92vw"
              speed={60}
            />
            <div className="absolute -bottom-6 -left-4 hidden border border-line bg-cream p-5 sm:block lg:-left-8">
              <p className="eyebrow">The idea</p>
              <p className="display mt-2 max-w-[14rem] text-[1.35rem] leading-tight text-ink">
                Stay, dine, meet, unwind, recharge, celebrate.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand section" aria-labelledby="about-facilities">
        <div className="shell">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Under one roof"
              index="02"
              title="Everything the stay needs"
              body="The property brings the day's different parts together — a room, a table, a treatment, a celebration."
              id="about-facilities"
            />
            <p className="max-w-sm text-[0.86rem] leading-relaxed text-fog">
              Facilities reflect the property. Details, timings and access are confirmed with our
              team.
            </p>
          </div>

          <ul className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {facilities.map((facility, index) => (
              <li key={facility} className="flex flex-col justify-between bg-cream p-6 sm:p-7">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-brass/40 text-brass-deep">
                  <FacilityIcon>{facilityIcons[facility]}</FacilityIcon>
                </span>
                <div className="mt-8">
                  <p className="font-sans text-[0.56rem] font-semibold uppercase tracking-[0.24em] text-fog">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="display mt-1.5 text-[1.35rem] leading-tight text-ink">{facility}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden bg-espresso text-cream" aria-label="The Vela idea">
        <div className="relative min-h-[64svh]">
          <ParallaxImage
            src="/images/hotel-corridor.jpg"
            alt="A corridor at Vela by Svasti"
            className="absolute inset-0 h-full w-full"
            sizes="100vw"
            speed={70}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/70 to-espresso/35" />
          <div className="shell relative z-10 flex min-h-[64svh] items-center py-16">
            <Reveal className="max-w-xl">
              <p className="eyebrow-light">The idea</p>
              <p className="display mt-5 text-[clamp(1.9rem,4.2vw,3.2rem)] italic leading-[1.12] text-cream">
                “Stay, dine, meet, unwind, recharge, celebrate — time well spent, at Vela.”
              </p>
              <p className="mt-6 max-w-md text-[0.95rem] leading-[1.8] text-cream/65">
                An enquiry-based hotel. Rooms, rates and details are confirmed personally — never
                invented on a screen.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
