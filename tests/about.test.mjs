import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { values } from "../src/data/values.ts";
import { audiences, sectionIds } from "../src/data/home-sections.ts";
import { siteIdentity } from "../src/data/site.ts";
import { currentMilestone } from "../src/data/roadmap.ts";
import { navigationItem } from "../src/data/navigation.ts";
import { switchDestination, localizedPath } from "../src/i18n/routes.ts";
import { t } from "../src/i18n/utils.ts";
const about = { route: "about" };
test("Public About routes coexist with the Home fragment and preserve locale equivalence", () => {
  for (const locale of ["en", "pt-br"]) {
    const prefix = locale === "en" ? "" : "pt-br/",
      home = readFileSync("dist/" + prefix + "index.html", "utf8");
    assert.equal(navigationItem("about", locale, about).current, "page");
    assert.deepEqual(switchDestination(locale, about), {
      href: localizedPath(locale, "about"),
      equivalent: true,
    });
    assert.ok(home.includes('id="' + sectionIds.about + '"'));
    assert.ok(home.includes('href="' + localizedPath(locale, "about") + '"'));
    for (const route of ["privacy", "terms"])
      assert.equal(
        navigationItem(route, locale, about).href,
        localizedPath(locale, route),
      );
  }
});
for (const locale of ["en", "pt-br"]) {
  const page = readFileSync(
    "dist/" + (locale === "en" ? "" : "pt-br/") + "about/index.html",
    "utf8",
  );
  test(
    locale +
      " About includes localized metadata, approved values and audience cards",
    () => {
      assert.ok(
        page.includes(
          "<title>" + t(locale, "navigation", "about") + " — DevSee</title>",
        ),
      );
      assert.ok(page.includes(t(locale, "institution", "intro")));
      assert.deepEqual(values, [
        "curiosity",
        "creativity",
        "community",
        "transparency",
        "inclusivity",
        "learning",
      ]);
      assert.equal(audiences.length, 3);
      for (const id of values) {
        assert.ok(page.includes(t(locale, "institution", id)));
        assert.ok(page.includes(t(locale, "institution", id + "Body")));
      }
      for (const id of audiences) {
        assert.ok(page.includes(t(locale, "audiences", id)));
        assert.ok(page.includes(t(locale, "audiences", id + "Body")));
      }
      for (const icon of ["code-xml", "microchip", "book-open"])
        assert.ok(page.includes("lucide-" + icon));
    },
  );
  test(
    locale +
      " About uses the canonical creator, milestone, journal and Waitlist destinations",
    () => {
      for (const key of ["founder", "webnest"]) {
        assert.ok(page.includes(siteIdentity.instagram[key].handle));
        assert.ok(
          page.includes('href="' + siteIdentity.instagram[key].href + '"'),
        );
      }
      assert.ok(page.includes('href="' + siteIdentity.webnest + '"'));
      assert.ok(page.includes("webnest-logo-transparente.png"));
      for (const route of ["roadmap", "devlogs", "changelog"])
        assert.ok(page.includes('href="' + localizedPath(locale, route) + '"'));
      assert.ok(
        page.includes(
          'href="' +
            localizedPath(locale, "roadmap") +
            "#" +
            currentMilestone.version +
            '"',
        ),
      );
      assert.ok(page.includes(t(locale, "status", currentMilestone.status)));
      assert.ok(
        page.includes(
          'href="' + navigationItem("waitlist", locale, about).href + '"',
        ),
      );
      assert.doesNotMatch(page, /<form\b|<video\b|<astro-island\b/);
    },
  );
}
