export const locales = {
  en: { lang: "en", label: "EN", name: "English" },
  "pt-br": { lang: "pt-BR", label: "PT-BR", name: "Português do Brasil" },
} as const;
export type Locale = keyof typeof locales;
export const supportedLocales = Object.keys(locales) as Locale[];
export const defaultLocale: Locale = "en";
export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && Object.hasOwn(locales, value);
}
export function localeFromPath(pathname: string): Locale {
  const segment = pathname.split(/[?#]/, 1)[0].split("/")[1];
  return isLocale(segment) ? segment : defaultLocale;
}
export function documentLanguage(locale: Locale) {
  return locales[locale].lang;
}
export function alternateLocales(locale: Locale) {
  return supportedLocales.filter((value) => value !== locale);
}
