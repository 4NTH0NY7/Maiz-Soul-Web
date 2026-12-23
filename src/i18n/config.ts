export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];

/** Idioma por defecto cuando el navegador no prefiere español (Smyrna, TN). */
export const defaultLocale: Locale = "en";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** Texto en los dos idiomas. */
export type L = Record<Locale, string>;

export const tr = (text: L, lang: Locale) => text[lang];

export const otherLocale = (lang: Locale): Locale => (lang === "es" ? "en" : "es");

export const htmlLang: Record<Locale, string> = { es: "es-US", en: "en-US" };
