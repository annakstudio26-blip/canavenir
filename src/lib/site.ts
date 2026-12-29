/**
 * Business facts, in one place.
 * Sourced from the public Instagram profiles @canavenir and @mouhtadim (read December 2026).
 * Anything null is unknown: the interface says so instead of inventing a value.
 */
const digits = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

export const site = {
  name: "Canavenir",
  /** Falls back to the address Netlify provides during its builds. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "http://localhost:3000").replace(/\/$/, ""),
  email: "canavenir@gmail.com",
  /** International format, set through NEXT_PUBLIC_WHATSAPP_NUMBER, e.g. 15145550123 */
  whatsapp: digits || null,
  /** Optional Calendly / Cal.com link, set through NEXT_PUBLIC_BOOKING_URL */
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || null,
  instagram: { handle: "canavenir", url: "https://www.instagram.com/canavenir/", followers: 61000 },
  creator: { handle: "mouhtadim", url: "https://www.instagram.com/mouhtadim/" },
} as const;

export const whatsappLink = (text: string) =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : null;
