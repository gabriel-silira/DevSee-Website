import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { metadata } from "./data/editorial-previews";
const devlogs = defineCollection({
  loader: glob({
    base: "./src",
    pattern: ["content/devlogs/**/*.mdx", "dev/examples/**/*.mdx"],
    generateId: ({ entry }) => entry,
  }),
  schema: ({ image }) =>
    metadata
      .safeExtend({ cover: image().optional() })
      .refine(
        (d) => !d.cover || !!d.coverAlt,
        "Use a 16:9 cover with localized alt text",
      ),
});
export const collections = { devlogs };
