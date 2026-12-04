import { z } from "astro/zod";
import { roadmap } from "./roadmap.ts";
import type { Locale } from "../i18n/config.ts";
import type { ArticlePreview } from "./editorial-previews.ts";

export const categories = [
  "added",
  "improved",
  "changed",
  "fixed",
  "removed",
  "security",
] as const;
const localized = z.object({
  en: z.string().trim().min(1),
  "pt-br": z.string().trim().min(1),
});
export const releaseSchema = z
  .strictObject({
    id: z.string().regex(/^[a-z0-9-]+$/),
    product: z.literal("devsee-app"),
    version: z.string().regex(/^v(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){1,2}$/),
    milestone: z.enum(roadmap.map((m) => m.id)).optional(),
    classification: z.enum(["internal", "public"]),
    status: z.enum(["draft", "published"]),
    title: localized,
    summary: localized,
    releaseDate: z.iso.date().optional(),
    milestoneDate: z.iso.date().optional(),
    changes: z.partialRecord(z.enum(categories), z.array(localized)),
    evidence: z.array(z.string().trim().min(1)).min(1),
    related: z.array(z.string().trim().min(1)).optional(),
  })
  .refine(
    (r) => Object.values(r.changes).some((items) => items?.length),
    "A release needs verified changes",
  )
  .refine(
    (r) =>
      !r.milestone ||
      roadmap.some((m) => m.id === r.milestone && m.status === "completed"),
    "Release milestone must be completed",
  );
export type Release = z.infer<typeof releaseSchema>;
export function textPair(en: string, pt: string) {
  return { en, "pt-br": pt };
}
export function orderReleases(input: readonly Release[]) {
  const ids = new Set<string>(),
    versions = new Set<string>();
  const records = input.map((inputRecord) => {
    const record = releaseSchema.parse(inputRecord);
    if (ids.has(record.id) || versions.has(record.version))
      throw Error("Duplicate Changelog id or version");
    ids.add(record.id);
    versions.add(record.version);
    return record;
  });
  return records.sort((a, b) => {
    const dateA = a.releaseDate ?? a.milestoneDate ?? "";
    const dateB = b.releaseDate ?? b.milestoneDate ?? "";
    return (
      dateB.localeCompare(dateA) ||
      b.version.localeCompare(a.version, "en", { numeric: true })
    );
  });
}
export function changeGroups(record: Release, locale: Locale) {
  return categories.flatMap((category) => {
    const items = record.changes[category] ?? [];
    return items.length
      ? [{ category, items: items.map((i) => i[locale]) }]
      : [];
  });
}
export function relatedArticles(record: Release, available: ArticlePreview[]) {
  return available.filter(
    ({ story }) =>
      story.status === "published" &&
      record.related?.includes(story.translationKey),
  );
}

export const releases = orderReleases([
  {
    id: "initial-ui-prototype",
    product: "devsee-app",
    version: "v0.1.0",
    milestone: "beginning",
    status: "draft",
    classification: "internal",
    title: textPair(
      "First app interfaces",
      "Primeiras interfaces do aplicativo",
    ),
    summary: textPair(
      "The Flutter prototype brings six interfaces together in a single demo session.",
      "O protótipo Flutter reúne seis interfaces em uma sessão de demonstração.",
    ),
    evidence: [
      "DevSee-App:CHANGELOG.md",
      "DevSee-App:docs/RELEASE_NOTES_V0.1.md",
      "DevSee-App:v0.1.0:devsee_app/pubspec.yaml",
      "DevSee-App:refs/tags/v0.1.0",
    ],
    changes: {
      added: [
        textPair(
          "Home Feed with sample posts.",
          "Feed inicial com publicações de exemplo.",
        ),
        textPair(
          "Explore with search across the local catalog.",
          "Explorar com busca no catálogo local.",
        ),
        textPair(
          "Code Sharing with highlighted snippets and copying.",
          "Compartilhamento de código com destaque de sintaxe e cópia de trechos.",
        ),
        textPair(
          "Projects with lists and project details.",
          "Projetos com listagem e detalhes de cada projeto.",
        ),
        textPair(
          "DevLogs with project timelines.",
          "DevLogs com históricos dos projetos.",
        ),
        textPair(
          "Profile with in-session editing.",
          "Perfil com edição durante a sessão.",
        ),
      ],
    },
  },
]);
export const publishedReleases = releases.filter(
  (record) => record.status === "published",
);
