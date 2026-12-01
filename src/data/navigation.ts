import {
  publishedPath,
  type PageRef,
  type StaticRoute,
} from "../i18n/routes.ts";
import type { Locale } from "../i18n/config.ts";
import { t } from "../i18n/utils.ts";
import { siteIdentity } from "./site.ts";

export const primaryNavigation = [
  "home",
  "features",
  "roadmap",
  "devlogs",
  "changelog",
  "about",
] as const satisfies readonly StaticRoute[];
export const footerNavigation = {
  product: ["features", "roadmap", "changelog", "waitlist"],
  company: ["about", "devlogs", "webnest", "instagram"],
  legal: ["privacy", "terms"],
} as const;
export type Destination =
  StaticRoute | "film" | "waitlist" | "webnest" | "instagram";
export const waitlist = { sectionId: "waitlist", available: false };
export const brandFilm = { sectionId: "brand-film", available: false };
export function activeState(
  route: StaticRoute,
  page: PageRef,
): "page" | "location" | undefined {
  if (route === page.route) return "page";
  if (page.route === "article" && route === "devlogs") return "location";
}
export function navigationItem(id: Destination, locale: Locale, page: PageRef) {
  if (id === "webnest")
    return { id, label: "WebNest", href: siteIdentity.webnest };
  if (id === "instagram")
    return { id, label: "Instagram", href: siteIdentity.instagram.devsee.href };
  if (id === "waitlist" || id === "film") {
    const section = id === "waitlist" ? waitlist : brandFilm;
    const home = publishedPath(locale, { route: "home" });
    return {
      id,
      label: t(locale, "actions", id),
      href:
        section.available && home ? home + "#" + section.sectionId : undefined,
    };
  }
  return {
    id,
    label: t(locale, "navigation", id),
    href: publishedPath(locale, { route: id }),
    current: activeState(id, page),
  };
}
