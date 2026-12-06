import type { Metadata } from "next";
import Link from "next/link";
import { ContactLinks } from "@/components/site/ContactLinks";
import { TextEffect } from "@/components/core/text-effect";
import { getContactDetails } from "@/lib/content";

export const metadata: Metadata = {
  title: "Enquiry Received",
  description: "Thank you for contacting Vela by Svasti — our team will contact you shortly.",
  robots: { index: false, follow: false },
};

interface PageProps {
  searchParams: Promise<{ enq?: string }>;
}

export default async function EnquirySuccessPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const enquiryId = params.enq?.trim();
  const contact = await getContactDetails();

  return (
    <section className="bg-cream" aria-labelledby="success-title">
      <div className="shell pb-20 pt-32 sm:pb-28 sm:pt-36">
        <div className="mx-auto max-w-2xl">
          <p className="flex items-center justify-center gap-4 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-brass-deep">
            <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
            Enquiry received
            <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
          </p>

          <div className="mt-8 border border-line bg-sand p-8 text-center sm:p-12">
            <span
              aria-hidden="true"
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-brass/40 text-2xl text-brass-deep"
            >
              ✓
            </span>
            <h1
              id="success-title"
              className="display mt-7 text-[clamp(2rem,4.6vw,3rem)] leading-[1.05] text-ink"
            >
              <TextEffect per="char" stagger={14}>
                Thank you for contacting Vela by Svasti.
              </TextEffect>
            </h1>

            {enquiryId ? (
              <div className="mt-7 border-y border-line py-5">
                <p className="font-sans text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-fog">
                  Your enquiry reference
                </p>
                <p className="display mt-2 text-3xl tracking-[0.08em] text-brass-deep">{enquiryId}</p>
              </div>
            ) : null}

            <p className="mt-7 text-[1.05rem] leading-relaxed text-ink">
              Our team will contact you shortly.
            </p>

            <p className="mx-auto mt-5 max-w-md border border-line bg-cream p-4 text-[0.85rem] leading-relaxed text-fog">
              Please note: this is an enquiry reference — not a booking confirmation. Availability,
              rates and room selection will be confirmed personally by our team.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/rooms" className="btn-primary">
                Explore rooms
              </Link>
              <Link href="/" className="btn-outline">
                Back to home
              </Link>
            </div>
          </div>

          <div className="mt-10 text-center">
            <p className="font-sans text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-fog">
              Need us sooner?
            </p>
            <ContactLinks
              contact={contact}
              layout="inline"
              showEmail={false}
              showDirections={false}
              className="mt-4 justify-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
