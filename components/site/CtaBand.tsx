import Link from "next/link";
import { getContactDetails, getContentValue } from "@/lib/content";
import { TextEffect } from "@/components/core/text-effect";
import { ContactLinks } from "@/components/site/ContactLinks";

export async function CtaBand() {
  const contact = await getContactDetails();
  const body = await getContentValue(
    "home.cta_body",
    "Tell us when you are coming and who is travelling — our team will call you back shortly.",
  );

  return (
    <section className="bg-ink text-cream" aria-labelledby="cta-heading">
      <div className="shell py-20 text-center sm:py-28">
        <p className="eyebrow mb-5 text-brass">Plan Your Stay</p>
        <h2
          id="cta-heading"
          className="display mx-auto max-w-3xl text-[clamp(2.2rem,5vw,3.6rem)] text-cream"
        >
          <TextEffect inView per="char">
            Ready for time well spent?
          </TextEffect>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-cream/75">
          <TextEffect inView per="word" stagger={26} delay={100}>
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
        {(contact.phone || contact.whatsapp) && (
          <div className="mt-8">
            <p className="text-[0.85rem] uppercase tracking-[0.2em] text-cream/60">
              Or reach us directly
            </p>
            <ContactLinks
              contact={contact}
              className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
              linkClassName="text-brass"
            />
          </div>
        )}
      </div>
    </section>
  );
}