import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ContactLinks } from "@/components/site/ContactLinks";
import { Reveal } from "@/components/site/Reveal";
import { MediaImage } from "@/components/site/MediaImage";
import { TextEffect } from "@/components/core/text-effect";
import { getContactDetails } from "@/lib/content";
import { PUBLIC_ROOM_TYPES } from "@/lib/room-types";

export const metadata: Metadata = {
  title: "Enquire Now",
  description:
    "Send an enquiry to Vela by Svasti, vip square, Raipur. Rooms, dining, wellness and events — our team will call you back to confirm availability and rates.",
  alternates: { canonical: "/enquire" },
};

interface PageProps {
  searchParams: Promise<{ type?: string; room?: string; event?: string }>;
}

export default async function EnquirePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const rawType = params.type ?? "stay";
  const enquiryType = rawType === "event" ? "EVENT" : rawType === "general" ? "GENERAL" : "STAY";
  const roomSlug = params.room;
  const eventType = params.event;

  const contact = await getContactDetails();
  const roomTypes = PUBLIC_ROOM_TYPES;
  const defaultRoom = roomSlug ? roomTypes.find((room) => room.slug === roomSlug) : undefined;

  const isEvent = enquiryType === "EVENT";
  const isGeneral = enquiryType === "GENERAL";

  const eyebrow = isEvent ? "Plan an Event" : isGeneral ? "Get in Touch" : "Request a Stay";
  const title = isEvent ? "Tell us about your occasion" : isGeneral ? "We’d love to hear from you" : "Plan your stay";
  const intro = isEvent
    ? "Tell us the occasion, the date and the expected guest count — our events team will call you back with options."
    : isGeneral
      ? "Questions about rooms, dining, events or partnerships? Send us a note."
      : "Share your dates and preferences. Our reservations team will call you to confirm availability and rates — this is an enquiry, not a booking.";

  const steps = [
    { title: "Enquiry", body: "You share your dates and preferences." },
    { title: "Our call", body: "A team member contacts you personally." },
    { title: "Confirmation", body: "Rates and availability are confirmed over the call." },
  ];

  return (
    <>
      <header className="relative overflow-hidden bg-sand">
        <div className="shell pb-12 pt-32 sm:pb-14 sm:pt-36">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 font-sans text-[0.58rem] font-semibold uppercase tracking-[0.26em] text-fog">
              <li>
                <Link href="/" className="transition-colors hover:text-brass-deep">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-brass-deep">
                Enquire
              </li>
            </ol>
          </nav>
          <p className="flex items-center gap-4 font-sans text-[0.64rem] font-semibold uppercase tracking-[0.32em] text-brass-deep">
            <span className="h-px w-9 bg-current opacity-50" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="display mt-5 max-w-3xl text-[clamp(2.4rem,5.5vw,4rem)] leading-[1.02] text-ink">
            <TextEffect per="char" stagger={14}>
              {title}
            </TextEffect>
          </h1>
          <p className="mt-5 max-w-2xl text-[1.02rem] leading-[1.8] text-stone">
            <TextEffect per="word" stagger={16} delay={200}>
              {intro}
            </TextEffect>
          </p>
        </div>
      </header>

      <section className="bg-cream" aria-label="Enquiry form">
        <div className="shell grid gap-12 py-14 lg:grid-cols-[1.55fr_1fr] lg:gap-16 lg:py-20">
          <EnquiryForm
            enquiryType={enquiryType}
            defaultRoomId={defaultRoom?.id}
            defaultEventType={eventType?.toUpperCase()}
            roomTypes={roomTypes}
            heading={isEvent ? "Event Enquiry" : isGeneral ? "Contact Form" : "Request a Stay"}
          />

          <aside className="space-y-10 lg:sticky lg:top-28 lg:self-start">
            <div>
              <p className="eyebrow mb-5">What happens next</p>
              <ol className="space-y-5 border-t border-line pt-6">
                {steps.map((step, index) => (
                  <li key={step.title} className="flex items-start gap-4">
                    <span className="font-sans text-[0.6rem] font-semibold tracking-[0.2em] text-brass sm:pt-1">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="display text-xl text-ink">{step.title}</p>
                      <p className="mt-1 text-[0.9rem] leading-relaxed text-stone">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <p className="eyebrow mb-5">Prefer to talk?</p>
              <address className="not-italic">
                <p className="text-[0.95rem] leading-relaxed text-stone">{contact.address}</p>
              </address>
              <ContactLinks contact={contact} showDirections={false} className="mt-5" />
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href="#enquiry-form" className="btn-brass">
                  Submit enquiry
                </a>
                <Link href="/location" className="btn-outline">
                  Visit us
                </Link>
              </div>
              <p className="mt-6 text-[0.82rem] leading-relaxed text-fog">
                The enquiry form is protected against spam. Submissions are reviewed by our team and
                answered personally.
              </p>
            </div>

            <Reveal variant="clip">
              <div className="relative aspect-[4/3] overflow-hidden">
                <MediaImage
                  src="/images/hotel-lobby.jpg"
                  alt="The lobby at Vela by Svasti"
                  sizes="(min-width: 1024px) 28vw, 92vw"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" />
                <p className="absolute inset-x-0 bottom-0 p-5 font-sans text-[0.58rem] font-semibold uppercase tracking-[0.26em] text-champagne-gold">
                  Vela by Svasti · vip square, Raipur
                </p>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
