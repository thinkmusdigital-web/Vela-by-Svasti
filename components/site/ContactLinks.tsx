import type { ContactDetails } from "@/lib/content";
import { telHref, whatsappHref } from "@/lib/contact";
import { MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/site/icons";

type Tone = "light" | "dark";
type Layout = "stack" | "inline";

interface ContactLinksProps {
  contact: ContactDetails;
  /** Surface the links sit on — controls text and icon colours. */
  tone?: Tone;
  /** Stacked icon rows for contact panels, or a single wrapping line. */
  layout?: Layout;
  showEmail?: boolean;
  showDirections?: boolean;
  directionsLabel?: string;
  className?: string;
  phoneWhatsappPair?: boolean;
}

const TONES = {
  light: {
    link: "text-ink",
    chip: "border-line bg-sand text-brass-deep",
    icon: "text-brass-deep",
    hover: "hover:text-brass-deep",
  },
  dark: {
    link: "text-cream",
    chip: "border-cream/20 bg-cream/5 text-brass",
    icon: "text-brass",
    hover: "hover:text-brass",
  },
} as const;

export function ContactLinks({
  contact,
  tone = "light",
  layout = "stack",
  showEmail = true,
  showDirections = false,
  directionsLabel = "Get Directions",
  className = "",
  phoneWhatsappPair = false,
}: ContactLinksProps) {
  const colors = TONES[tone];
  const phones = contact.phones.length > 0 ? contact.phones : contact.phone ? [contact.phone] : [];
  const displayedPhones = phoneWhatsappPair ? phones.slice(0, 1) : phones;

  const phoneLinks = displayedPhones.map((phone) => ({
    key: `phone-${phone}`,
    href: telHref(phone),
    label: phone,
    icon: <PhoneIcon className="h-4 w-4" />,
    external: false,
  }));

  const items = [
    ...phoneLinks,
    ...(contact.whatsapp
      ? [
          {
            key: "whatsapp",
            href: whatsappHref(contact.whatsapp),
            label: phoneWhatsappPair ? contact.whatsapp : "Chat on WhatsApp",
            icon: <WhatsAppIcon className="h-4 w-4" />,
            external: true,
          },
        ]
      : []),
    ...(showEmail && contact.email
      ? [
          {
            key: "email",
            href: `mailto:${contact.email}`,
            label: contact.email,
            icon: <MailIcon className="h-4 w-4" />,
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
            icon: <MapPinIcon className="h-4 w-4" />,
            external: true,
          },
        ]
      : []),
  ];

  if (phoneWhatsappPair && layout === "stack") {
    const pairLength = phoneLinks.length + (contact.whatsapp ? 1 : 0);
    const pair = items.slice(0, pairLength);
    const remainingItems = items.slice(pairLength);

    return (
      <div className={`grid gap-3 ${className}`}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {pair.map((item) => (
            <a
              key={item.key}
              href={item.href}
              aria-label={item.external ? `${item.label} (opens in a new tab)` : undefined}
              {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`inline-flex items-center gap-2 text-[0.92rem] font-medium transition-colors ${colors.link} ${colors.hover}`}
            >
              <span className={colors.icon}>{item.icon}</span>
              {item.label}
            </a>
          ))}
        </div>
        {remainingItems.map((item) => (
          <a
            key={item.key}
            href={item.href}
            aria-label={item.external ? `${item.label} (opens in a new tab)` : undefined}
            {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group flex items-center gap-3"
          >
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${colors.chip}`}
            >
              {item.icon}
            </span>
            <span
              className={`text-[0.95rem] font-medium transition-colors ${colors.link} ${colors.hover}`}
            >
              {item.label}
            </span>
          </a>
        ))}
      </div>
    );
  }

  if (layout === "inline") {
    return (
      <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${className}`}>
        {items.map((item) => (
          <a
            key={item.key}
            href={item.href}
            aria-label={item.external ? `${item.label} (opens in a new tab)` : undefined}
            {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`inline-flex items-center gap-2 text-[0.92rem] font-medium transition-colors ${colors.link} ${colors.hover}`}
          >
            <span className={colors.icon}>{item.icon}</span>
            {item.label}
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className={`grid gap-3 ${className}`}>
      {items.map((item) => (
        <a
          key={item.key}
          href={item.href}
          aria-label={item.external ? `${item.label} (opens in a new tab)` : undefined}
          {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="group flex items-center gap-3"
        >
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${colors.chip}`}
          >
            {item.icon}
          </span>
          <span
            className={`text-[0.95rem] font-medium transition-colors ${colors.link} ${colors.hover}`}
          >
            {item.label}
          </span>
        </a>
      ))}
    </div>
  );
}
