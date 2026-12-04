import { siteIdentity } from "../src/data/site.ts";
import {
  registration,
  formStates,
  validateRegistration,
  interests,
  statusMessage,
} from "../src/data/waitlist.ts";
import { readFileSync } from "node:fs";
import {
  journalPreview,
  metadata,
  readingTime,
  neighbors,
  journalId,
} from "../src/data/editorial-previews.ts";
import { selectedVersion } from "../src/data/roadmap.ts";
test("Explorer fragments, status and translated roadmap destinations", () => {
  assert.equal(selectedVersion("#unknown"), "v0.1");
  assert.equal(selectedVersion(""), "v0.1");
  for (const m of roadmap) {
    assert.equal(selectedVersion("#" + m.version), m.version);
  }
  for (const locale of ["en", "pt-br"]) {
    const page = { route: "roadmap" };
    assert.equal(navigationItem("roadmap", locale, page).current, "page");
    assert.deepEqual(switchDestination(locale, page), {
      href: localizedPath(locale, "roadmap"),
      equivalent: true,
    });
    assert.equal(
      navigationItem("waitlist", locale, page).href,
      localizedPath(locale, "home") + "#waitlist",
    );
  }
});
import { roadmap, previewMilestones, roadmapId } from "../src/data/roadmap.ts";
import { product } from "../src/data/product.ts";

import { matches } from "../src/data/search.ts";
const sample = (number, overrides = {}) =>
  metadata.parse({
    number,
    locale: "en",
    slug: "story-" + number,
    translationKey: "story-" + number,
    title: "Example",
    description: "Sample summary",
    category: "design",
    publishedAt: "2000-01-01",
    authorId: "devsee",
    status: "published",
    ...overrides,
  });
