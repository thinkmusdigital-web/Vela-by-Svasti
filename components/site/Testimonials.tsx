import Link from "next/link";
import { TextEffect } from "@/components/core/text-effect";
import { Reveal } from "@/components/site/Reveal";

/**
 * Guest Experiences.
 *
 * No verified guest reviews are available yet, so this section deliberately
 * avoids fabricated testimonials or ratings. It presents the brand promise and
 * an honest note that verified reviews will be published once collected.
 */
export function Testimonials() {
  return (
    <section className="border-t border-line bg-cream" aria-labelledby="guest-experiences-heading">
      <div className="shell grid gap-12 py-20 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-32">
        <div>
          <p className="flex items-center gap-4 font-sans text-[0.66rem] font-semibold uppercase tracking-[0.3em] text-brass-deep">
            <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
            Guest experiences
          </p>
          <h2
            id="guest-experiences-heading"
            className="h-section mt-5 text-ink"
          >
            <TextEffect inView per="char" stagger={14}>
              The measure of a stay
            </TextEffect>
          </h2>
          <p className="mt-6 max-w-md text-[1rem] leading-[1.8] text-stone">
            Comfort, care and unhurried time — the things guests remember are rarely the loudest
            ones. We would rather earn that memory in person than write it for you.
          </p>

          <ul className="mt-9 grid gap-4 border-t border-line pt-7 sm:grid-cols-3">
            {[
              ["Personal", "A team that answers, personally."],
              ["Considered", "Spaces made for rest and ease."],
              ["Unhurried", "Time that feels like your own."],
            ].map(([title, body]) => (
              <li key={title}>
                <p className="display text-xl text-ink">{title}</p>
                <p className="mt-1.5 text-[0.82rem] leading-relaxed text-fog">{body}</p>
              </li>
            ))}
          </ul>
        </div>

        <Reveal variant="clip" className="self-center">
          <figure className="relative overflow-hidden border border-line bg-sand p-8 sm:p-12">
            <span
              aria-hidden="true"
              className="display absolute right-8 top-4 text-[7rem] leading-none text-brass/20"
            >
              &rdquo;
            </span>
            <blockquote className="relative">
              <p className="display text-[clamp(1.5rem,2.6vw,2.15rem)] italic leading-[1.35] text-ink">
                &ldquo;Stay in the Moment.&rdquo;
              </p>
            </blockquote>
            <figcaption className="mt-6 border-t border-line pt-5">
              <p className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-brass-deep">
                The Vela by Svasti promise
              </p>
            </figcaption>

            <p className="mt-8 border-t border-line pt-6 text-[0.9rem] leading-[1.8] text-stone">
              Verified guest reviews and ratings will be published here as they are collected and
              approved. In the meantime, tell us what would make your stay feel complete — our team
              will help you shape it.
            </p>
            <Link href="/enquire" className="btn-outline mt-7">
              Share your plans
            </Link>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
