import assert from "node:assert/strict";
import test from "node:test";
import { URL } from "node:url";
import { readFileSync, readdirSync } from "node:fs";
import {
  legalContent,
  legalTypes,
  section,
  visibleDocument,
  localizeDocument,
} from "../src/data/legal.ts";
import {
  errorPath,
  publishedPath,
  localizedSeo,
  switchDestination,
} from "../src/i18n/routes.ts";
import { navigationItem, primaryNavigation } from "../src/data/navigation.ts";
import { registration } from "../src/data/waitlist.ts";

const candidate = {
  type: "privacy",
  status: "draft",
  sections: [
    section(
      "draft-only",
      "Private",
      "Interno",
      "Internal draft fixture",
      "Exemplo interno",
    ),
  ],
};
test("Legal drafts and approved texts stay private until effective", () => {
  for (const status of ["draft", "underReview", "approved"]) {
    const doc = visibleDocument("privacy", {
      ...candidate,
      status,
      version: "1",
      approvalRef: "review-1",
    });
    assert.equal(doc.status, "underReview");
    assert.ok(!doc.sections.some((s) => s.id === "draft-only"));
  }
  const active = {
    ...candidate,
    status: "effective",
    version: "1",
    approvalRef: "review-1",
    effectiveDate: "2000-01-01",
  };
  assert.equal(visibleDocument("privacy", active).status, "effective");
  for (const fields of [
    { effectiveDate: "2000-02-31" },
    { effectiveDate: "9999-01-01" },
    { approvalRef: undefined },
    { version: undefined },
    { status: "approved" },
    { sections: [...candidate.sections, ...candidate.sections] },
  ])
    assert.equal(
      legalContent.safeParse({ ...active, ...fields }).success,
      false,
    );
  assert.throws(() => visibleDocument("terms", active));
});
test("Legal routes resolve in both languages and preserve stable section IDs", () => {
  for (const route of legalTypes) {
    const doc = visibleDocument(route);
    const en = localizeDocument(doc, "en"),
      pt = localizeDocument(doc, "pt-br");
    assert.notEqual(en.title, pt.title);
    assert.deepEqual(
      en.sections.map((s) => s.id),
      pt.sections.map((s) => s.id),
    );
    assert.ok(!primaryNavigation.includes(route));
    assert.equal(switchDestination("pt-br", { route }).href, "/pt-br/" + route);
    assert.equal(navigationItem(route, "en", { route }).current, "page");
  }
  assert.equal(registration.available, false);
});
test("Static legal pages, Waitlist references and 404 recoveries render without client code", () => {
  for (const locale of ["en", "pt-br"]) {
    const prefix = locale === "en" ? "" : "pt-br/";
    const home = readFileSync("dist/" + prefix + "index.html", "utf8");
    assert.match(home, /<fieldset disabled[^>]+waitlist-message/);
    for (const route of legalTypes) {
      const page = readFileSync(
        "dist/" + prefix + route + "/index.html",
        "utf8",
      );
      assert.ok(home.includes('href="/' + prefix + route + '"'));
      assert.match(page, /<meta name="robots" content="noindex"/);
      assert.match(page, /<summary\b/);
      assert.ok(page.includes('href="#scope"'));
      assert.ok(
        page.includes(
          'href="/' + prefix + (route === "terms" ? "privacy" : "terms") + '"',
        ),
      );
    }
    const error = readFileSync(
      "dist/" + (prefix ? prefix + "404/index.html" : "404.html"),
      "utf8",
    );
    assert.match(error, /<meta name="robots" content="noindex"/);
    assert.doesNotMatch(error, /rel="canonical"|site-map|rel="alternate"/);
    for (const route of ["", "features", "roadmap", "devlogs", "about"])
      assert.ok(error.includes('href="/' + prefix + route + '"'));
    assert.ok(error.includes("devsee-simbolo-transparente.png"));
    assert.equal(errorPath(locale), "/" + prefix + "404");
  }
  assert.equal(publishedPath("en", { route: "notFound" }), undefined);
  assert.equal(
    localizedSeo(new URL("https://example.test"), "en", { route: "notFound" }),
    undefined,
  );
});
test("Build excludes legal-review content, preview URLs and error paths in any sitemap", () => {
  for (const file of readdirSync("dist", { recursive: true })) {
    assert.ok(!file.includes("legal-preview"));
    if (!/\.(?:html|js|xml|json)$/.test(file)) continue;
    const body = readFileSync("dist/" + file, "utf8");
    assert.doesNotMatch(
      body,
      /legal-preview|Internal review: confirm|Revisão interna: confirmar|Simulated status|Estado simulado/,
    );
    if (/sitemap.*\.xml$/.test(file))
      assert.doesNotMatch(body, /<loc>[^<]*\/404/);
  }
});
