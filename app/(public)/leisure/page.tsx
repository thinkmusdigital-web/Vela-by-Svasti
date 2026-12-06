import type { Metadata } from "next";
import Link from "next/link";
import { MediaImage } from "@/components/site/MediaImage";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { TextEffect } from "@/components/core/text-effect";
import { getContentValue } from "@/lib/content";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Leisure",
  description:
    "Rooftop swimming pool and leisure spaces at Vela by Svasti, vip square, Raipur. Enquire for access and timings.",
  alternates: { canonical: "/leisure" },
};

export default async function LeisurePage() {
  const body = await getContentValue(
    "leisure.pool_body",
    "A rooftop swimming pool with open views over Raipur.",
  );

  return (
    <>
      <header className="relative flex min-h-[92svh] items-end overflow-hidden bg-espresso text-cream">
        <div className="absolute inset-0">
          <MediaImage
            src="/images/rooftop-pool-enhanced.png"
            alt="The rooftop swimming pool at Vela by Svasti"
            sizes="100vw"
            priority
            className="hero-zoom h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/45 to-espresso/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso/65 via-transparent to-transparent" />
        </div>

        <div className="shell relative z-10 w-full pb-14 pt-36 sm:pb-16 lg:pb-20 lg:pt-44">
          <div className="max-w-3xl">
            <p className="flex items-center gap-4 font-sans text-[0.64rem] font-semibold uppercase tracking-[0.34em] text-champagne-gold">
              <span className="hero-line block h-px w-10 bg-champagne-gold/70" aria-hidden="true" />
              Leisure · Rooftop pool
            </p>
            <h1 className="h-hero mt-6 text-cream">
              <TextEffect per="char" stagger={16}>
                Up to the rooftop
              </TextEffect>
            </h1>
            <p className="display mt-5 max-w-2xl text-[clamp(1.35rem,2.8vw,2.1rem)] italic text-cream/88">
              <TextEffect per="char" stagger={10} duration={320} delay={240}>
                Open skies above Raipur.
              </TextEffect>
            </p>
            <p className="mt-6 max-w-xl text-[1rem] leading-[1.85] text-cream/72">
              <TextEffect per="word" stagger={16} duration={300} delay={440}>
                {body}
              </TextEffect>
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/enquire" className="btn-brass w-full sm:w-auto">
                Enquire now
              </Link>
              <Link href="/wellness" className="btn-light-outline w-full sm:w-auto">
                Explore wellness
              </Link>
            </div>
          </div>

          <div className="mt-12 flex items-end justify-between gap-6 border-t border-cream/15 pt-5">
            <p className="font-sans text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-cream/50">
              Vela by Svasti · vip square, Raipur
            </p>
            <p className="hidden text-right font-sans text-[0.6rem] uppercase tracking-[0.24em] text-cream/45 sm:block">
              Pool access &amp; timings confirmed with our team
            </p>
          </div>
        </div>
      </header>

      <section className="bg-cream section" aria-labelledby="pool-details">
        <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="eyebrow">The rooftop</p>
            <h2 id="pool-details" className="h-section mt-4 text-ink">
              <TextEffect inView per="char" stagger={14}>
                A pause above the city
              </TextEffect>
            </h2>
            <p className="mt-6 max-w-md text-[1rem] leading-[1.85] text-stone">
              Take the day upstairs. The rooftop pool is a quiet place to reset between plans — a
              swim, a long view, and time that feels like your own.
            </p>
            <p className="mt-4 max-w-md text-[0.88rem] leading-[1.8] text-fog">
              Pool access, timings and guest policies are confirmed with our team. Tell us what you
              have in mind and we will share what is possible during your stay.
            </p>
            <Link href="/enquire" className="btn-primary mt-8">
              Enquire for your stay
            </Link>
          </div>

          <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
            {[
              ["Rooftop pool", "Open skies, city views."],
              ["Guest access", "Confirmed with our team."],
              ["Timings", "Shared on enquiry."],
              ["The mood", "Slow, unhurried, above it all."],
            ].map(([title, note], index) => (
              <Reveal key={title} delay={index * 70} variant="fade">
                <div className="h-full bg-sand p-6 sm:p-7">
                  <p className="font-sans text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-brass-deep">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="display mt-3 text-[1.45rem] leading-tight text-ink">{title}</p>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-fog">{note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-espresso" aria-label="Rooftop pool at Vela by Svasti">
        <div className="relative min-h-[60svh]">
          <MediaImage
            src="/images/rooftop-pool-enhanced.png"
            alt="The rooftop pool at Vela by Svasti"
            sizes="100vw"
            className="h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/30 to-transparent" />
          <div className="shell relative z-10 flex min-h-[60svh] items-end py-14">
            <p className="display max-w-2xl text-[clamp(1.8rem,4vw,3rem)] italic text-cream">
              “Some of the best moments of a stay happen above the plans.”
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
