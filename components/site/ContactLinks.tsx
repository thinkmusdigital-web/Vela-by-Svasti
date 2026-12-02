import type { ContactDetails } from "@/lib/content";
import { HOTEL_CONTACT } from "@/lib/contact";
import { MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/site/icons";

type Tone = "light" | "dark";
type Layout = "stack" | "inline";

interface ContactLinksProps {
  contact: ContactDetails;
  /** Surface the links sit on — controls text and icon colours. */
  tone?: Tone;
  /** Stacked rows for panels, or a horizontal wrapping row. */
  layout?: Layout;
  showEmail?: boolean;
  showDirections?: boolean;
  directionsLabel?: string;
  className?: string;
}

export function ContactLinks({
  contact,
  tone = "light",
  layout = "stack",
  showEmail = true,
  showDirections = false,
  directionsLabel = "Get Directions",
  className = "",
}: ContactLinksProps) {
  const isDark = tone === "dark";

  const phoneClass = isDark
    ? "border-cream/35 bg-transparent text-cream hover:border-champagne-gold hover:text-champagne-gold"
    : "border-chocolate/25 bg-transparent text-chocolate hover:border-chocolate hover:bg-chocolate/[0.03]";

  const whatsappClass = isDark
    ? "border-champagne-gold bg-champagne-gold text-espresso-deep hover:bg-[#e8c992] hover:border-[#e8c992]"
    : "border-champagne-gold bg-champagne-gold text-espresso-deep hover:bg-[#e8c992] hover:border-[#e8c992]";

  const secondaryClass = isDark
    ? "text-cream/85 hover:text-champagne-gold"
    : "text-stone hover:text-chocolate";

  const secondaryIconClass = isDark ? "text-champagne-gold" : "text-copper";

  const pairItems = [
    {
      key: "phone",
      href: HOTEL_CONTACT.phone.href,
      label: HOTEL_CONTACT.phone.display,
      icon: <PhoneIcon className="h-[18px] w-[18px]" />,
      external: false,
      className: phoneClass,
      kind: "primary" as const,
    },
    {
      key: "whatsapp",
      href: HOTEL_CONTACT.whatsapp.href,
      label: HOTEL_CONTACT.whatsapp.display,
      icon: <WhatsAppIcon className="h-[18px] w-[18px]" />,
      external: true,
      className: whatsappClass,
      kind: "whatsapp" as const,
    },
  ];

  const secondaryItems = [
    ...(showEmail && contact.email
      ? [
          {
            key: "email",
            href: `mailto:${contact.email}`,
            label: contact.email,
            icon: <MailIcon className="h-[18px] w-[18px]" />,
            external: false,
          },
        ]
      : []),
    ...(showDirections
      ? [
          {
            key: "directions",
            href: contact.directionsUrl,
            label: directionsLabel,
            icon: <MapPinIcon className="h-[18px] w-[18px]" />,
            external: true,
          },
        ]
      : []),
  ];

  const pair = (
    <div
      className={
        layout === "inline"
          ? "flex flex-wrap items-center gap-3"
          : "flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center"
      }
    >
      {pairItems.map((item) => (
        <a
          key={item.key}
          href={item.href}
          aria-label={
            item.external
              ? `${item.label} on WhatsApp (opens in a new tab)`
              : `Call ${item.label}`
          }
          {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className={`inline-flex min-h-11 items-center gap-2.5 rounded-full border px-4 py-2.5 text-[0.92rem] font-medium tracking-[0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 ${item.className} ${
            isDark ? "focus-visible:ring-offset-espresso-deep" : "focus-visible:ring-offset-cream"
          }`}
        >
          <span aria-hidden="true" className="shrink-0">
            {item.icon}
          </span>
          <span className="whitespace-nowrap">{item.label}</span>
        </a>
      ))}
    </div>
  );

  if (secondaryItems.length === 0) {
    return <div className={className}>{pair}</div>;
  }

  return (
    <div className={`grid gap-3 ${className}`}>
      {pair}
      <div className={layout === "inline" ? "flex flex-wrap items-center gap-x-5 gap-y-2" : "grid gap-2"}>
        {secondaryItems.map((item) => (
          <a
            key={item.key}
            href={item.href}
            aria-label={item.external ? `${item.label} (opens in a new tab)` : undefined}
            {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`inline-flex min-h-11 items-center gap-2.5 text-[0.92rem] font-medium transition-colors ${secondaryClass}`}
          >
            <span aria-hidden="true" className={`shrink-0 ${secondaryIconClass}`}>
              {item.icon}
            </span>
            <span>{item.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
