export const locales = ["fr", "en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export const localeNames: Record<Locale, string> = { fr: "Français", en: "English", ar: "العربية" };
/** BCP 47 tags used for <html lang>, dates and Open Graph. */
export const localeTags: Record<Locale, string> = { fr: "fr-CA", en: "en-CA", ar: "ar-MA" };

export const hasLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);
export const dirOf = (l: Locale) => (l === "ar" ? "rtl" : "ltr");

/** One string in every language. Kept side by side so translators see all three at once. */
export type L = { fr: string; en: string; ar: string };
/** French sets ? ! : ; and » after a space that must not break onto a new line. */
const frenchSpaces = (s: string) => s.replace(/ (?=[?!:;»])/g, "\u00a0").replace(/« /g, "«\u00a0");
export const l = (fr: string, en: string, ar: string): L => ({ fr: frenchSpaces(fr), en, ar });

export type Localized<T> = T extends L
  ? string
  : T extends readonly (infer U)[]
    ? Localized<U>[]
    : T extends object
      ? { [K in keyof T]: Localized<T[K]> }
      : T;

/** Resolves every `l(...)` node of a content object for one language. */
export function localize<T>(value: T, lang: Locale): Localized<T> {
  if (Array.isArray(value)) return value.map((v) => localize(v, lang)) as Localized<T>;
  if (value && typeof value === "object") {
    const o = value as Record<string, unknown>;
    if (typeof o.fr === "string" && typeof o.en === "string" && typeof o.ar === "string") return o[lang] as Localized<T>;
    return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, localize(v, lang)])) as Localized<T>;
  }
  return value as Localized<T>;
}
