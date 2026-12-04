import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

test("Build keeps development routes, sample article bodies and preview links private", () => {
  const files = readdirSync("dist", { recursive: true }).map((f) =>
    f.replaceAll("\\", "/"),
  );
  for (const route of ["devlogs/index.html", "pt-br/devlogs/index.html"])
    assert.ok(files.includes(route), route);
  for (const file of files) {
    assert.doesNotMatch(file, /(?:^|\/)journal-preview(?:\/|$)/);
    if (!/\.(html|js|json|xml)$/.test(file)) continue;
    const content = readFileSync(join("dist", file), "utf8");
    for (const marker of [
      "/journal-preview",
      "src/dev/examples/",
      "Synthetic sample for testing navigation.",
      "Exemplo fictício para testar a navegação.",
      "Reading a project at a glance",
      "Como entender um projeto à primeira vista",
    ])
      assert.ok(!content.includes(marker), file + " exposed " + marker);
  }
});
