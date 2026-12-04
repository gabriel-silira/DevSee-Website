import { z } from "astro/zod";
import type { Locale } from "../i18n/config.ts";
import { publishedPath } from "../i18n/routes.ts";
import { roadmap } from "./roadmap.ts";
export const journalId = "building-in-public";
const text = z.string().trim().min(1);
const slug = text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const date = z.iso.date().transform((value) => new Date(value));
export const metadata = z
  .object({
    number: z.string().regex(/^\d{3,}$/),
    translationKey: slug,
    slug,
    locale: z.enum(["en", "pt-br"]),
    title: text,
    description: text,
    category: z.enum([
      "design",
      "concept",
      "development",
      "motion",
      "announcements",
      "experiments",
    ]),
    tags: z.array(text).default([]),
    authorId: z.enum(["founder", "devsee"]).optional(),
    status: z.enum(["planned", "draft", "published"]),
    publishedAt: date.optional(),
    updatedAt: date.optional(),
    featured: z.boolean().default(false),
    milestoneId: text
      .refine((id) => roadmap.some((m) => m.id === id))
      .optional(),
    coverAlt: text.optional(),
    credit: text.optional(),
  })
  .refine(
    (d) =>
      d.status !== "published" ||
      !!(d.authorId && d.publishedAt && d.publishedAt.getTime() <= Date.now()),
    "Publication needs a verified author and past or current date",
  )
  .refine(
    (d) =>
      !d.updatedAt ||
      !!(
        d.publishedAt &&
        d.updatedAt >= d.publishedAt &&
        d.updatedAt.getTime() <= Date.now()
      ),
    "Invalid update date",
  );
export type Story = z.infer<typeof metadata> & {
  cover?: ImageMetadata;
  readingMinutes?: number;
};
export function readingTime(body: string) {
  const prose = body
    .replace(/^import .*$/gm, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\]\([^)]*\)/g, "]");
  const count = prose.match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
  return count ? Math.ceil(count / 200) : undefined;
}
export function journalPreview(
  locale: Locale,
  stories: readonly Story[],
  preview = false,
) {
  const eligible = stories.filter((s) =>
    preview
      ? s.status === "draft"
      : s.status === "published" && s.publishedAt && s.authorId,
  );
  const available = eligible
    .filter((s) => s.locale === locale)
    .map((story) => {
      const publishedSlugs = Object.fromEntries(
        eligible
          .filter((s) => s.translationKey === story.translationKey)
          .map((s) => [s.locale, s.slug]),
      );
      const page = {
        route: "article" as const,
        translationKey: story.translationKey,
        publishedSlugs,
      };
      const href = publishedPath(locale, page)!;
      return {
        story,
        page,
        href: preview ? href.replace("/devlogs/", "/journal-preview/") : href,
      };
    })
    .sort(
      (a, b) =>
        (b.story.publishedAt?.getTime() ?? 0) -
          (a.story.publishedAt?.getTime() ?? 0) ||
        a.story.number.localeCompare(b.story.number),
    );
  const featured = available.find((e) => e.story.featured) ?? available[0];
  return {
    available,
    featured,
    supporting: available.filter((e) => e !== featured),
  };
}
export type ArticlePreview = ReturnType<
  typeof journalPreview
>["available"][number];
export function neighbors(entries: ArticlePreview[], current: ArticlePreview) {
  const index = entries.findIndex((e) => e.href === current.href);
  const previous = entries[index + 1],
    next = entries[index - 1],
    s = current.story;
  const related = entries
    .filter(
      (e) =>
        e.href !== current.href &&
        e !== previous &&
        e !== next &&
        (e.story.category === s.category ||
          e.story.tags.some((tag) => s.tags.includes(tag)) ||
          (s.milestoneId && e.story.milestoneId === s.milestoneId)),
    )
    .slice(0, 3);
  return { previous, next, related };
}
