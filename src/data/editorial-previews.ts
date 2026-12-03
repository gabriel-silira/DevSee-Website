import type { Locale } from "../i18n/config.ts";
import { publishedPath } from "../i18n/routes.ts";
export const journalId = "building-in-public";
export const editorialPlan = [
  {
    id: "001",
    key: "origin",
    category: "concept",
    featured: true,
    status: "planned",
  },
  {
    id: "002",
    key: "identity",
    category: "design",
    featured: false,
    status: "planned",
  },
  {
    id: "003",
    key: "prototype",
    category: "development",
    featured: false,
    status: "planned",
  },
  {
    id: "004",
    key: "film",
    category: "motion",
    featured: false,
    status: "planned",
  },
  {
    id: "005",
    key: "website",
    category: "development",
    featured: false,
    status: "planned",
  },
] as const;
type Topic = Omit<(typeof editorialPlan)[number], "status" | "featured"> & {
  featured: boolean;
};
export type Story = Topic &
  (
    | { status: "planned" | "draft" }
    | {
        status: "published";
        publishedAt: Date;
        readingMinutes?: number;
        publishedSlugs: Partial<Record<Locale, string>>;
        cover?: {
          src: string;
          width: number;
          height: number;
          alt: Record<Locale, string>;
        };
      }
  );
export function journalPreview(
  locale: Locale,
  stories: readonly Story[] = editorialPlan,
) {
  const available = stories.flatMap((story) => {
    if (
      story.status !== "published" ||
      !Number.isFinite(story.publishedAt.getTime())
    )
      return [];
    const href = publishedPath(locale, {
      route: "article",
      translationKey: story.id,
      publishedSlugs: story.publishedSlugs,
    });
    return href ? [{ story, href }] : [];
  });
  const featured =
    available.find((entry) => entry.story.featured) ?? available[0];
  return {
    featured,
    supporting: available.filter((entry) => entry !== featured),
  };
}
export type ArticlePreview = ReturnType<
  typeof journalPreview
>["supporting"][number];
