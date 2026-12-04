import { getCollection } from "astro:content";
import { journalPreview, readingTime } from "./editorial-previews";
import type { Locale } from "../i18n/config";
export async function journal(locale: Locale, preview = false) {
  const entries = await getCollection(
    "devlogs",
    ({ id }) =>
      !id.startsWith("dev/examples/") || (import.meta.env.DEV && preview),
  );
  const keys = new Set<string>();
  const numbers = new Map<string, string>();
  const stories = entries.map(({ data, body, id }) => {
    if (!id.includes("/" + data.locale + "/"))
      throw Error("Locale mismatch: " + id);
    for (const key of [
      data.locale + ":slug:" + data.slug,
      data.locale + ":key:" + data.translationKey,
    ]) {
      if (keys.has(key)) throw Error("Duplicate DevLog " + key);
      keys.add(key);
    }
    for (const [key, value] of [
      ["number:" + data.number, data.translationKey],
      ["story:" + data.translationKey, data.number],
    ]) {
      if (numbers.has(key) && numbers.get(key) !== value)
        throw Error("Inconsistent translation: " + id);
      numbers.set(key, value);
    }
    if (data.cover && data.cover.width * 9 !== data.cover.height * 16)
      throw Error("DevLog cover must be 16:9: " + id);
    const readingMinutes = readingTime(body ?? "");
    if (
      data.status === "published" &&
      (!readingMinutes || /^#\s/m.test(body ?? ""))
    )
      throw Error("Published article needs body text and starts at H2: " + id);
    if (import.meta.env.DEV && id.startsWith("dev/examples/")) {
      if (data.status !== "draft") throw Error("Examples must remain drafts");
      return {
        ...data,
        readingMinutes,
        cover: {
          src: "/posters/devsee-brand-film-landscape.webp",
          width: 1280,
          height: 720,
          format: "webp" as const,
        },
      };
    }
    return { ...data, readingMinutes };
  });
  const result = journalPreview(
    locale,
    stories,
    preview && import.meta.env.DEV,
  );
  return {
    ...result,
    entryFor: (slug: string) =>
      entries.find((e) => e.data.locale === locale && e.data.slug === slug)!,
  };
}
export async function paths(locale: Locale, preview = false) {
  const { available } = await journal(locale, preview);
  return available.map(({ story }) => ({ params: { slug: story.slug } }));
}
