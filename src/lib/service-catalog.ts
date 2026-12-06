import type { DictKey } from "./i18n";

// The services as the home page, header, footer and request builder list them.
// Long-form content for each service page lives in `services-data.ts`.
export type CatalogService = {
  slug: string;
  icon: string;
  image: string;
  /**
   * Where the people sit in the photo, as "x% y%". The photos are portraits
   * shown in a shorter frame, so this decides which part survives the crop.
   */
  focus: string;
  title: DictKey;
  desc: DictKey;
  /** Short label on the request builder's service buttons. */
  short: DictKey;
  /** Urgent services lead with a phone call instead of WhatsApp. */
  urgent?: boolean;
};

export const SERVICE_CATALOG: CatalogService[] = [
  { slug: "ambulance", icon: "Ambulance", image: "/service-ambulance.webp", focus: "50% 72%", title: "s1_t", desc: "s1_d", short: "sh1", urgent: true },
  { slug: "medecin-domicile", icon: "Stethoscope", image: "/service-medecin-domicile.webp", focus: "50% 42%", title: "s2_t", desc: "s2_d", short: "sh2", urgent: true },
  { slug: "infirmiere-domicile", icon: "Syringe", image: "/service-infirmiere-domicile.webp", focus: "55% 26%", title: "s3_t", desc: "s3_d", short: "sh3" },
  { slug: "kinesitherapie-domicile", icon: "Stretching", image: "/service-kinesitherapie-domicile.webp", focus: "50% 45%", title: "s10_t", desc: "s10_d", short: "sh10" },
  { slug: "garde-malade", icon: "HeartHandshake", image: "/service-garde-malade.webp", focus: "50% 62%", title: "s4_t", desc: "s4_d", short: "sh4" },
  { slug: "teleconsultation", icon: "Video", image: "/service-teleconsultation.webp", focus: "50% 60%", title: "s5_t", desc: "s5_d", short: "sh5" },
  { slug: "prelevement-analyses", icon: "TestTube", image: "/service-prelevement-analyses.webp", focus: "50% 44%", title: "s6_t", desc: "s6_d", short: "sh6" },
  { slug: "rapatriement", icon: "Plane", image: "/service-rapatriement.webp", focus: "50% 86%", title: "s7_t", desc: "s7_d", short: "sh7" },
  { slug: "equipe-evenementielle", icon: "CalendarHeart", image: "/service-equipe-evenementielle.webp", focus: "50% 72%", title: "s8_t", desc: "s8_d", short: "sh8" },
  { slug: "personne-agee", icon: "Accessibility", image: "/service-personne-agee.webp", focus: "50% 52%", title: "s9_t", desc: "s9_d", short: "sh9" },
  { slug: "orthophonie-domicile", icon: "UserSpeak", image: "/service-orthophonie-domicile.webp", focus: "50% 40%", title: "s11_t", desc: "s11_d", short: "sh11" },
];

/** The four needs shown first in the hero, in the order visitors ask for them. */
export const QUICK_NEEDS: { slug: string; icon: string; label: DictKey; urgent?: boolean }[] = [
  { slug: "ambulance", icon: "Ambulance", label: "q1", urgent: true },
  { slug: "medecin-domicile", icon: "Stethoscope", label: "q2" },
  { slug: "infirmiere-domicile", icon: "Syringe", label: "q3" },
  { slug: "garde-malade", icon: "HeartHandshake", label: "q4" },
];

/**
 * Services shown on the hero's "see all" button, to say what the four quick
 * needs leave out. Their short labels make the line under the button.
 */
export const MORE_SERVICES: { slug: string; icon: string; short: DictKey }[] = [
  { slug: "prelevement-analyses", icon: "TestTube", short: "sh6" },
  { slug: "kinesitherapie-domicile", icon: "Stretching", short: "sh10" },
  { slug: "teleconsultation", icon: "Video", short: "sh5" },
];