test("Planned stories require no publication date and stay outside the public library", () => {
  for (const locale of ["en", "pt-br"]) {
    const plan = ["001", "002", "003", "004", "005"].map((number) => {
      assert.ok(
        readFileSync(
          "src/content/devlogs/" + locale + "/" + number + ".mdx",
          "utf8",
        ).length,
      );
      return sample(number, {
        locale,
        status: "planned",
        authorId: undefined,
        publishedAt: undefined,
      });
    });
    assert.equal(journalPreview(locale, plan).available.length, 0);
  }
});
test("Published articles require valid metadata", () => {
  for (const bad of [
    { publishedAt: undefined },
    { authorId: undefined },
    { publishedAt: "2039-02-30" },
    { slug: "../escape" },
    { updatedAt: "1999-12-30" },
    { milestoneId: "invalid" },
  ])
    assert.throws(() => sample("101", bad));
});
test("Only published translations provide links and Home previews", () => {
  const original = sample("101"),
    translation = sample("101", { locale: "pt-br", slug: "exemplo" });
  const entries = [
    original,
    { ...translation, status: "draft" },
    sample("102", { status: "planned" }),
  ];
  assert.equal(journalPreview("pt-br", entries).featured, undefined);
  assert.equal(
    switchDestination("pt-br", journalPreview("en", entries).featured.page)
      .equivalent,
    false,
  );
  const { featured } = journalPreview("en", [original, translation]);
  assert.equal(
    switchDestination("pt-br", featured.page).href,
    "/pt-br/devlogs/exemplo",
  );
  assert.equal(
    localizedSeo(new URL("https://example.org"), "en", featured.page).alternates
      .length,
    3,
  );
});
test("Featured selection, chronology and related stories use eligible records", () => {
  const entries = [
    sample("102"),
    sample("101", { featured: true }),
    sample("103", { publishedAt: "2000-02-02" }),
    sample("104"),
    sample("105", { status: "draft" }),
  ];
  const { featured, supporting, available } = journalPreview("en", entries);
  assert.equal(featured.story.number, "101");
  assert.deepEqual(
    supporting.map((e) => e.story.number),
    ["103", "102", "104"],
  );
  const { previous, next, related } = neighbors(available, featured);
  assert.equal(previous.story.number, "102");
  assert.equal(next.story.number, "103");
  assert.deepEqual(
    related.map((e) => e.story.number),
    ["104"],
  );
  assert.equal(
    journalPreview("en", entries.slice(2)).featured.story.number,
    "103",
  );
});
test("Local search combines Portuguese accents, case and category", () => {
  assert.ok(matches("Uma decisão", "design", "DECISAO", "design"));
  assert.ok(!matches("Uma decisão", "design", "decisao", "motion"));
  assert.ok(matches("Title", "design", "", ""));
});
test("Reading time ignores imports and empty content", () => {
  assert.equal(readingTime("import A from 'a'\n"), undefined);
  assert.equal(readingTime("text ".repeat(201)), 2);
});
test("App roadmap has ten ordered milestones and only the first four on Home", () => {
  assert.equal(new Set(roadmap.map((m) => m.id)).size, 10);
  assert.deepEqual(
    roadmap.map((m) => m.version),
    [...Array.from({ length: 9 }, (_, i) => "v0." + (i + 1)), "v1.0"],
  );
  assert.deepEqual(previewMilestones, roadmap.slice(0, 4));
  assert.deepEqual(
    roadmap.map((m) => m.status),
    ["completed", "next", ...Array(8).fill("planned")],
  );
  assert.equal(roadmap[0].version, product.version);
  assert.equal(product.status, "prototype");
  for (const { id } of roadmap)
    for (const locale of ["en", "pt-br"])
      for (const suffix of ["", "Body", "Scope"])
        assert.ok(t(locale, "roadmap", id + suffix).trim());
});
test("Journal and roadmap destinations are available", () => {
  for (const locale of ["en", "pt-br"])
    for (const route of ["devlogs", "roadmap"]) {
      assert.equal(
        navigationItem(route, locale, { route: "home" }).href,
        localizedPath(locale, route),
      );
      assert.equal(
        localizedPath(locale, route),
        (locale === "en" ? "/" : "/pt-br/") + route,
      );
    }
});
test("Home keeps journal and roadmap after the showcase in both locales", () => {
  const source = readFileSync(
    new URL("../src/components/home/HomePage.astro", import.meta.url),
    "utf8",
  );
  assert.deepEqual(
    [...source.matchAll(/<(\w+) \{locale\}/g)].map((m) => m[1]),
    [
      "Hero",
      "BrandFilm",
      "AboutSection",
      "CoreFeatures",
      "AppShowcase",
      "BuildingInPublic",
      "RoadmapPreview",
      "MeetTheCreators",
      "WaitlistSection",
    ],
  );
  assert.deepEqual(
    [journalId, roadmapId],
    ["building-in-public", "roadmap-preview"],
  );
});
import { screens, showcaseId, chapterAt } from "../src/data/showcase.ts";
import { experiences } from "../src/data/home-sections.ts";
test("Features links and milestones reflect the bilingual product page", () => {
  assert.deepEqual(
    experiences.map((x) => x.id),
    ["projects", "devlogs", "code-sharing", "discover", "community"],
  );
  assert.deepEqual(
    experiences.map((x) => x.milestones),
    [
      ["build"],
      ["build"],
      ["share"],
      ["share", "discover"],
      ["identity", "connect"],
    ],
  );
  assert.equal(new Set(experiences.flatMap((x) => x.screens)).size, 6);
  for (const locale of ["en", "pt-br"]) {
    const page = { route: "features" };
    assert.deepEqual(switchDestination(locale, page), {
      href: localizedPath(locale, "features"),
      equivalent: true,
    });
    assert.equal(navigationItem("features", locale, page).current, "page");
    assert.equal(
      navigationItem("waitlist", locale, page).href,
      localizedPath(locale, "home") + "#waitlist",
    );
    for (const x of experiences) {
      assert.ok(t(locale, "experience", x.key + "Body"));
      for (const id of x.milestones)
        assert.notEqual(roadmap.find((m) => m.id === id)?.status, "completed");
    }
  }
});
import { audiences, features, sectionIds } from "../src/data/home-sections.ts";
import assert from "node:assert/strict";
import test from "node:test";
import {
  activeState,
  primaryNavigation,
  footerNavigation,
  navigationItem,
} from "../src/data/navigation.ts";
import { URL } from "node:url";
import {
  defaultLocale,
  localeFromPath,
  isLocale,
  alternateLocales,
  documentLanguage,
} from "../src/i18n/config.ts";
import { en } from "../src/i18n/en.ts";
import { ptBR } from "../src/i18n/pt-br.ts";
import { t, formatDate, formatNumber } from "../src/i18n/utils.ts";
import {
  localizedPath,
  publishedPath,
  localizedSeo,
  switchDestination,
} from "../src/i18n/routes.ts";

