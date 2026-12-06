import type { Metadata } from "next";
import type { Prisma } from "@prisma/client";
import Link from "next/link";
import { MediaImage } from "@/components/site/MediaImage";
import { ParallaxImage } from "@/components/site/ParallaxImage";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { RoomCard } from "@/components/site/RoomCard";
import { HorizontalGallery } from "@/components/site/HorizontalGallery";
import { TextEffect } from "@/components/core/text-effect";
import { Testimonials } from "@/components/site/Testimonials";
import { Logo } from "@/components/site/Logo";
import { ContactLinks } from "@/components/site/ContactLinks";
import { MapPinIcon } from "@/components/site/icons";
import { getContentValue, getContactDetails } from "@/lib/content";
import { PUBLIC_ROOM_TYPES } from "@/lib/room-types";
import { SOURCE_GALLERY } from "@/lib/gallery";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const revalidate = 300;

export const metadata: Metadata = {
  title: {
    absolute: "Lifestyle Hotel in vip square, Raipur | Stay, Dine & Celebrate",
  },
  description:
    "Stay at a contemporary lifestyle hotel in vip square, Raipur. Enjoy comfortable rooms, fine dining, wellness, and celebration venues, all under one roof.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Vela by Svasti",
    title: "Lifestyle Hotel in vip square, Raipur | Stay, Dine & Celebrate",
    description:
      "Stay at a contemporary lifestyle hotel in vip square, Raipur. Enjoy comfortable rooms, fine dining, wellness, and celebration venues, all under one roof.",
    url: SITE_URL,
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Vela by Svasti logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lifestyle Hotel in vip square, Raipur | Stay, Dine & Celebrate",
    description:
      "Stay at a contemporary lifestyle hotel in vip square, Raipur. Enjoy comfortable rooms, fine dining, wellness, and celebration venues, all under one roof.",
    images: ["/opengraph-image.png"],
  },
};

const MARQUEE = ["Stay", "Dine", "Unwind", "Celebrate", "Meet", "Recharge"];

