import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { releases, publishedReleases } from "../src/data/changelog.ts";
test("Build contains localized Release Centers and keeps draft and synthetic notes private", () => {
  for (const prefix of ["", "pt-br/"]) {
    const page = readFileSync(
      "dist/" + prefix + "changelog/index.html",
      "utf8",
    );
    assert.ok(page.includes('href="/' + prefix + 'roadmap#v0.1"'));
    if (!publishedReleases.length)
      assert.ok(
        page.includes(
          prefix ? "As primeiras notas" : "The first release notes",
        ),
      );
  }
  const privateText = releases
    .filter((r) => r.status === "draft")
    .flatMap((r) => [
      r.title.en,
      r.title["pt-br"],
      r.summary.en,
      r.summary["pt-br"],
    ]);
  for (const file of readdirSync("dist", { recursive: true })) {
    assert.ok(!file.includes("changelog-preview"));
    if (!/\.(?:html|js|json|xml)$/.test(file)) continue;
    const body = readFileSync("dist/" + file, "utf8");
    for (const marker of [
      ...privateText,
      "/changelog-preview",
      "Sample release for layout review",
      "Versão fictícia para revisão do layout",
    ])
      assert.ok(!body.includes(marker), file + " exposed " + marker);
  }
});
