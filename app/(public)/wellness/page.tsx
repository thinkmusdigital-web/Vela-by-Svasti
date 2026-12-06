import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ImageCarousel } from "@/components/site/ImageCarousel";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { getContentValue } from "@/lib/content";
import { wellnessSpaSlides, wellnessGymSlides } from "@/lib/wellness-images";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Wellness",
  description:
    "Spa and gym at Vela by Svasti, vip square, Raipur — wellbeing as part of the stay. Enquire for services and timings.",
  alternates: { canonical: "/wellness" },
};

const sliderSizes =
  "(min-width: 1400px) 745px, (min-width: 1024px) calc((100vw - 128px) * 0.5833), 100vw";

export default async function WellnessPage() {
  const [spaBody, gymBody] = await Promise.all([
    getContentValue(
      "wellness.spa_body",
      "Treatments and therapies to help you slow down. Services and timings are shared by our team.",
    ),
    getContentValue(
      "wellness.gym_body",
      "A fully equipped gym for guests who keep their routine on the road. Access details are shared by our team.",
    ),
  ]);

  return (
    <>
      <PageHero
        eyebrow="Wellness"
        title="Restore & recharge"
        intro="Between the spa and the gym, Vela makes space for you to slow down or stay strong — whatever your day needs."
        image="/images/spa-hotel.png"
        imageAlt="A calm spa treatment room at Vela by Svasti"
        meta="Spa · Gym · Wellbeing"
        actions={
          <Link href="/enquire" className="btn-brass">
            Enquire for wellness
          </Link>
        }
      />

      <section className="bg-cream section" aria-labelledby="wellness-facilities">
        <div className="shell">
          <SectionHeading
            eyebrow="Two ways to reset"
            index="01"
            title="Slow down, or keep the routine"
            body="Wellbeing is part of the stay at Vela. Choose the pace that suits the day — from a quiet treatment to a focused session."
            id="wellness-facilities"
          />

          <div className="mt-16 space-y-20 lg:space-y-28">
            <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <Reveal variant="clip" className="lg:col-span-7">
                <ImageCarousel
                  label="Spa at Vela by Svasti"
                  images={wellnessSpaSlides}
                  sizes={sliderSizes}
                  className="aspect-[16/10]"
                />
              </Reveal>
              <div className="lg:col-span-5">
                <p className="flex items-center gap-4 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-brass-deep">
                  <span className="font-display text-[0.95rem] tracking-[0.05em] opacity-70">01</span>
                  <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
                  Spa
                </p>
                <h2 className="display mt-5 text-[clamp(2rem,3.6vw,3rem)] leading-[1.03] text-ink">
                  Slow down on purpose
                </h2>
                <p className="mt-5 text-[1rem] leading-[1.85] text-stone">{spaBody}</p>
                <p className="mt-4 border-l-2 border-brass pl-4 text-[0.86rem] leading-relaxed text-fog">
                  Services and timings are confirmed with our team.
                </p>
                <Link href="/enquire" className="btn-outline mt-7">
                  Enquire for the spa
                </Link>
              </div>
            </article>

            <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <Reveal variant="clip" className="lg:order-2 lg:col-span-7">
                <ImageCarousel
                  label="Gym at Vela by Svasti"
                  images={wellnessGymSlides}
                  sizes={sliderSizes}
                  className="aspect-[16/10]"
                />
              </Reveal>
              <div className="lg:order-1 lg:col-span-5">
                <p className="flex items-center gap-4 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-brass-deep">
                  <span className="font-display text-[0.95rem] tracking-[0.05em] opacity-70">02</span>
                  <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
                  Gym
                </p>
                <h2 className="display mt-5 text-[clamp(2rem,3.6vw,3rem)] leading-[1.03] text-ink">
                  Keep the routine
                </h2>
                <p className="mt-5 text-[1rem] leading-[1.85] text-stone">{gymBody}</p>
                <p className="mt-4 border-l-2 border-brass pl-4 text-[0.86rem] leading-relaxed text-fog">
                  Access details are confirmed with our team.
                </p>
                <Link href="/enquire" className="btn-outline mt-7">
                  Enquire about access
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-sand" aria-labelledby="wellness-notes">
        <div className="shell grid gap-8 py-14 lg:grid-cols-[1fr_1.4fr_auto] lg:items-center lg:gap-12 lg:py-16">
          <div>
            <p className="eyebrow">Before you book</p>
            <h2 id="wellness-notes" className="display mt-3 text-[1.8rem] leading-tight text-ink">
              Every treatment begins with a conversation.
            </h2>
          </div>
          <p className="max-w-2xl text-[0.95rem] leading-[1.8] text-stone">
            Spa services, fitness access and timings are confirmed personally so we can match them to
            your stay. Tell us what you need and our team will share what is available.
          </p>
          <Link href="/enquire" className="btn-primary shrink-0">
            Enquire now
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
