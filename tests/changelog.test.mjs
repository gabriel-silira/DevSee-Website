import test from "node:test";
import assert from "node:assert/strict";
import {
  categories,
  changeGroups,
  orderReleases,
  publishedReleases,
  relatedArticles,
  releases,
  releaseSchema,
} from "../src/data/changelog.ts";
import { currentMilestone } from "../src/data/roadmap.ts";
import { journalPreview } from "../src/data/editorial-previews.ts";
import { navigationItem } from "../src/data/navigation.ts";
import { localizedPath } from "../src/i18n/routes.ts";
import { t } from "../src/i18n/utils.ts";
const [record] = releases;
test("The verified prototype uses the completed app milestone and remains an unpublished record", () => {
  assert.equal(record.milestone, currentMilestone.id);
  assert.equal(record.version, "v0.1.0");
  assert.equal(record.classification, "internal");
  assert.equal(record.status, "draft");
  assert.ok(!publishedReleases.includes(record));
  for (const patch of [
    { product: "devsee-website" },
    { milestone: "launch" },
    { version: "0.1.x" },
    { status: "approved-ish" },
    { classification: "production-ish" },
    { releaseDate: "2026-02-31" },
    { changes: {} },
    { evidence: [] },
    { title: { en: "Only English" } },
  ])
    assert.equal(
      releaseSchema.safeParse({ ...record, ...patch }).success,
      false,
    );
});
test("Version ordering preserves numeric segments and rejects duplicate fragments", () => {
  const data = ["v0.1", "v1.0", "v0.2", "v0.10"].map((version) => ({
    ...record,
    id: version.replaceAll(".", "-"),
    version,
  }));
  assert.deepEqual(
    orderReleases(data).map((r) => r.version),
    ["v1.0", "v0.10", "v0.2", "v0.1"],
  );
  const dated = data.map((r, i) => ({
    ...r,
    milestoneDate: i === 1 ? "2001-01-01" : i === 0 ? "2002-01-01" : undefined,
  }));
  assert.deepEqual(
    orderReleases(dated).map((r) => r.version),
    ["v0.1", "v1.0", "v0.10", "v0.2"],
  );
  assert.throws(() => orderReleases([record, record]));
});
test("Eligible change groups are localized, consistently ordered and omit empty categories", () => {
  for (const locale of ["en", "pt-br"]) {
    const groups = changeGroups(record, locale);
    assert.deepEqual(
      groups.map((g) => g.category),
      ["added"],
    );
    assert.equal(groups[0].items.length, 6);
    const all = {
      ...record,
      changes: Object.fromEntries(
        [...categories].reverse().map((c) => [c, record.changes.added]),
      ),
    };
    assert.deepEqual(
      changeGroups(all, locale).map((g) => g.category),
      categories,
    );
    assert.equal(
      changeGroups(
        { ...record, changes: { added: [], improved: record.changes.added } },
        locale,
      )[0].category,
      "improved",
    );
    for (const key of categories) assert.ok(t(locale, "changelog", key).trim());
    assert.equal(
      navigationItem("changelog", locale, { route: "changelog" }).href,
      localizedPath(locale, "changelog"),
    );
    assert.equal(
      navigationItem("changelog", locale, { route: "changelog" }).current,
      "page",
    );
  }
});
test("An association resolves only a published article in the requested language", () => {
  const story = {
    translationKey: "origin",
    locale: "en",
    number: "001",
    slug: "origin",
    status: "published",
    publishedAt: new Date(0),
    authorId: "webnest",
  };
  const draft = {
    ...story,
    status: "draft",
    translationKey: "draft",
    slug: "draft",
  };
  const data = [story, draft],
    entry = { ...record, related: ["origin", "draft"] };
  assert.deepEqual(
    relatedArticles(entry, journalPreview("en", data).available).map(
      (x) => x.href,
    ),
    ["/devlogs/origin"],
  );
  assert.deepEqual(
    relatedArticles(entry, journalPreview("pt-br", data).available),
    [],
  );
  assert.deepEqual(
    relatedArticles(entry, journalPreview("en", data, true).available),
    [],
  );
});
