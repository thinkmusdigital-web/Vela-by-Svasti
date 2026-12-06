import type { Metadata } from "next";
import Link from "next/link";
import { MediaImage } from "@/components/site/MediaImage";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { ContactLinks } from "@/components/site/ContactLinks";
import { MapPinIcon } from "@/components/site/icons";
import { getContactDetails, getContentValue } from "@/lib/content";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Location",
  description:
    "Vela by Svasti is located at vip square, Raipur, Chhattisgarh. Get directions and reach us easily.",
  alternates: { canonical: "/location" },
};

export default async function LocationPage() {
  const [contact, body] = await Promise.all([
    getContactDetails(),
    getContentValue(
      "location.page_body",
      "Vela by Svasti is at vip square, Raipur, Chhattisgarh — easy to reach and easy to find.",
    ),
  ]);

  return (
    <>
      <PageHero
        eyebrow="Location"
        title="vip square, Raipur"
        intro={body}
        image="/images/hotel-exterior.jpg"
        imageAlt="Vela by Svasti at vip square, Raipur"
        meta="Chhattisgarh, India"
        actions={
          <a
            href={contact.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brass"
          >
            <MapPinIcon className="h-4 w-4" />
            Get directions
          </a>
        }
      />

      <section className="bg-cream section" aria-labelledby="getting-here">
        <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Getting here"
              index="01"
              title="Easy to reach, easy to find"
              id="getting-here"
            />
            <address className="mt-7 border-l-2 border-brass pl-5 text-[1.05rem] not-italic leading-[1.8] text-ink">
              {contact.address}
            </address>

            <div className="mt-7">
              <ContactLinks
                contact={contact}
                showDirections
                directionsLabel="View on Google Maps"
              />
            </div>

            <p className="mt-8 max-w-sm text-[0.85rem] leading-relaxed text-fog">
              Use Get Directions for turn-by-turn navigation to the property. Our team is happy to
              guide you over the phone or WhatsApp.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/enquire" className="btn-primary">
                Enquire now
              </Link>
              <Link href="/about" className="btn-outline">
                About Vela
              </Link>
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
                  alt="Vela by Svasti — vip square, Raipur"
                  sizes="(min-width: 1024px) 56vw, 92vw"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <div>
                    <p className="font-sans text-[0.58rem] font-semibold uppercase tracking-[0.28em] text-champagne-gold">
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

      <section className="border-y border-line bg-sand" aria-label="Nearby and on arrival">
        <div className="shell grid gap-8 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
          {[
            ["Address", contact.address],
            ["At the door", "vip square, Raipur, Chhattisgarh"],
            ["Directions", "Open in Google Maps for turn-by-turn navigation."],
            ["Questions", "Call or WhatsApp — our team will guide you in."],
          ].map(([title, note], index) => (
            <div key={title} className="border-t border-line pt-5">
              <p className="font-sans text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-brass-deep">
                {String(index + 1).padStart(2, "0")} — {title}
              </p>
              <p className="mt-3 text-[0.92rem] leading-[1.75] text-stone">{note}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
