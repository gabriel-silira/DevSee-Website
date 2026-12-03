import { screens, showcaseId, chapterAt } from "../src/data/showcase.ts";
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
test("planned routes are addressable contracts, only real counterparts are linked", () => {
  for (const route of [
    "features",
    "roadmap",
    "devlogs",
    "about",
    "changelog",
    "privacy",
    "terms",
  ]) {
    assert.equal(localizedPath("pt-br", route), "/pt-br/" + route);
    assert.equal(publishedPath("en", { route }), undefined);
    assert.deepEqual(switchDestination("pt-br", { route }), {
      href: "/pt-br/",
      equivalent: false,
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
    for (const route of primaryNavigation.slice(1)) {
      const item = navigationItem(route, locale, { route: "home" });
      assert.equal(item.href, undefined);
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
      assert.equal(item.href, external[id]);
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

    for (const id of ["waitlist", "roadmap"])
      assert.equal(
        navigationItem(id, locale, { route: "home" }).href,
        undefined,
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
        for (const suffix of ["", "Body", "Alt"])
          assert.ok(t(locale, group, id + suffix).trim());
    assert.equal(
      navigationItem("features", locale, { route: "home" }).href,
      undefined,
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
