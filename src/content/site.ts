/**
 * Global clinic details. Values in [BRACKETS] are placeholders and stay hidden on the site.
 */
export const site = {
  name: "Albania Dental Clinic",
  leadDoctor: "Dr. Donela Dede",
  domain: "https://www.albaniadentalvlore.al", // e.g. "https://www.example.com" — used for sitemap, canonical & hreflang
  phone: "+355 69 729 8567",
  whatsapp: "355697298567", // international format without "+" or spaces, for wa.me links
  email: "doneladede123@gmail.com",
  address: {
    street: "Rruga Mis Durhan Nr. 503",
    city: "Vlorë",
    postalCode: "9400",
    country: "AL",
  },
  geo: { lat: "40.464191", lng: "19.4770503" },
  mapUrl: "https://maps.app.goo.gl/ktbgapqXhrCV661P7",
  hours: [
    { days: "monSat", open: "08:30", close: "19:30" }, // days = translation key in ui.days
  ],
  social: {
    instagram: "https://www.instagram.com/albaniadental_clinic/",
    facebook: "[FACEBOOK_URL]",
  },
} as const;

/** Absolute base URL. Falls back to localhost while the domain is a placeholder. */
export function siteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  if (site.domain.startsWith("http")) return site.domain.replace(/\/$/, "");
  return "http://localhost:3000";
}

/** True for values still waiting for the clinic, e.g. "[PHONE]". */
export function isPlaceholder(value?: string | null): boolean {
  return !value || /^\[.*\]$/.test(value.trim());
}

export function whatsappHref(): string | null {
  return /^\d+$/.test(site.whatsapp) ? `https://wa.me/${site.whatsapp}` : null;
}
