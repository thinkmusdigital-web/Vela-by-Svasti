import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MediaImage } from "@/components/site/MediaImage";
import { Reveal } from "@/components/site/Reveal";
import { ContactLinks } from "@/components/site/ContactLinks";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { TextEffect } from "@/components/core/text-effect";
import { MapPinIcon } from "@/components/site/icons";
import { getContactDetails } from "@/lib/content";
import {
  PUBLIC_ROOM_TYPES,
  ROOM_POLICIES,
  getRoomType,
} from "@/lib/room-types";

export const revalidate = 300;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PUBLIC_ROOM_TYPES.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoomType(slug);
  if (!room) return { title: "Room not found" };

  return {
    title: room.name,
    description: `${room.name} at Vela by Svasti, vip square, Raipur — ${room.sizeSqft} sq ft, ${room.bedType.toLowerCase()}, sleeps up to ${room.maxOccupancy}. Enquire for availability and rates.`,
    alternates: { canonical: `/rooms/${room.slug}` },
    openGraph: {
      title: `${room.name} — Vela by Svasti`,
      description: room.shortDescription,
      images: [{ url: room.image, alt: `${room.name} at Vela by Svasti` }],
    },
  };
}

export default async function RoomDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const room = getRoomType(slug);
  if (!room) notFound();

  const contact = await getContactDetails();
  const related = PUBLIC_ROOM_TYPES.filter((item) => item.slug !== room.slug);

  const gallery = [
    {
      src: room.image,
      alt: `${room.name} at Vela by Svasti`,
      label: room.name,
      note: "Room category",
    },
    {
      src: "/images/hotel-corridor.jpg",
      alt: "Guest corridor at Vela by Svasti",
      label: "The corridor",
      note: "Around the property",
    },
    {
      src: "/images/hotel-lobby.jpg",
      alt: "The lobby at Vela by Svasti",
      label: "The lobby",
      note: "Around the property",
    },
  ];

  return (
    <>
      {/* Room hero */}
      <header className="relative flex min-h-[86svh] items-end overflow-hidden bg-espresso text-cream">
        <div className="absolute inset-0">
          <MediaImage
            src={room.image}
            alt={`${room.name} at Vela by Svasti`}
            sizes="100vw"
            priority
            className="hero-zoom h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/50 to-espresso/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso/70 via-transparent to-transparent" />
        </div>

        <div className="shell relative z-10 w-full pb-14 pt-36 sm:pb-16 lg:pb-20 lg:pt-44">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-cream/50">
              <li>
                <Link href="/" className="transition-colors hover:text-champagne-gold">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/rooms" className="transition-colors hover:text-champagne-gold">
                  Rooms
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-champagne-gold">
                {room.name}
              </li>
            </ol>
          </nav>

          <p className="flex items-center gap-4 font-sans text-[0.64rem] font-semibold uppercase tracking-[0.34em] text-champagne-gold">
            <span className="hero-line block h-px w-10 bg-champagne-gold/70" aria-hidden="true" />
            Stay with us
          </p>
          <h1 className="h-hero mt-6 max-w-4xl text-cream">
            <TextEffect per="char" stagger={16}>
              {room.name}
            </TextEffect>
          </h1>
          <p className="mt-5 max-w-2xl text-[1.02rem] leading-[1.8] text-cream/78 sm:text-[1.08rem]">
            <TextEffect per="word" stagger={18} delay={240}>
              {room.shortDescription}
            </TextEffect>
          </p>

          <dl className="mt-9 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-4 border-t border-cream/15 pt-6 sm:grid-cols-4">
            {[
              ["Size", `${room.sizeSqft} sq ft`],
              ["Bed", room.bedType],
              ["Sleeps", `Up to ${room.maxOccupancy}`],
              ["Rates", "On enquiry"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="font-sans text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-cream/45">
                  {label}
                </dt>
                <dd className="mt-1.5 text-[0.92rem] text-cream/90">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={`/enquire?room=${room.slug}`} className="btn-brass w-full sm:w-auto">
              Enquire about this room
            </Link>
            <Link href="/rooms" className="btn-light-outline w-full sm:w-auto">
              All rooms
            </Link>
          </div>
        </div>
      </header>

      {/* Overview + amenities */}
      <section className="bg-cream section" aria-labelledby="room-overview">
        <div className="shell grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-20">
          <div>
            <p className="flex items-center gap-4 font-sans text-[0.66rem] font-semibold uppercase tracking-[0.3em] text-brass-deep">
              <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
              The room
            </p>
            <h2 id="room-overview" className="h-section mt-5 text-ink">
              <TextEffect inView per="char" stagger={14}>
                Considered, not crowded
              </TextEffect>
            </h2>
            <p className="mt-6 max-w-2xl text-[1.02rem] leading-[1.85] text-stone">{room.description}</p>

            <div className="mt-10 border-t border-line pt-8">
              <p className="eyebrow">In every room</p>
              <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {room.amenities.map((amenity) => (
                  <li key={amenity} className="flex items-start gap-3 text-[0.95rem] text-ink">
                    <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brass" />
                    {amenity}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[0.82rem] leading-relaxed text-fog">
                Amenities listed reflect the verified room setup. Anything you need beyond this — tell
                us in your enquiry and our team will confirm what is possible.
              </p>
            </div>
          </div>

          <aside className="border border-line bg-sand p-7 lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Plan your stay</p>
            <p className="display mt-4 text-[1.7rem] leading-tight text-ink">
              Rates &amp; availability, confirmed personally.
            </p>
            <p className="mt-4 text-[0.9rem] leading-[1.75] text-stone">
              This is an enquiry-based stay. Share your dates and our reservations team will call you
              back with availability and the best rate for your stay.
            </p>
            <div className="mt-6 grid gap-3">
              <Link href={`/enquire?room=${room.slug}`} className="btn-primary w-full">
                Request a stay
              </Link>
              <a href={contact.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline w-full">
                <MapPinIcon className="h-4 w-4" />
                Get directions
              </a>
            </div>
            <div className="mt-7 border-t border-line pt-6">
              <p className="font-sans text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-fog">
                Or reach us directly
              </p>
              <ContactLinks
                contact={contact}
                showEmail={false}
                showDirections={false}
                className="mt-4"
              />
            </div>
          </aside>
        </div>
      </section>

      {/* Photography */}
      <section className="bg-sand section" aria-labelledby="room-gallery">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">A closer look</p>
              <h2 id="room-gallery" className="h-section mt-4 text-ink">
                <TextEffect inView per="char" stagger={14}>
                  The room, and around it
                </TextEffect>
              </h2>
            </div>
            <p className="max-w-sm text-[0.82rem] leading-relaxed text-fog">
              Photographs represent the room category. The exact room allocated is confirmed on
              arrival, subject to availability.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {gallery.map((image, index) => (
              <Reveal key={image.label} variant="clip" delay={index * 100}>
                <figure className="group">
                  <div className={`relative overflow-hidden bg-espresso ${index === 0 ? "aspect-[4/3]" : "aspect-[4/3]"}`}>
                    <MediaImage
                      src={image.src}
                      alt={image.alt}
                      sizes="(min-width: 768px) 31vw, 92vw"
                      className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                    <span className="display text-xl text-ink">{image.label}</span>
                    <span className="font-sans text-[0.56rem] font-semibold uppercase tracking-[0.22em] text-fog">
                      {image.note}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="bg-cream section" aria-labelledby="room-policies">
        <div className="shell grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <p className="eyebrow">Good to know</p>
            <h2 id="room-policies" className="h-section mt-4 text-ink">
              <TextEffect inView per="char" stagger={14}>
                Before you arrive
              </TextEffect>
            </h2>
            <p className="mt-5 max-w-sm text-[0.92rem] leading-[1.8] text-stone">
              A few honest notes about how stays are confirmed at Vela by Svasti.
            </p>
          </div>
          <dl className="divide-y divide-line border-y border-line">
            {ROOM_POLICIES.map((policy, index) => (
              <div key={policy.title} className="grid gap-3 py-6 sm:grid-cols-[auto_1fr] sm:gap-6">
                <dt className="flex items-baseline gap-4">
                  <span className="font-sans text-[0.6rem] font-semibold tracking-[0.2em] text-brass">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="display text-xl text-ink">{policy.title}</span>
                </dt>
                <dd className="text-[0.92rem] leading-[1.8] text-stone sm:pt-1">{policy.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Enquiry form */}
      <section className="bg-sand section" aria-labelledby="room-enquiry">
        <div className="shell grid gap-12 lg:grid-cols-[1.55fr_1fr] lg:gap-16">
          <EnquiryForm
            enquiryType="STAY"
            defaultRoomId={room.id}
            roomTypes={PUBLIC_ROOM_TYPES}
            heading={`Enquire about the ${room.name}`}
            intro="Share your dates and preferences. Our reservations team will call you to confirm availability and rates — this is an enquiry, not a booking."
          />

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">What happens next</p>
            <ol className="mt-6 space-y-5 border-t border-line pt-6">
              {[
                ["You share your dates", "Room, dates, guests and any special requests."],
                ["We call you", "Availability and the best rate for your stay."],
                ["You confirm", "Rates and details are agreed personally with our team."],
              ].map(([title, body]) => (
                <li key={title}>
                  <p className="display text-xl text-ink">{title}</p>
                  <p className="mt-1 text-[0.9rem] leading-relaxed text-stone">{body}</p>
                </li>
              ))}
            </ol>
            <div className="relative mt-10 aspect-[4/3] overflow-hidden">
              <MediaImage
                src="/images/hotel-lobby-wide.jpg"
                alt="The lobby at Vela by Svasti"
                sizes="(min-width: 1024px) 30vw, 92vw"
                className="h-full w-full object-cover"
              />
            </div>
          </aside>
        </div>
      </section>

      {/* Related rooms */}
      <section className="bg-cream section" aria-labelledby="related-rooms">
        <div className="shell">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Also consider</p>
              <h2 id="related-rooms" className="h-section mt-4 text-ink">
                <TextEffect inView per="char" stagger={14}>
                  Other rooms &amp; suites
                </TextEffect>
              </h2>
            </div>
            <Link href="/rooms" className="arrow-link shrink-0">
              View all rooms
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/rooms/${item.slug}`}
                className="group grid grid-cols-[0.9fr_1.1fr] items-stretch border border-line bg-sand"
              >
                <div className="relative overflow-hidden bg-espresso">
                  <MediaImage
                    src={item.image}
                    alt={`${item.name} at Vela by Svasti`}
                    sizes="(min-width: 640px) 20vw, 42vw"
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
                  />
                </div>
                <div className="flex flex-col p-5 sm:p-6">
                  <p className="font-sans text-[0.56rem] font-semibold uppercase tracking-[0.24em] text-fog">
                    {item.sizeSqft} sq ft · Sleeps {item.maxOccupancy}
                  </p>
                  <p className="display mt-2 text-[1.5rem] leading-tight text-ink transition-colors group-hover:text-brass-deep">
                    {item.name}
                  </p>
                  <p className="mt-2 line-clamp-2 text-[0.85rem] leading-relaxed text-stone">
                    {item.shortDescription}
                  </p>
                  <span className="mt-auto pt-4 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-brass-deep">
                    View room
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
