import { en, type Dictionary } from "./en.ts";
import { ptBR } from "./pt-br.ts";
import { documentLanguage, isLocale, type Locale } from "./config.ts";
const dictionaries = { en, "pt-br": ptBR } satisfies Record<Locale, Dictionary>;

// Astro runs this during dev and prerender, including for copy used only in future sections.
for (const [locale, dictionary] of Object.entries(dictionaries)) {
  for (const namespace of Object.keys(en) as (keyof Dictionary)[]) {
    const entries: Record<string, string> = dictionary[namespace];
    for (const key of Object.keys(en[namespace])) {
      if (!entries[key]?.trim())
        throw new Error(`Missing translation: ${locale}.${namespace}.${key}`);
    }
  }
}
export function t<N extends keyof Dictionary, K extends keyof Dictionary[N]>(
  locale: Locale,
  namespace: N,
  key: K,
): string {
  const dictionary: Dictionary = isLocale(locale) ? dictionaries[locale] : en;
  const value = dictionary[namespace]?.[key] || en[namespace]?.[key];
  if (typeof value !== "string" || !value.trim())
    throw new Error(`Unknown translation: ${namespace}.${String(key)}`);
  return value;
}
export function formatDate(
  locale: Locale,
  value: Date | number,
  options: Intl.DateTimeFormatOptions = {},
) {
  return new Intl.DateTimeFormat(documentLanguage(locale), {
    timeZone: "UTC",
    ...options,
  }).format(value);
}
export function formatNumber(
  locale: Locale,
  value: number,
  options?: Intl.NumberFormatOptions,
) {
  return new Intl.NumberFormat(documentLanguage(locale), options).format(value);
}
