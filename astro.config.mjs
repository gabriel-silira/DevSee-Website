import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defaultLocale, supportedLocales } from "./src/i18n/config.ts";

export default defineConfig({
  output: "static",
  trailingSlash: "ignore",
  i18n: {
    locales: supportedLocales,
    defaultLocale,
    routing: { prefixDefaultLocale: false, redirectToDefaultLocale: false },
  },
  integrations: [
    react(),
    mdx(),
    {
      name: "devsee-internal-previews",
      hooks: {
        "astro:config:setup": ({ command, injectRoute }) => {
          if (command !== "dev") return;
          for (const prefix of ["", "/pt-br"]) {
            for (const pattern of [
              "/legal-preview/privacy",
              "/legal-preview/terms",
              ...["draft", "underReview", "approved", "effective"].map(
                (state) => "/legal-preview/examples/" + state,
              ),
            ])
              injectRoute({
                pattern: prefix + pattern,
                entrypoint: "./src/dev/legal.astro",
              });
            for (const suffix of ["", "/sample"])
              injectRoute({
                pattern: prefix + "/changelog-preview" + suffix,
                entrypoint: "./src/dev/changelog.astro",
              });
            injectRoute({
              pattern: prefix + "/journal-preview",
              entrypoint: "./src/dev/journal.astro",
            });
            injectRoute({
              pattern: prefix + "/journal-preview/[slug]",
              entrypoint:
                "./src/dev/article" + (prefix ? "-pt" : "") + ".astro",
            });
          }
          injectRoute({
            pattern: "/design-system",
            entrypoint: "./src/dev/design-system.astro",
          });
          for (const pattern of [
            "/waitlist-preview",
            "/pt-br/waitlist-preview",
          ]) {
            injectRoute({ pattern, entrypoint: "./src/dev/waitlist.astro" });
          }
          for (const pattern of ["/layouts", "/pt-br/layouts"]) {
            injectRoute({ pattern, entrypoint: "./src/dev/layouts.astro" });
          }
          for (const pattern of ["/components", "/pt-br/components"]) {
            injectRoute({ pattern, entrypoint: "./src/dev/components.astro" });
          }
        },
      },
    },
  ],
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
