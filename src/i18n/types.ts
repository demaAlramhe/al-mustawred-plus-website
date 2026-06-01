export type Locale = "ar" | "he" | "en";

export const LOCALES: Locale[] = ["ar", "he", "en"];

export const LOCALE_LABELS: Record<Locale, string> = {
  ar: "عربي",
  he: "עברית",
  en: "English",
};

export function isRtl(locale: Locale): boolean {
  return locale === "ar" || locale === "he";
}
