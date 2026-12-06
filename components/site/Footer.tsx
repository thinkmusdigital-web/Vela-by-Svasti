import Link from "next/link";
import { getContactDetails, getContentValue } from "@/lib/content";
import { EXPERIENCE_MENU, PRIMARY_NAV } from "@/lib/constants";
import { Logo } from "@/components/site/Logo";
import { ContactLinks } from "@/components/site/ContactLinks";
import { MapPinIcon } from "@/components/site/icons";

export async function Footer() {
  const contact = await getContactDetails();
  const tagline = await getContentValue("brand.tagline", "Stay in the Moment.");
  const footerNote = await getContentValue("footer.note", "Vela by Svasti — Stay in the Moment.");

  return (
    <footer className="relative overflow-hidden bg-espresso text-cream">
      <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-transparent via-brass/70 to-transparent" />

      <div className="shell grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.35fr] lg:gap-10 lg:py-24">
        <div className="sm:col-span-2 lg:col-span-1 lg:pr-8">
          <Logo variant="dark-surface" layout="full" height={112} />
          <p className="display mt-7 text-[1.9rem] leading-tight text-cream">{tagline}</p>
          <p className="mt-4 max-w-sm text-[0.9rem] leading-[1.8] text-cream/60">
            Contemporary lifestyle hospitality at vip square, Raipur — stays, dining, wellness and
            celebrations, brought together under one roof.
          </p>
          {contact.socials.length > 0 ? (
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
              {contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-brass transition-colors hover:text-champagne-gold"
                >
                  {social.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>

        <nav aria-label="Explore">
          <p className="eyebrow-light mb-6">Explore</p>
          <ul className="grid gap-3">
            {PRIMARY_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-2 text-[0.92rem] text-cream/70 transition-colors hover:text-champagne-gold"
                >
                  {item.label === "Stay" ? "Rooms & Suites" : item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/gallery" className="text-[0.92rem] text-cream/70 transition-colors hover:text-champagne-gold">
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/offers" className="text-[0.92rem] text-cream/70 transition-colors hover:text-champagne-gold">
                Offers
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Experience">
          <p className="eyebrow-light mb-6">Experience</p>
          <ul className="grid gap-3">
            {EXPERIENCE_MENU.map((group) => (
              <li key={group.id}>
                <Link
                  href={group.href}
                  className="text-[0.92rem] text-cream/70 transition-colors hover:text-champagne-gold"
                >
                  {group.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/experience" className="text-[0.92rem] text-cream/70 transition-colors hover:text-champagne-gold">
                All Experiences
              </Link>
            </li>
            <li>
              <Link href="/location" className="text-[0.92rem] text-cream/70 transition-colors hover:text-champagne-gold">
                Contact & Location
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="eyebrow-light mb-6">Or reach us directly</p>
          <ContactLinks contact={contact} tone="dark" showDirections={false} showEmail={false} />
          <address className="mt-6 not-italic text-[0.9rem] leading-[1.8] text-cream/60">
            {contact.address}
          </address>
          <div className="mt-5 grid gap-3">
            <a
              href={contact.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[0.88rem] text-cream/70 transition-colors hover:text-champagne-gold"
            >
              <MapPinIcon className="h-4 w-4 text-brass" />
              Get directions
            </a>
            <Link
              href="/enquire"
              className="mt-1 inline-flex w-fit items-center gap-2 border-b border-brass/50 pb-1 font-sans text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-cream transition-colors hover:border-champagne-gold hover:text-champagne-gold"
            >
              Enquire now
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-cream/12">
        <div className="shell flex flex-col gap-4 py-6 text-[0.78rem] text-cream/45 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {footerNote}
          </p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy-policy" className="transition-colors hover:text-champagne-gold">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="transition-colors hover:text-champagne-gold">
              Terms &amp; Conditions
            </Link>
            <Link href="/cancellation-refund" className="transition-colors hover:text-champagne-gold">
              Cancellation / Refund
            </Link>
          </nav>
        </div>
      </div>

      <div className="relative border-t border-cream/10">
        <div className="shell py-6 text-center">
          <p className="font-sans text-[0.6rem] uppercase tracking-[0.26em] text-cream/35">
            Website enquiries are handled personally — rooms and rates are confirmed on call.
          </p>
        </div>
        <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden pb-2">
          <p className="display whitespace-nowrap text-center text-[clamp(3.4rem,15vw,12rem)] leading-none tracking-[0.08em] text-cream/[0.045]">
            VELA&nbsp;BY&nbsp;SVASTI
          </p>
        </div>
      </div>
    </footer>
  );
}
