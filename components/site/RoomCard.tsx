import Link from "next/link";
import { MediaImage } from "@/components/site/MediaImage";

export interface RoomCardData {
  slug: string;
  name: string;
  shortDescription: string;
  sizeSqft: number | null;
  bedType: string;
  maxOccupancy: number;
  image: string;
}

interface RoomCardProps {
  room: RoomCardData;
  index?: number;
  /** Use a taller editorial crop for featured placements. */
  tall?: boolean;
}

export function RoomCard({ room, index = 0, tall = false }: RoomCardProps) {
  return (
    <article className="group flex flex-col">
      <Link
        href={`/rooms/${room.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block overflow-hidden bg-espresso"
      >
        <div className={`relative overflow-hidden ${tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
          <MediaImage
            src={room.image}
            alt={`${room.name} at Vela by Svasti`}
            sizes="(min-width: 1400px) 460px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, 92vw"
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95"
          />
          <p className="absolute left-5 top-5 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-cream/80">
            {String(index + 1).padStart(2, "0")} — Room
          </p>
          <span className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-cream/45 text-cream transition-all duration-500 group-hover:border-champagne-gold group-hover:bg-champagne-gold group-hover:text-ink">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col border-b border-line pb-6 pt-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="display text-[1.7rem] text-ink">
            <Link href={`/rooms/${room.slug}`} className="transition-colors hover:text-brass-deep">
              {room.name}
            </Link>
          </h3>
          <p className="shrink-0 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-fog">
            {room.sizeSqft ? `${room.sizeSqft} sq ft` : ""}
          </p>
        </div>
        <p className="mt-3 flex-1 text-[0.92rem] leading-[1.75] text-stone">{room.shortDescription}</p>

        <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-4">
          <div>
            <dt className="sr-only">Bed configuration</dt>
            <dd className="font-sans text-[0.68rem] font-medium uppercase tracking-[0.12em] text-stone">
              {room.bedType}
            </dd>
          </div>
          <div>
            <dt className="sr-only">Occupancy</dt>
            <dd className="font-sans text-[0.68rem] font-medium uppercase tracking-[0.12em] text-stone">
              {room.maxOccupancy > 0 ? `Sleeps ${room.maxOccupancy}` : "—"}
            </dd>
          </div>
        </dl>

        <div className="mt-5 flex items-center justify-between gap-4">
          <Link href={`/rooms/${room.slug}`} className="arrow-link">
            View details
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link
            href={`/enquire?room=${room.slug}`}
            className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-brass-deep transition-colors hover:text-ink"
          >
            Enquire
          </Link>
        </div>
      </div>
    </article>
  );
}
