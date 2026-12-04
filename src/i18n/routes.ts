import {
  defaultLocale,
  documentLanguage,
  supportedLocales,
  type Locale,
} from "./config.ts";

const paths = {
  home: "",
  features: "features",
  roadmap: "roadmap",
  devlogs: "devlogs",
  changelog: "changelog",
  about: "about",
  privacy: "privacy",
  terms: "terms",
} as const;
export type StaticRoute = keyof typeof paths;
export type PageRef =
  | { route: StaticRoute }
  | {
      route: "article";
      translationKey: string;
      publishedSlugs: Partial<Record<Locale, string>>;
    }
  | { route: "notFound" };

const published: Partial<Record<StaticRoute, readonly Locale[]>> = {
  home: supportedLocales,
  features: supportedLocales,
  roadmap: supportedLocales,
  devlogs: supportedLocales,
  changelog: supportedLocales,
  about: supportedLocales,
  privacy: supportedLocales,
  terms: supportedLocales,
};
export function localizedPath(locale: Locale, route: StaticRoute): string {
  return (locale === defaultLocale ? "/" : `/${locale}/`) + paths[route];
}
export function publishedPath(
  locale: Locale,
  page: PageRef,
): string | undefined {
  if (page.route === "notFound") return;
  if (page.route === "article") {
    const slug = page.publishedSlugs[locale];
    if (
      page.translationKey.trim() &&
      slug &&
      slug.trim() === slug &&
      !/[\\/?#]/.test(slug) &&
      slug !== "." &&
      slug !== ".."
    ) {
      return localizedPath(locale, "devlogs") + "/" + encodeURIComponent(slug);
    }
    return;
  }
  return published[page.route]?.includes(locale)
    ? localizedPath(locale, page.route)
    : undefined;
}
export function errorPath(locale: Locale) {
  return localizedPath(locale, "home") + "404";
}
export function switchDestination(locale: Locale, page: PageRef) {
  if (page.route === "notFound")
    return { href: errorPath(locale), equivalent: true };
  const path = publishedPath(locale, page);
  return {
    href: path ?? localizedPath(locale, "home"),
    equivalent: path !== undefined,
  };
}
export function localizedSeo(
  site: URL | undefined,
  locale: Locale,
  page: PageRef,
) {
  const path = publishedPath(locale, page);
  if (
    !site ||
    site.protocol !== "https:" ||
    /^(localhost\.?|127\..*|\[::1\]|0\.0\.0\.0)$/.test(site.hostname) ||
    site.hostname.endsWith(".localhost") ||
    !path
  )
    return;
  const alternates: { lang: string; href: string }[] = supportedLocales.flatMap(
    (other) => {
      const target = publishedPath(other, page);
      return target
        ? [{ lang: documentLanguage(other), href: new URL(target, site).href }]
        : [];
    },
  );
  const home = publishedPath(defaultLocale, page);
  if (home)
    alternates.push({ lang: "x-default", href: new URL(home, site).href });
  return { canonical: new URL(path, site).href, alternates };
}
