import type { Metadata } from "next";
import type { Prisma } from "@prisma/client";
import Link from "next/link";
import { MediaImage } from "@/components/site/MediaImage";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { formatDay } from "@/lib/format";
import { getContentValue } from "@/lib/content";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Offers",
  description:
    "Current offers at Vela by Svasti, vip square, Raipur. View details and enquire for availability.",
  alternates: { canonical: "/offers" },
};

export default async function OffersPage() {
  const body = await getContentValue(
    "home.offers_body",
    "Seasonal offers and value-added stays, published here as they become available.",
  );

  const offers: Prisma.OfferGetPayload<{ include: { roomType: { select: { name: true } } } }>[] = []; // Deferred until a database is provisioned.

  return (
    <>
      <PageHero
        eyebrow="Offers"
        title="Value, thoughtfully added"
        intro={body}
        image="/images/hotel-lobby.jpg"
        imageAlt="The lobby at Vela by Svasti"
        meta="Offers & packages · vip square, Raipur"
        actions={
          <Link href="/enquire" className="btn-brass">
            Enquire for your dates
          </Link>
        }
      />

      <section className="bg-cream section" aria-label="Offers">
        <div className="shell">
          {offers.length > 0 ? (
            <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {offers.map((offer) => (
                <li key={offer.id}>
                  <article className="group flex h-full flex-col border border-line bg-sand">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <MediaImage
                        src={offer.imageUrl || "/images/hotel-exterior.jpg"}
                        alt={offer.name}
                        sizes="(min-width: 1400px) 425px, (min-width: 1024px) calc((100vw - 132px) / 3), (min-width: 640px) calc((100vw - 100px) / 2), 100vw"
                        className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="display text-2xl text-ink">{offer.name}</p>
                      {(offer.validFrom || offer.validUntil) && (
                        <p className="mt-1 font-sans text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-fog">
                          {offer.validFrom ? `From ${formatDay(offer.validFrom)}` : ""}
                          {offer.validFrom && offer.validUntil ? " · " : ""}
                          {offer.validUntil ? `Until ${formatDay(offer.validUntil)}` : ""}
                        </p>
                      )}
                      {offer.roomType && (
                        <p className="mt-1 font-sans text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-brass-deep">
                          Applicable to {offer.roomType.name}
                        </p>
                      )}
                      <p className="mt-3 flex-1 text-[0.92rem] leading-[1.75] text-stone">
                        {offer.description}
                      </p>
                      <div className="mt-6 flex gap-3">
                        <Link href={`/offers/${offer.slug}`} className="btn-outline flex-1 px-4 py-3">
                          View details
                        </Link>
                        <Link href="/enquire" className="btn-primary flex-1 px-4 py-3">
                          Enquire
                        </Link>
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          ) : (
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20">
              <div>
                <SectionHeading
                  eyebrow="Offers & packages"
                  index="01"
                  title="Seasonal offers, shared personally"
                  body="There are no published offers at this moment. Tell us your dates and what brings you to Raipur — our team will share what is available for your stay, including any value-added packages."
                />
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/enquire" className="btn-primary">
                    Enquire for your dates
                  </Link>
                  <Link href="/rooms" className="btn-outline">
                    Explore rooms
                  </Link>
                </div>

                <ul className="mt-10 divide-y divide-line border-y border-line">
                  {[
                    ["Share your dates", "When you are travelling and for how long."],
                    ["We check availability", "Rooms, rates and any applicable packages."],
                    ["You confirm directly", "Details agreed with our team, not an automated booking."],
                  ].map(([title, note], index) => (
                    <li key={title} className="flex items-start gap-5 py-4">
                      <span className="mt-1 font-sans text-[0.6rem] font-semibold tracking-[0.22em] text-brass">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="display text-lg text-ink">{title}</p>
                        <p className="mt-0.5 text-[0.86rem] leading-relaxed text-fog">{note}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <Reveal variant="clip" className="relative">
                <div className="relative aspect-[4/5] overflow-hidden bg-espresso">
                  <MediaImage
                    src="/images/hotel-lobby-wide.jpg"
                    alt="The lobby at Vela by Svasti"
                    sizes="(min-width: 1024px) 45vw, 92vw"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7">
                    <p className="font-sans text-[0.58rem] font-semibold uppercase tracking-[0.28em] text-champagne-gold">
                      Vela by Svasti
                    </p>
                    <p className="display mt-2 max-w-xs text-[1.7rem] leading-tight text-cream">
                      Every stay begins with a conversation.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