export default async function HomePage() {
  const [
    heroTitle,
    heroTagline,
    heroSubtitle,
    heroKicker,
    heroImage,
    aboutTitle,
    aboutBody,
    aboutImage,
    stayBody,
    diningBody,
    wellnessBody,
    poolBody,
    eventsBody,
    offersBody,
    contact,
  ] = await Promise.all([
    getContentValue("home.hero_title", "Lifestyle Hotel at vip square, Raipur"),
    getContentValue(
      "home.hero_tagline",
      "Stay. Dine. Unwind. Celebrate. Your lifestyle hotel in the heart of Raipur.",
    ),
    getContentValue(
      "home.hero_subtitle",
      "Welcome to a contemporary lifestyle hotel at vip square, Raipur, where comfortable stays, great dining, rejuvenating wellness, and memorable celebrations come together. Whether you're visiting for business, a weekend break, or a special occasion, every moment here is time well spent.",
    ),
    getContentValue("home.hero_kicker", "vip square · Raipur"),
    getContentValue("home.hero_image", "/images/hotel-exterior.jpg"),
    getContentValue("home.about_title", "About Vela"),
    getContentValue(
      "home.about_body",
      "Vela by Svasti is a contemporary lifestyle hospitality destination at vip square, Raipur, Chhattisgarh.",
    ),
    getContentValue("home.about_image", "/images/hotel-lobby.jpg"),
    getContentValue(
      "home.stay_body",
      "More than 70 rooms designed for rest, focus and ease — choose the space that fits your stay.",
    ),
    getContentValue(
      "home.dining_body",
      "A fine dining restaurant, a relaxed café and a premium bar — three ways to gather at the table.",
    ),
    getContentValue(
      "home.wellness_body",
      "Restore at the spa, keep your routine at the gym — wellbeing is part of the stay.",
    ),
    getContentValue(
      "home.pool_body",
      "Take the day up to the rooftop swimming pool — open skies above Raipur.",
    ),
    getContentValue(
      "home.events_body",
      "Weddings, corporate events, conferences and private gatherings — tell us the occasion.",
    ),
    getContentValue(
      "home.offers_body",
      "Seasonal offers and value-added stays, published here as they become available.",
    ),
    getContactDetails(),
  ]);

  // Admin-managed offers remain deferred until a persistent database is provisioned.
  const offers: Prisma.OfferGetPayload<object>[] = [];

  const galleryTeaser = SOURCE_GALLERY.slice(0, 7).map((image) => ({
    src: image.url,
    alt: image.alt,
    title: image.title,
    category: image.category.charAt(0) + image.category.slice(1).toLowerCase(),
  }));

  const venues = [
    {
      image: "/images/hotel-restaurant.jpg",
      alt: "Fine dining restaurant at Vela by Svasti",
      label: "Fine Dining",
      title: "An unhurried table",
      body: "A considered setting for long lunches, quiet dinners and the conversations in between.",
    },
    {
      image: "/images/hotel-cafe.jpg",
      alt: "Café at Vela by Svasti",
      label: "Café",
      title: "Slow mornings",
      body: "Coffee, working lunches and the easy pause between one part of the day and the next.",
    },
    {
      image: "/images/hotel-bar.jpg",
      alt: "Premium bar at Vela by Svasti",
      label: "Bar",
      title: "Evenings, well kept",
      body: "A premium bar for the end of the day — measured, warm and entirely your own.",
    },
  ];

  return (
    <>
      {/* A. Cinematic hero */}
      <section
        className="relative flex min-h-[100svh] items-end overflow-hidden bg-espresso text-cream"
        aria-label="Lifestyle hotel at vip square, Raipur"
      >
        <div className="absolute inset-0">
          <MediaImage
            src={heroImage}
            alt="The exterior of Vela by Svasti at vip square, Raipur"
            className="hero-zoom h-full w-full object-cover"
            priority
          />
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={heroImage}
            aria-hidden="true"
            className="motion-video absolute inset-0 h-full w-full object-cover"
          >
            <source src="/videos/vela-hero.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/45 to-espresso/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso/65 via-transparent to-transparent" />
        </div>

        <div className="shell relative z-10 w-full pb-10 pt-36 sm:pb-12 lg:pb-14 lg:pt-40">
          <div className="max-w-4xl">
            <Logo
              variant="dark-surface"
              layout="full"
              height={104}
              priority
              className="hero-logo mb-8 h-auto w-[clamp(6.5rem,11vw,9.5rem)]"
            />
            <p className="mb-6 flex items-center gap-4 font-sans text-[0.64rem] font-semibold uppercase tracking-[0.34em] text-champagne-gold">
              <span className="hero-line block h-px w-12 bg-champagne-gold/70" aria-hidden="true" />
              {heroKicker}
            </p>
            <h1 className="h-hero max-w-5xl text-cream">
              <TextEffect per="char" stagger={14}>
                {heroTitle}
              </TextEffect>
            </h1>
            <p className="display mt-5 max-w-3xl text-[clamp(1.35rem,2.8vw,2.1rem)] italic text-cream/88">
              <TextEffect per="char" stagger={10} duration={320} delay={280}>
                {heroTagline}
              </TextEffect>
            </p>
            <p className="mt-6 max-w-2xl text-[0.98rem] leading-[1.85] text-cream/72 sm:text-[1.05rem]">
              <TextEffect per="word" stagger={14} duration={300} delay={520}>
                {heroSubtitle}
              </TextEffect>
            </p>
            <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <Link href="/enquire" className="btn-brass w-full sm:w-auto">
                Enquire Now
              </Link>
              <Link href="#welcome" className="btn-light-outline w-full sm:w-auto">
                Explore Vela
              </Link>
            </div>
          </div>

          <div className="mt-12 flex items-end justify-between gap-6 border-t border-cream/15 pt-5">
            <a
              href="#welcome"
              className="group inline-flex items-center gap-3 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-cream/55 transition-colors hover:text-champagne-gold"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/25">
                <svg className="scroll-cue" width="14" height="20" viewBox="0 0 16 22" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                  <path d="M8 1v18M2 13l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              Scroll to discover
            </a>
            <p className="hidden text-right font-sans text-[0.6rem] uppercase tracking-[0.26em] text-cream/45 sm:block">
              Contemporary lifestyle hotel
              <span className="mx-2 text-champagne-gold/60">·</span>
              Raipur, Chhattisgarh
            </p>
          </div>
        </div>
      </section>

      {/* Concept marquee */}
      <div className="overflow-hidden border-b border-line bg-cream py-4" aria-hidden="true">
        <div className="marquee-track items-center gap-8">
          {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((word, index) => (
            <span key={`${word}-${index}`} className="flex items-center gap-8 whitespace-nowrap">
              <span className="display text-[1.35rem] italic text-ink/75">{word}</span>
              <span className="text-[0.6rem] text-brass">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* B. Welcome */}
      <section id="welcome" className="bg-cream section" aria-labelledby="home-about">
        <div className="shell grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-20">
          <Reveal variant="clip" className="relative">
            <ParallaxImage
              src={aboutImage}
              alt="The lobby at Vela by Svasti"
              className="aspect-[4/5] w-full"
              sizes="(min-width: 1024px) 47vw, 92vw"
            />
            <div className="absolute -bottom-8 -right-4 hidden w-52 border border-line bg-cream p-4 shadow-[0_24px_60px_rgba(43,18,9,0.14)] sm:block lg:-right-10 lg:w-64">
              <p className="eyebrow">Since</p>
              <p className="display mt-2 text-[2.4rem] leading-none text-ink">Vela</p>
              <p className="mt-2 text-[0.78rem] leading-relaxed text-fog">
                A contemporary address for stays, dining and celebrations in Raipur.
              </p>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Welcome to Vela"
              index="01"
              title={aboutTitle}
              body={aboutBody}
              id="home-about"
            />
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link href="/about" className="btn-outline">
                Read more
              </Link>
              <Link href="/enquire" className="arrow-link">
                Plan your stay
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>

            <dl className="mt-10 grid gap-x-8 gap-y-5 border-t border-line pt-8 sm:grid-cols-2">
              {[
                ["70+", "Rooms & suites"],
                ["Three", "Dining venues"],
                ["Spa & gym", "Wellbeing under one roof"],
                ["Rooftop pool", "Open skies above Raipur"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="display text-[1.6rem] text-ink">{value}</dt>
                  <dd className="mt-1 font-sans text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-fog">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* C. Rooms & Suites */}
      <section className="bg-sand section" aria-labelledby="home-stay">
        <div className="shell">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Rooms & Suites"
              index="02"
              title="Space to settle in"
              body={stayBody}
              id="home-stay"
            />
            <Link href="/rooms" className="btn-outline shrink-0">
              View all rooms
            </Link>
          </div>

          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {PUBLIC_ROOM_TYPES.map((room, index) => (
              <RoomCard key={room.id} room={room} index={index} />
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-line pt-7 sm:flex-row sm:items-center">
            <p className="max-w-xl text-[0.9rem] leading-relaxed text-fog">
              Rates and availability are confirmed personally by our reservations team. Every stay
              begins with an enquiry — never an automated booking.
            </p>
            <Link href="/enquire" className="btn-primary shrink-0">
              Request a stay
            </Link>
          </div>
        </div>
      </section>

      {/* D. Dining */}
      <section className="bg-espresso text-cream section" aria-labelledby="home-dining">
        <div className="shell">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Dine"
              index="03"
              title="Three ways to gather"
              body={diningBody}
              dark
              id="home-dining"
            />
            <Link href="/dine" className="btn-light-outline shrink-0">
              Explore dining
            </Link>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6 lg:gap-8">
            {venues.map((venue, index) => (
              <Reveal key={venue.label} delay={index * 90} className="group">
                <Link href="/dine" className="block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-ink">
                    <MediaImage
                      src={venue.image}
                      alt={venue.alt}
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 31vw, 92vw"
                      className="h-full w-full object-cover opacity-90 transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent"
                    />
                    <p className="absolute left-5 top-5 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-champagne-gold">
                      {String(index + 1).padStart(2, "0")} — {venue.label}
                    </p>
                  </div>
                  <h3 className="display mt-5 text-[1.7rem] text-cream transition-colors group-hover:text-champagne-gold">
                    {venue.title}
                  </h3>
                  <p className="mt-2 text-[0.9rem] leading-[1.75] text-cream/62">{venue.body}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* E. Rooftop pool */}
      <section className="relative flex min-h-[78svh] items-end overflow-hidden bg-espresso text-cream" aria-labelledby="home-pool">
        <div className="absolute inset-0">
          <ParallaxImage
            src="/images/rooftop-pool-enhanced.png"
            alt="The rooftop swimming pool at Vela by Svasti"
            className="h-full w-full"
            sizes="100vw"
            speed={80}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/50 to-espresso/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso/70 via-transparent to-transparent" />
        </div>

        <div className="shell relative z-10 w-full pb-16 pt-36 lg:pb-24">
          <Reveal className="max-w-2xl">
            <p className="flex items-center gap-4 font-sans text-[0.66rem] font-semibold uppercase tracking-[0.3em] text-champagne-gold">
              <span className="h-px w-8 bg-current opacity-60" aria-hidden="true" />
              Rooftop pool
            </p>
            <h2 id="home-pool" className="display mt-5 text-[clamp(2.4rem,5.5vw,4.4rem)] text-cream">
              <TextEffect inView per="char" stagger={16}>
                Open skies above Raipur
              </TextEffect>
            </h2>
            <p className="mt-6 max-w-xl text-[1.02rem] leading-[1.8] text-cream/72">
              <TextEffect inView per="word" stagger={18} delay={100}>
                {poolBody}
              </TextEffect>
            </p>
            <p className="mt-4 text-[0.82rem] leading-relaxed text-cream/45">
              Pool access, timings and guest policies are confirmed with our team.
            </p>
            <Link href="/leisure" className="btn-brass mt-8">
              Explore leisure
            </Link>
          </Reveal>
        </div>
      </section>

      {/* F. Wellness */}
      <section className="bg-cream section" aria-labelledby="home-wellness">
        <div className="shell grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div className="order-2 lg:order-1">
            <SectionHeading
              eyebrow="Wellness"
              index="05"
              title="Restore, or keep the routine"
              body={wellnessBody}
              id="home-wellness"
            />
            <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2">
              {[
                ["Spa", "Slow down on purpose."],
                ["Gym", "Stay strong on the road."],
              ].map(([title, body]) => (
                <div key={title} className="bg-sand p-6">
                  <p className="display text-2xl text-ink">{title}</p>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-fog">{body}</p>
                </div>
              ))}
            </div>
            <Link href="/wellness" className="btn-outline mt-8">
              Explore wellness
            </Link>
          </div>

          <div className="order-1 grid grid-cols-2 gap-4 lg:order-2 lg:gap-6">
            <Reveal variant="clip">
              <ParallaxImage
                src="/images/spa-hotel.png"
                alt="A spa treatment room at Vela by Svasti"
                className="aspect-[3/4] w-full"
                sizes="(min-width: 1024px) 24vw, 45vw"
                speed={50}
              />
            </Reveal>
            <Reveal variant="clip" delay={120} className="mt-10">
              <ParallaxImage
                src="/images/gym-enhanced.png"
                alt="The fitness room at Vela by Svasti"
                className="aspect-[3/4] w-full"
                sizes="(min-width: 1024px) 24vw, 45vw"
                speed={50}
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* G. Events */}
      <section className="bg-sand section" aria-labelledby="home-events">
        <div className="shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal variant="clip">
            <ParallaxImage
              src="/images/hotel-events.jpg"
              alt="Banquet and event space at Vela by Svasti"
              className="aspect-[4/5] w-full lg:aspect-[4/4.6]"
              sizes="(min-width: 1024px) 45vw, 92vw"
              speed={60}
            />
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Events & celebrations"
              index="06"
              title="Occasions, celebrated"
              body={eventsBody}
              id="home-events"
            />
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {[
                ["Weddings", "Full celebrations, from intimate to grand."],
                ["Corporate & conferences", "Offsites, launches, annual days and town halls."],
                ["Private gatherings", "Birthdays, anniversaries and quiet calendar moments."],
              ].map(([title, body]) => (
                <li key={title} className="flex items-start justify-between gap-6 py-4">
                  <div>
                    <p className="display text-xl text-ink">{title}</p>
                    <p className="mt-1 text-[0.85rem] leading-relaxed text-fog">{body}</p>
                  </div>
                  <span aria-hidden="true" className="mt-1 text-brass">
                    ✦
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/events" className="btn-primary">
                Plan an event
              </Link>
              <Link href="/enquire?type=event" className="btn-outline">
                Event enquiry
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* H. Offers */}
      <section className="bg-cream section" aria-labelledby="home-offers">
        <div className="shell">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Offers & packages"
              index="07"
              title="Value, thoughtfully added"
              body={offersBody}
              id="home-offers"
            />
            <Link href="/offers" className="btn-outline shrink-0">
              View all offers
            </Link>
          </div>

          {offers.length > 0 ? (
            <div className="mt-14 grid gap-7 md:grid-cols-3">
              {offers.map((offer) => (
                <Link key={offer.id} href={`/offers/${offer.slug}`} className="group border border-line bg-sand">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <MediaImage
                      src={offer.imageUrl || "/images/hotel-exterior.jpg"}
                      alt={offer.name}
                      sizes="(min-width: 1400px) 430px, (min-width: 768px) 31vw, 92vw"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="p-6">
                    <p className="display text-2xl text-ink">{offer.name}</p>
                    <p className="mt-2 line-clamp-2 text-[0.9rem] text-stone">{offer.description}</p>
                    <p className="mt-5 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-brass-deep">
                      View details
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <Reveal className="mt-14">
              <div className="relative overflow-hidden border border-line bg-sand">
                <div className="grid gap-8 p-8 sm:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
                  <div>
                    <p className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-brass-deep">
                      No active offers at present
                    </p>
                    <p className="display mt-4 max-w-xl text-[clamp(1.8rem,3.2vw,2.8rem)] leading-tight text-ink">
                      Seasonal offers are shared personally, as they are released.
                    </p>
                    <p className="mt-4 max-w-lg text-[0.95rem] leading-[1.8] text-stone">
                      Tell us your dates and what brings you to Raipur. Our team will share what is
                      available for your stay — including any value-added packages.
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link href="/enquire" className="btn-primary">
                        Enquire for your dates
                      </Link>
                      <Link href="/offers" className="btn-outline">
                        View offers
                      </Link>
                    </div>
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden lg:aspect-[4/5]">
                    <MediaImage
                      src="/images/hotel-lobby.jpg"
                      alt="The lobby at Vela by Svasti"
                      sizes="(min-width: 1024px) 30vw, 92vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* I. Guest experiences */}
      <Testimonials />

      {/* Gallery teaser */}
      <section className="bg-espresso text-cream section" aria-labelledby="home-gallery">
        <div className="shell">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Gallery"
              index="08"
              title="A look around"
              body="Authentic photography of the property — architecture, rooms, dining, wellness and celebrations."
              dark
              id="home-gallery"
            />
            <Link href="/gallery" className="btn-light-outline shrink-0">
              View gallery
            </Link>
          </div>
          <div className="mt-12">
            <HorizontalGallery items={galleryTeaser} label="A look around Vela by Svasti" dark />
          </div>
        </div>
      </section>

      {/* J. Location & contact */}
      <section className="bg-sand section" aria-labelledby="home-location">
        <div className="shell grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Location & contact"
              index="09"
              title="vip square, Raipur"
              body="Vela by Svasti is at vip square, Raipur, Chhattisgarh — easy to reach, easy to stay."
              id="home-location"
            />
            <address className="mt-6 text-[1.02rem] not-italic leading-relaxed text-ink">
              {contact.address}
            </address>
            <ContactLinks
              contact={contact}
              layout="stack"
              showEmail={false}
              showDirections={false}
              className="mt-6"
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/location" className="btn-primary">
                Visit location page
              </Link>
              <a
                href={contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <MapPinIcon className="h-4 w-4" />
                Get directions
              </a>
            </div>
          </div>

          <Reveal variant="clip">
            {contact.mapEmbedUrl ? (
              <div className="aspect-[4/3] overflow-hidden border border-line">
                <iframe
                  src={contact.mapEmbedUrl}
                  title="Map — Vela by Svasti, vip square, Raipur"
                  className="h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  sandbox="allow-scripts allow-same-origin allow-popups"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="relative aspect-[4/3] overflow-hidden border border-line bg-espresso">
                <MediaImage
                  src="/images/hotel-exterior.jpg"
                  alt="Vela by Svasti at vip square, Raipur"
                  sizes="(min-width: 1024px) 48vw, 92vw"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <div>
                    <p className="font-sans text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-champagne-gold">
                      Vela by Svasti
                    </p>
                    <p className="display mt-1 text-2xl text-cream">vip square, Raipur</p>
                  </div>
                  <a
                    href={contact.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open Vela by Svasti location in Google Maps"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream/40 text-cream transition-colors hover:border-champagne-gold hover:bg-champagne-gold hover:text-ink"
                  >
                    <MapPinIcon className="h-5 w-5" />
                  </a>
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