test("locale boundaries and complete, nonempty dictionaries", () => {
  assert.equal(localeFromPath("/pt-br/?q=en#top"), "pt-br");
  for (const path of [
    "/unknown",
    "/pt-brazil/",
    "/features/pt-br",
    "/toString/",
  ])
    assert.equal(localeFromPath(path), defaultLocale);
  for (const value of [null, "PT", "toString", "__proto__"])
    assert.equal(isLocale(value), false);
  assert.deepEqual(alternateLocales("en"), ["pt-br"]);
  assert.equal(documentLanguage("pt-br"), "pt-BR");
  assert.deepEqual(Object.keys(en).sort(), Object.keys(ptBR).sort());
  for (const namespace of Object.keys(en)) {
    assert.deepEqual(
      Object.keys(en[namespace]).sort(),
      Object.keys(ptBR[namespace]).sort(),
    );
    for (const key of Object.keys(en[namespace]))
      for (const locale of ["en", "pt-br"])
        assert.ok(t(locale, namespace, key).trim());
  }
  assert.equal(t("fr", "navigation", "home"), "Home");
});
test("localized formatting is independent of host time zone", () => {
  const instant = Date.UTC(2026, 10, 30, 0, 1);
  assert.equal(
    formatDate("pt-br", instant, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }),
    "30/11/2026",
  );
  assert.equal(formatNumber("en", 1234.5), "1,234.5");
  assert.equal(formatNumber("pt-br", 1234.5), "1.234,5");
});
test("legal routes are available in both languages and error pages remain outside normal routes", () => {
  for (const route of ["privacy", "terms"]) {
    assert.equal(localizedPath("pt-br", route), "/pt-br/" + route);
    assert.equal(publishedPath("en", { route }), "/" + route);
    assert.deepEqual(switchDestination("pt-br", { route }), {
      href: "/pt-br/" + route,
      equivalent: true,
    });
  }
  assert.equal(publishedPath("en", { route: "notFound" }), undefined);
  assert.deepEqual(switchDestination("en", { route: "home" }), {
    href: "/",
    equivalent: true,
  });
});
test("editorial equivalence uses published translations and locale-specific slugs", () => {
  const article = {
    route: "article",
    translationKey: "one",
    publishedSlugs: { en: "first-project", "pt-br": "primeiro-projeto" },
  };
  assert.equal(
    switchDestination("pt-br", article).href,
    "/pt-br/devlogs/primeiro-projeto",
  );
  delete article.publishedSlugs["pt-br"];
  assert.deepEqual(switchDestination("pt-br", article), {
    href: "/pt-br/",
    equivalent: false,
  });
  for (const bad of [".", "..", "foo/bar", "foo?bar", "foo#bar", " /bad"])
    assert.equal(
      publishedPath("en", { ...article, publishedSlugs: { en: bad } }),
      undefined,
    );
});
test("canonical and alternates require an eligible origin and a real translation", () => {
  const home = { route: "home" };
  for (const site of [
    undefined,
    new URL("http://localhost:4333"),
    new URL("https://127.0.0.1"),
    new URL("https://[::1]"),
  ])
    assert.equal(localizedSeo(site, "en", home), undefined);
  const site = new URL("https://example.test");
  const seo = localizedSeo(site, "pt-br", home);
  assert.equal(seo.canonical, "https://example.test/pt-br/");
  assert.deepEqual(
    seo.alternates.map((x) => x.lang),
    ["en", "pt-BR", "x-default"],
  );
  const onlyPT = {
    route: "article",
    translationKey: "example",
    publishedSlugs: { "pt-br": "exemplo" },
  };
  assert.equal(localizedSeo(site, "en", onlyPT), undefined);
  assert.deepEqual(
    localizedSeo(site, "pt-br", onlyPT).alternates.map((x) => x.lang),
    ["pt-BR"],
  );
});
test("shared navigation resolves localized destinations and current sections", () => {
  assert.deepEqual(primaryNavigation, [
    "home",
    "features",
    "roadmap",
    "devlogs",
    "changelog",
    "about",
  ]);
  for (const locale of ["en", "pt-br"]) {
    const home = navigationItem("home", locale, { route: "home" });
    assert.equal(home.href, localizedPath(locale, "home"));
    assert.equal(home.current, "page");
    for (const route of ["privacy", "terms"]) {
      const item = navigationItem(route, locale, { route: "home" });
      assert.equal(item.href, localizedPath(locale, route));
      assert.equal(item.current, undefined);
      assert.equal(item.label, t(locale, "navigation", route));
    }
  }
  const article = {
    route: "article",
    translationKey: "fixture",
    publishedSlugs: { en: "test" },
  };
  assert.equal(activeState("devlogs", article), "location");
  assert.equal(activeState("about", article), undefined);
  assert.equal(activeState("home", { route: "notFound" }), undefined);
});
test("footer and CTA share availability and approved destinations", () => {
  assert.deepEqual(footerNavigation.product, [
    "features",
    "roadmap",
    "changelog",
    "waitlist",
  ]);
  assert.deepEqual(footerNavigation.company, [
    "about",
    "devlogs",
    "webnest",
    "instagram",
  ]);
  assert.deepEqual(footerNavigation.legal, ["privacy", "terms"]);
  for (const locale of ["en", "pt-br"]) {
    for (const id of Object.values(footerNavigation).flat()) {
      const item = navigationItem(id, locale, { route: "home" });
      const external = {
        webnest: "https://webnestbr.vercel.app",
        instagram: "https://www.instagram.com/devsee.app/",
      };
      assert.equal(
        item.href,
        id === "waitlist"
          ? localizedPath(locale, "home") + "#waitlist"
          : id === "features" ||
              id === "roadmap" ||
              id === "devlogs" ||
              id === "changelog" ||
              id === "about" ||
              id === "privacy" ||
              id === "terms"
            ? localizedPath(locale, id)
            : external[id],
      );
      assert.ok(item.label.trim());
    }
    assert.equal(
      navigationItem("waitlist", locale, { route: "home" }).label,
      t(locale, "actions", "waitlist"),
    );
    assert.deepEqual(switchDestination(locale, { route: "home" }), {
      href: localizedPath(locale, "home"),
      equivalent: true,
    });
  }
});

