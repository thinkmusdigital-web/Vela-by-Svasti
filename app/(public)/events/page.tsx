import type { Metadata } from "next";
import Link from "next/link";
import { MediaImage } from "@/components/site/MediaImage";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { ParallaxImage } from "@/components/site/ParallaxImage";
import { CtaBand } from "@/components/site/CtaBand";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { EVENT_TYPES, EVENT_TYPE_LABELS } from "@/lib/constants";
import { getContentValue } from "@/lib/content";
import { PUBLIC_ROOM_TYPES } from "@/lib/room-types";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Events & Banquets",
  description:
    "Weddings, corporate events, conferences, birthdays and private events at Vela by Svasti, vip square, Raipur. Plan your occasion with our events team.",
  alternates: { canonical: "/events" },
};

const EVENT_DESCRIPTIONS: Record<string, string> = {
  WEDDING: "Full celebrations, from intimate to grand.",
  CORPORATE: "Offsites, launches, annual days and client evenings.",
  CONFERENCE: "Conferences, seminars and town halls.",
  BIRTHDAY: "Personal, styled celebrations for every age.",
  ANNIVERSARY: "Milestones worth marking well.",
  SOCIAL_GATHERING: "Dinners, reunions and friendly evenings.",
  PRIVATE_EVENT: "Quiet calendar, fully yours.",
  OTHER: "Tell us the occasion — we will shape it.",
};

export default async function EventsPage() {
  const body = await getContentValue(
    "events.page_body",
    "From weddings and anniversaries to conferences and private gatherings — share the occasion and our events team will call you back.",
  );

  const roomTypes = PUBLIC_ROOM_TYPES;

  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Occasions, celebrated"
        intro={body}
        image="/images/hotel-events.jpg"
        imageAlt="Banquet and events at Vela by Svasti"
        meta="Weddings · Corporate · Private events"
        actions={
          <>
            <Link href="#enquire" className="btn-brass">
              Send an event enquiry
            </Link>
            <Link href="/experience" className="btn-light-outline">
              Explore the property
            </Link>
          </>
        }
      />

      <section className="bg-cream section" aria-labelledby="event-types">
        <div className="shell">
          <SectionHeading
            eyebrow="Choose your occasion"
            index="01"
            title="Every gathering has its own shape"
            body="Weddings, conferences, birthdays and private evenings — each one planned around the people in the room."
            id="event-types"
          />

          <ul className="mt-14 divide-y divide-line border-y border-line">
            {EVENT_TYPES.map((type, index) => (
              <li key={type}>
                <Link
                  href={`/enquire?type=event&event=${type}`}
                  className="group grid items-center gap-3 py-6 sm:grid-cols-[auto_1fr_auto] sm:gap-8"
                >
                  <span className="font-sans text-[0.6rem] font-semibold tracking-[0.22em] text-brass">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="display block text-[clamp(1.5rem,3vw,2.2rem)] leading-tight text-ink transition-colors group-hover:text-brass-deep">
                      {EVENT_TYPE_LABELS[type]}
                    </span>
                    <span className="mt-1 block text-[0.9rem] leading-relaxed text-stone">
                      {EVENT_DESCRIPTIONS[type] ?? "Plan it with our team."}
                    </span>
                  </span>
                  <span className="flex items-center gap-3 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-fog transition-colors group-hover:text-brass-deep">
                    Event enquiry
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-line transition-colors group-hover:border-brass group-hover:bg-brass group-hover:text-ink"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-sand section" aria-labelledby="event-process">
        <div className="shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal variant="clip">
            <ParallaxImage
              src="/images/hotel-events.jpg"
              alt="Event space at Vela by Svasti"
              className="aspect-[4/5] w-full"
              sizes="(min-width: 1024px) 46vw, 92vw"
              speed={60}
            />
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="How events come together"
              index="02"
              title="A conversation, then a plan"
              body="No packages invented on a website. We listen first, then shape the setup, food and flow around your occasion."
              id="event-process"
            />
            <ol className="mt-9 divide-y divide-line border-y border-line">
              {[
                ["Share the brief", "Occasion, date, guest count and the ideas you already have."],
                ["We call you", "Options for setup, food and the flow of the day."],
                ["Lock the details", "Menu, layout and quote — confirmed personally with our team."],
              ].map(([title, note], index) => (
                <li key={title} className="grid gap-2 py-5 sm:grid-cols-[auto_1fr] sm:gap-6">
                  <span className="font-sans text-[0.6rem] font-semibold tracking-[0.22em] text-brass sm:pt-1.5">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="display text-xl text-ink">{title}</p>
                    <p className="mt-1 text-[0.9rem] leading-relaxed text-stone">{note}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#enquire" className="btn-primary">
                Start an enquiry
              </Link>
              <Link href="/dine" className="btn-outline">
                Explore dining
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="enquire" className="bg-cream section" aria-labelledby="event-enquiry-heading">
        <div className="shell grid gap-12 lg:grid-cols-[1.55fr_1fr] lg:gap-16">
          <EnquiryForm
            enquiryType="EVENT"
            roomTypes={roomTypes}
            heading="Send an event enquiry"
            intro="Tell us the occasion, the expected guest count and your preferred date — our events team will call you back with options."
          />

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="event-enquiry-heading" className="display text-3xl text-ink">
              What we will ask
            </h2>
            <ul className="mt-7 divide-y divide-line border-y border-line">
              {[
                ["The occasion", "Wedding, corporate, conference or private celebration."],
                ["The date", "Preferred date, or the window you are considering."],
                ["The guest count", "An estimate is enough to begin."],
                ["The feeling", "Setup, food and flow — tell us what matters most."],
              ].map(([title, note]) => (
                <li key={title} className="py-4">
                  <p className="display text-lg text-ink">{title}</p>
                  <p className="mt-1 text-[0.86rem] leading-relaxed text-stone">{note}</p>
                </li>
              ))}
            </ul>
            <div className="relative mt-9 aspect-[16/10] overflow-hidden">
              <MediaImage
                src="/images/hotel-events.jpg"
                alt="Event space at Vela by Svasti"
                sizes="(min-width: 1024px) 30vw, 92vw"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-4 text-[0.82rem] leading-relaxed text-fog">
              An enquiry is not a booking. Our team confirms availability, setup and rates personally.
            </p>
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
