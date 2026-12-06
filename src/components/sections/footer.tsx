"use client";

import Image from "next/image";
import Link from "next/link";
import { useI18n } from "@/lib/i18n-context";
import { EMAIL, MAILTO_HREF, PHONE_DISPLAY, TEL_HREF, whatsappHref } from "@/lib/contact";
import { SERVICE_CATALOG } from "@/lib/service-catalog";
import { AppIcon } from "@/components/ui/app-icon";
import { WhatsAppIcon } from "@/components/ui/social-icons";

// Footer: the contact details and the service pages, nothing else.
// The bottom padding keeps the last line clear of the fixed call bar on phones.
export function Footer() {
  const { t } = useI18n();

  const contactRow =
    "flex min-h-11 items-center gap-3 text-white/75 transition-colors duration-150 hover:text-white";

  return (
    <footer className="pb-call-bar relative isolate overflow-hidden bg-brand-deep text-white">
      {/* Background: a soft glow of the logo blue and, at the far edge, the
          logo's house with a heartbeat line, drawn as a faint outline. It says
          "care at home" without competing with the links. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 start-1/4 size-[36rem] rounded-full bg-brand/25 blur-3xl" />
        <div className="absolute -bottom-48 -end-24 size-[30rem] rounded-full bg-brand-light/10 blur-3xl" />
        <svg
          viewBox="0 0 200 180"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="absolute -bottom-10 -end-10 w-[22rem] text-white/[0.06] lg:-bottom-16 lg:end-6 lg:w-[30rem]"
        >
          <path d="M20 85 100 18l80 67" />
          <path d="M38 72v90h124V72" />
          <path d="M52 118h26l10-22 14 42 12-30 8 10h26" />
        </svg>
      </div>
      <div className="shell grid gap-10 py-12 lg:grid-cols-[1.1fr_1.4fr_1fr] lg:gap-16 lg:py-16">
        <div>
          <Image src="/medcare-logo.png" alt="MedCare" width={485} height={122} className="h-8 w-auto brightness-0 invert" />
          <p className="mt-4 max-w-xs text-[0.9375rem] leading-relaxed text-white/75">{t("ft_about")}</p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold text-white ring-1 ring-white/15">
            <span className="size-2 rounded-full bg-brand-light" aria-hidden="true" />
                        {t("open_247")}
          </p>
        </div>

        <nav aria-label={t("ft_services")}>
          <h2 className="font-sans text-base font-semibold tracking-normal text-white">{t("ft_services")}</h2>
          <ul className="mt-2 grid sm:grid-cols-2 sm:gap-x-6">
            {SERVICE_CATALOG.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="flex min-h-11 items-center text-[0.9375rem] text-white/75 transition-colors duration-150 hover:text-white"
                >
                  {t(service.title)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-base font-semibold tracking-normal text-white">{t("ft_contact")}</h2>
          <ul className="mt-2 text-[0.9375rem]">
            <li>
              <a href={TEL_HREF} className={contactRow}>
                <AppIcon name="Phone" className="size-5 shrink-0 text-brand-light" />
                <span className="num font-semibold text-white">{PHONE_DISPLAY}</span>
              </a>
            </li>
            <li>
              <a href={whatsappHref(t("wa_generic"))} target="_blank" rel="noopener noreferrer" className={contactRow}>
                <WhatsAppIcon className="size-5 shrink-0 text-[#1FA855]" />
                <span>{t("whatsapp")}</span>
              </a>
            </li>
            <li>
              <a href={MAILTO_HREF} className={contactRow}>
                <AppIcon name="Mail" className="size-5 shrink-0 text-brand-light" />
                <span className="break-all">{EMAIL}</span>
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-3 text-white/75">
              <AppIcon name="MapPin" className="size-5 shrink-0 text-brand-light" />
              <span>{t("ft_city")}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="shell py-5 text-sm text-white/55">{t("ft_rights")}</p>
      </div>
    </footer>
  );
}