test("Hero headlines, localized feed descriptions and unpublished actions", () => {
  for (const [locale, title] of [
    ["en", "See what devs build."],
    ["pt-br", "Veja o que os devs criam."],
  ]) {
    assert.equal(
      [t(locale, "hero", "lead"), t(locale, "hero", "emphasis")].join(" "),
      title,
    );
    assert.match(t(locale, "hero", "feedAlt"), /Tiny Rover/);

    assert.equal(
      navigationItem("waitlist", locale, { route: "home" }).href,
      localizedPath(locale, "home") + "#waitlist",
    );
    for (const id of ["roadmap"])
      assert.equal(
        navigationItem(id, locale, { route: "home" }).href,
        localizedPath(locale, "roadmap"),
      );
  }
});

test("Brand Film section and localized Hero destinations share a stable anchor", () => {
  for (const [locale, heading] of [
    ["en", "This is DevSee."],
    ["pt-br", "Esta é a DevSee."],
  ]) {
    const item = navigationItem("film", locale, { route: "home" });
    assert.equal(item.href, localizedPath(locale, "home") + "#brand-film");
    assert.equal(item.label, t(locale, "actions", "film"));
    assert.equal(t(locale, "film", "heading"), heading);
  }
});

test("About and Core Features use ordered, localized card content", () => {
  assert.deepEqual(audiences, ["developers", "makers", "learners"]);
  assert.deepEqual(features, [
    "projects",
    "devlogs",
    "code",
    "feed",
    "explore",
    "community",
  ]);
  assert.deepEqual(Object.values(sectionIds), ["about", "core-features"]);
  for (const locale of ["en", "pt-br"]) {
    for (const [group, items] of [
      ["audiences", audiences],
      ["features", features],
    ])
      for (const id of items)
        for (const suffix of group === "audiences"
          ? ["", "Body"]
          : ["", "Body", "Alt"])
          assert.ok(t(locale, group, id + suffix).trim());
    assert.equal(
      navigationItem("features", locale, { route: "home" }).href,
      localizedPath(locale, "features"),
    );
    assert.equal(
      navigationItem("film", locale, { route: "home" }).href,
      localizedPath(locale, "home") + "#brand-film",
    );
  }
});

