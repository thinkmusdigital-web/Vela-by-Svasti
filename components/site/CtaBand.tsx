import Link from "next/link";
import { getContactDetails, getContentValue } from "@/lib/content";
import { ContactLinks } from "@/components/site/ContactLinks";
import { MediaImage } from "@/components/site/MediaImage";
import { TextEffect } from "@/components/core/text-effect";

export async function CtaBand() {
  const contact = await getContactDetails();
  const body = await getContentValue(
    "home.cta_body",
    "Tell us when you are coming and who is travelling — our team will call you back shortly.",
  );

  return (
    <section className="relative overflow-hidden bg-espresso text-cream" aria-labelledby="cta-heading">
      <div className="absolute inset-0">
        <MediaImage
          src="/images/hotel-lobby-wide.jpg"
          alt=""
          sizes="100vw"
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/80 via-espresso/70 to-espresso" />
      </div>

      <div className="shell relative z-10 py-24 text-center sm:py-32">
        <p className="eyebrow-light mb-6">Plan your stay</p>
        <h2
          id="cta-heading"
          className="display mx-auto max-w-4xl text-[clamp(2.4rem,6vw,4.8rem)] text-cream"
        >
          <TextEffect inView per="char" stagger={14}>
            Ready for time well spent?
          </TextEffect>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-[1.02rem] leading-[1.8] text-cream/72">
          <TextEffect inView per="word" stagger={18} delay={100}>
            {body}
          </TextEffect>
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/enquire" className="btn-brass w-full sm:w-auto">
            Enquire Now
          </Link>
          <Link href="/rooms" className="btn-light-outline w-full sm:w-auto">
            Explore Rooms
          </Link>
        </div>
        <div className="mt-10">
          <p className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-cream/45">
            Or reach us directly
          </p>
          <ContactLinks
            contact={contact}
            tone="dark"
            layout="inline"
            showEmail={false}
            showDirections={false}
            className="mt-4 justify-center"
          />
        </div>
      </div>
    </section>
  );
}
