import type { ContactDetails } from "@/lib/content";

interface ContactLinksProps {
  contact: ContactDetails;
  className?: string;
  linkClassName?: string;
  whatsappLabel?: string;
}

export function ContactLinks({
  contact,
  className,
  linkClassName = "text-ink",
  whatsappLabel = "WhatsApp",
}: ContactLinksProps) {
  return (
    <div className={className}>
      {contact.phone && contact.phoneHref && (
        <a
          href={contact.phoneHref}
          aria-label={`Call Vela by Svasti at ${contact.phone}`}
          className={`inline-flex items-center gap-2 ${linkClassName}`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 16.4v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.7 2 2 0 0 1 3.1 1.5h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7 9.5a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
          </svg>
          <span>{contact.phone}</span>
        </a>
      )}
      {contact.whatsapp && contact.whatsappHref && (
        <a
          href={contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Message Vela by Svasti on WhatsApp at ${contact.whatsapp}`}
          className={`inline-flex items-center gap-2 ${linkClassName}`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20.2 11.6a8.2 8.2 0 0 1-12.1 7.2L3 20l1.2-4.8a8.2 8.2 0 1 1 16-3.6Z" />
            <path d="M8.2 8.1c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .7.4.7 1.1 1.4 1.8 1.8.3.2.5.2.7 0l.6-.5c.2-.2.4-.2.6-.1l1.7.7c.3.1.4.3.4.5v.5c0 .3 0 .5-.5.7-.5.2-1.2.3-2.1 0-1-.3-2.1-.9-3.2-2-1.1-1.1-1.7-2.2-2-3.2-.3-.9-.2-1.6 0-2.1Z" />
          </svg>
          <span>{whatsappLabel}</span>
        </a>
      )}
    </div>
  );
}