test("Showcase order, localized screen content and stable section", () => {
  assert.equal(showcaseId, "app-showcase");
  assert.deepEqual(
    screens.map((s) => s.id),
    ["home-feed", "explore", "code-sharing", "projects", "devlogs", "profile"],
  );
  for (const locale of ["en", "pt-br"])
    for (const { key } of screens)
      for (const suffix of ["", "Body", "Alt"])
        assert.ok(t(locale, "showcase", key + suffix).trim());
});
test("Chapter selection clamps before and after the sequence and follows reverse scrolling", () => {
  for (const [line, want] of [
    [-1, 0],
    [20, 1],
    [99, 2],
    [9, 0],
    [40, 2],
  ])
    assert.equal(chapterAt([0, 20, 40], line), want);
});

test("Creator accounts and official website match the shared credits", () => {
  assert.equal(siteIdentity.creatorsId, "meet-the-creators");
  for (const [role, handle] of [
    ["founder", "oliveiraslr"],
    ["webnest", "webnest.br"],
  ]) {
    assert.deepEqual(siteIdentity.instagram[role], {
      handle: "@" + handle,
      href: "https://www.instagram.com/" + handle + "/",
    });
  }
  assert.equal(siteIdentity.webnest, "https://webnestbr.vercel.app");
});
test("Waitlist navigation is independent of registration", () => {
  assert.deepEqual(registration, { available: false, state: "unavailable" });
  for (const [locale, href] of [
    ["en", "/#waitlist"],
    ["pt-br", "/pt-br/#waitlist"],
  ]) {
    assert.equal(
      navigationItem("waitlist", locale, { route: "home" }).href,
      href,
    );
    assert.equal(
      navigationItem("privacy", locale, { route: "home" }).href,
      localizedPath(locale, "privacy"),
    );
  }
});
test("Email validation follows native validity and requires explicit consent", () => {
  const valid = { valueMissing: false, typeMismatch: false };
  assert.equal(
    validateRegistration({ ...valid, valueMissing: true }, true),
    "invalidEmail",
  );
  assert.equal(
    validateRegistration({ ...valid, typeMismatch: true }, true),
    "invalidEmail",
  );
  assert.equal(validateRegistration(valid, false), "missingConsent");
  assert.equal(validateRegistration(valid, true), "valid");
});
test("Localized synthetic states and interests never disclose duplicates", () => {
  assert.equal(new Set(formStates).size, 12);
  assert.equal(new Set(interests).size, 8);
  for (const locale of ["en", "pt-br"]) {
    for (const state of formStates) {
      assert.ok(t(locale, "examples", state));
      assert.ok(t(locale, "waitlist", statusMessage(state)));
    }
    assert.equal(statusMessage("duplicate"), statusMessage("pending"));
    for (const interest of interests)
      assert.ok(t(locale, "interests", interest));
  }
});
test("Both waitlist previews are injected exclusively during dev", async () => {
  const { default: config } = await import("../astro.config.mjs");
  const setup = config.integrations.find(
    (i) => i.name === "devsee-internal-previews",
  ).hooks["astro:config:setup"];
  for (const command of ["dev", "build", "preview"]) {
    const routes = [];
    setup({ command, injectRoute: (r) => routes.push(r.pattern) });
    assert.equal(
      routes.filter((r) => r.includes("journal-preview")).length,
      command === "dev" ? 4 : 0,
    );
    assert.deepEqual(
      routes.filter((r) => r.endsWith("waitlist-preview")),
      command === "dev" ? ["/waitlist-preview", "/pt-br/waitlist-preview"] : [],
    );
  }
});
