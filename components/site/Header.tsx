"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { PRIMARY_NAV, EXPERIENCE_MENU, EXPERIENCE_PATHS } from "@/lib/constants";
import { HOTEL_CONTACT } from "@/lib/contact";
import { Logo } from "@/components/site/Logo";
import { PhoneIcon, WhatsAppIcon } from "@/components/site/icons";

const isPathActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

/** Pages that begin on a light surface (no dark hero behind the header). */
const LIGHT_START_PATHS = [
  "/enquire",
  "/enquire/success",
  "/privacy-policy",
  "/terms-conditions",
  "/cancellation-refund",
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [mobileExpand, setMobileExpand] = useState(false);
  const [experienceOpen, setExperienceOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const experienceActive = EXPERIENCE_PATHS.some((path) => isPathActive(pathname, path));
  const lightStart = LIGHT_START_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
  // Transparent over a dark hero, solid once the page scrolls (or on light pages).
  const solid = scrolled || lightStart || open;

  useEffect(() => {
    setOpen(false);
    setMobileExpand(false);
    setExperienceOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!experienceOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setExperienceOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target instanceof Node ? event.target : null;
      if (dropdownRef.current && target && !dropdownRef.current.contains(target)) {
        setExperienceOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [experienceOpen]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const navLinkClass = (active: boolean) =>
    `group relative flex items-center gap-2 py-2 font-sans text-[0.66rem] font-semibold uppercase tracking-[0.22em] transition-colors duration-300 ${
      solid
        ? active
          ? "text-brass-deep"
          : "text-ink/75 hover:text-ink"
        : active
          ? "text-champagne-gold"
          : "text-cream/85 hover:text-cream"
    }`;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ${
          solid
            ? "border-b border-line/80 bg-cream/95 text-ink shadow-[0_1px_0_rgba(43,18,9,0.02)] backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-ink/55 to-transparent text-cream"
        }`}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="Vela by Svasti — home"
            className="flex shrink-0 items-center transition-opacity duration-300 hover:opacity-85"
          >
            <Logo
              variant={solid ? "light-surface" : "dark-surface"}
              layout="wordmark"
              height={26}
              priority
              className="sm:hidden"
            />
            <Logo
              variant={solid ? "light-surface" : "dark-surface"}
              layout="full"
              height={46}
              priority
              className="hidden sm:block"
            />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {PRIMARY_NAV.map((item) => {
              if (item.href !== "/experience") {
                const active = isPathActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={navLinkClass(active)}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-0.5 left-0 h-px bg-current transition-all duration-300 ${
                        active ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                );
              }

              return (
                <div
                  key={item.href}
                  ref={dropdownRef}
                  onMouseEnter={() => setExperienceOpen(true)}
                  onMouseLeave={() => setExperienceOpen(false)}
                  onFocus={() => setExperienceOpen(true)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                      setExperienceOpen(false);
                    }
                  }}
                  className="relative"
                >
                  <button
                    ref={triggerRef}
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={experienceOpen}
                    aria-controls="experience-menu"
                    className={navLinkClass(experienceActive)}
                  >
                    {item.label}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 12 12"
                      className={`h-2 w-2 stroke-current transition-transform duration-300 ${
                        experienceOpen ? "rotate-180" : ""
                      }`}
                    >
                      <path d="M2 4l4 4 4-4" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-0.5 left-0 h-px bg-current transition-all duration-300 ${
                        experienceActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </button>

                  <div
                    id="experience-menu"
                    role="menu"
                    aria-label="Experience"
                    className={`absolute left-1/2 top-full z-50 w-[min(44rem,calc(100vw-3rem))] -translate-x-1/2 pt-5 transition-all duration-300 ease-out ${
                      experienceOpen
                        ? "visible translate-y-0 opacity-100"
                        : "invisible -translate-y-1 opacity-0"
                    }`}
                  >
                    <div className="grid gap-8 border border-line bg-cream p-8 shadow-[0_30px_80px_rgba(43,18,9,0.18)] sm:grid-cols-2">
                      {EXPERIENCE_MENU.map((group) => (
                        <div key={group.id}>
                          <p className="eyebrow mb-3">
                            <Link
                              href={group.href}
                              aria-current={isPathActive(pathname, group.href) ? "page" : undefined}
                              onClick={() => setExperienceOpen(false)}
                              className="transition-colors hover:text-brass-deep"
                            >
                              {group.label}
                            </Link>
                          </p>
                          <ul className="space-y-2 border-l border-line pl-4">
                            {group.items.map((sub) => (
                              <li key={sub.label}>
                                <Link
                                  href={sub.href}
                                  role="menuitem"
                                  onClick={() => setExperienceOpen(false)}
                                  className="text-[0.9rem] text-stone transition-colors hover:text-brass-deep"
                                >
                                  {sub.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <Link
                        href="/experience"
                        role="menuitem"
                        onClick={() => setExperienceOpen(false)}
                        className="arrow-link sm:col-span-2"
                      >
                        Explore all experiences
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                          <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 lg:gap-5">
            <a
              href={HOTEL_CONTACT.phone.href}
              aria-label={`Call ${HOTEL_CONTACT.phone.display}`}
              className={`hidden items-center gap-2 font-sans text-[0.68rem] font-medium tracking-[0.06em] transition-colors xl:flex ${
                solid ? "text-stone hover:text-brass-deep" : "text-cream/80 hover:text-champagne-gold"
              }`}
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              {HOTEL_CONTACT.phone.display}
            </a>

            <Link
              href="/enquire"
              className={`hidden items-center justify-center px-6 py-3 font-sans text-[0.64rem] font-semibold uppercase tracking-[0.22em] transition-all duration-300 sm:inline-flex ${
                solid
                  ? "border border-ink bg-ink text-cream hover:border-brass hover:bg-brass hover:text-ink"
                  : "border border-champagne-gold bg-champagne-gold text-espresso-deep hover:bg-cream"
              }`}
            >
              Enquire Now
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              className={`inline-flex h-11 w-11 flex-col items-center justify-center gap-[5px] border transition-colors duration-300 lg:hidden ${
                solid ? "border-line text-ink hover:border-brass" : "border-cream/30 text-cream hover:border-champagne-gold"
              }`}
            >
              <span className={`h-px w-5 transition-colors ${solid ? "bg-ink" : "bg-cream"}`} />
              <span className={`h-px w-5 transition-colors ${solid ? "bg-ink" : "bg-cream"}`} />
              <span className={`h-px w-3 self-start transition-colors ${solid ? "bg-ink" : "bg-cream"}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Premium full-screen mobile navigation */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
        className={`fixed inset-0 z-[90] flex flex-col bg-espresso text-cream transition-opacity duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
        }`}
      >
        <div className="shell flex h-[4.5rem] shrink-0 items-center justify-between border-b border-cream/12">
          <Link href="/" onClick={() => setOpen(false)} aria-label="Vela by Svasti — home">
            <Logo variant="dark-surface" layout="wordmark" height={26} />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream transition-colors hover:border-champagne-gold hover:text-champagne-gold"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <nav className="shell no-scrollbar flex flex-1 flex-col overflow-y-auto py-10" aria-label="Mobile">
          <p className="eyebrow-light mb-6">Menu</p>
          <ul className="space-y-1">
            {PRIMARY_NAV.map((item, index) => {
              if (item.href === "/experience") {
                return (
                  <li key={item.href} className="border-b border-cream/10">
                    <button
                      type="button"
                      onClick={() => setMobileExpand((value) => !value)}
                      aria-expanded={mobileExpand}
                      aria-controls="mobile-experience"
                      className={`display flex w-full items-center justify-between py-4 text-left text-[2rem] transition-colors ${
                        experienceActive ? "text-champagne-gold" : "text-cream/92 hover:text-champagne-gold"
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`text-lg text-brass transition-transform duration-300 ${
                          mobileExpand ? "rotate-45" : ""
                        }`}
                      >
                        +
                      </span>
                    </button>
                    <div
                      id="mobile-experience"
                      className={`grid overflow-hidden transition-all duration-500 ${
                        mobileExpand ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="min-h-0">
                        {EXPERIENCE_MENU.map((group) => (
                          <div key={group.id} className="mb-4 last:mb-0">
                            <Link
                              href={group.href}
                              onClick={() => setOpen(false)}
                              className="font-sans text-[0.64rem] font-semibold uppercase tracking-[0.24em] text-brass"
                            >
                              {group.label}
                            </Link>
                            <ul className="mt-2 space-y-1.5 border-l border-cream/15 pl-4">
                              {group.items.map((sub) => (
                                <li key={sub.label}>
                                  <Link
                                    href={sub.href}
                                    onClick={() => setOpen(false)}
                                    className="text-[0.95rem] text-cream/70 transition-colors hover:text-cream"
                                  >
                                    {sub.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </li>
                );
              }

              const active = isPathActive(pathname, item.href);
              return (
                <li key={item.href} className="border-b border-cream/10">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`display flex items-center justify-between py-4 text-[2rem] transition-colors ${
                      active ? "text-champagne-gold" : "text-cream/92 hover:text-champagne-gold"
                    }`}
                  >
                    {item.label}
                    <span aria-hidden="true" className="font-sans text-[0.6rem] font-semibold tracking-[0.2em] text-cream/30">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 grid gap-3">
            <Link href="/enquire" onClick={() => setOpen(false)} className="btn-brass w-full">
              Enquire Now
            </Link>
            <div className="mt-4 grid gap-3 border-t border-cream/12 pt-6">
              <a
                href={HOTEL_CONTACT.phone.href}
                className="flex items-center justify-between gap-3 text-cream/80 transition-colors hover:text-champagne-gold"
              >
                <span className="flex items-center gap-3">
                  <PhoneIcon className="h-4 w-4 text-brass" />
                  <span className="text-[0.92rem]">{HOTEL_CONTACT.phone.display}</span>
                </span>
                <span className="font-sans text-[0.58rem] uppercase tracking-[0.22em] text-cream/40">Call</span>
              </a>
              <a
                href={HOTEL_CONTACT.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 text-cream/80 transition-colors hover:text-champagne-gold"
              >
                <span className="flex items-center gap-3">
                  <WhatsAppIcon className="h-4 w-4 text-champagne-gold" />
                  <span className="text-[0.92rem]">{HOTEL_CONTACT.whatsapp.display}</span>
                </span>
                <span className="font-sans text-[0.58rem] uppercase tracking-[0.22em] text-cream/40">WhatsApp</span>
              </a>
            </div>
          </div>

          <p className="mt-auto pt-8 font-sans text-[0.6rem] uppercase tracking-[0.28em] text-cream/40">
            vip square · Raipur · Chhattisgarh
          </p>
        </nav>
      </div>
    </>
  );
}
