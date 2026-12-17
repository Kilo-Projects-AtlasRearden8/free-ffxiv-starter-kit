import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();

function read(rel) {
  return readFileSync(join(ROOT, rel), "utf8");
}

function words(text) {
  return text.split(/\s+/).filter((t) => t.length > 0).length;
}

test("all required files exist", () => {
  const required = [
    "idea.md",
    "README.md",
    "LICENSE",
    "package.json",
    "printable.html",
    "docs/job-basics.md",
    "docs/duty-checklist.md",
    "docs/gear-log.md",
    "docs/macro-list.md",
  ];
  for (const rel of required) {
    assert.ok(existsSync(join(ROOT, rel)), `missing required file: ${rel}`);
  }
});

test("idea.md carries VERDICT: BUILD", () => {
  const idea = read("idea.md");
  assert.ok(idea.includes("VERDICT: BUILD"), "idea.md must end with VERDICT: BUILD");
  for (const label of ["Problem:", "Who:", "Today:", "Alternatives:", "Why this wins:"]) {
    assert.ok(idea.includes(label), `idea.md missing label: ${label}`);
  }
});

test("LICENSE copyright line is exact", () => {
  const license = read("LICENSE");
  assert.ok(
    license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    "LICENSE must contain exact copyright line",
  );
});

test("README credits Asdale Dynamics, LLC", () => {
  const readme = read("README.md");
  assert.ok(/Asdale Dynamics, LLC/.test(readme), "README must credit Asdale Dynamics, LLC");
});

test("README has a Usage section with copy-paste commands", () => {
  const readme = read("README.md");
  assert.ok(/^## Usage/m.test(readme), "README needs a ## Usage section");
  assert.ok(/```/.test(readme), "README Usage section needs copy-paste command blocks");
});

test("docs total at least 3000 words across 3+ docs", () => {
  const docs = ["docs/job-basics.md", "docs/duty-checklist.md", "docs/gear-log.md", "docs/macro-list.md"];
  let total = 0;
  for (const rel of docs) {
    total += words(read(rel));
  }
  assert.ok(docs.length >= 3, "need at least 3 guide docs");
  assert.ok(total >= 3000, `docs total ${total} words, need at least 3000`);
});

test("printable.html references each doc section with working local anchors", () => {
  const html = read("printable.html");
  for (const id of ["job-basics", "duty-checklist", "gear-log", "macro-list"]) {
    assert.ok(html.includes(`id="${id}"`), `printable.html missing section #${id}`);
  }
  for (const id of ["job-basics", "duty-checklist", "gear-log", "macro-list"]) {
    assert.ok(html.includes(`href="#${id}"`), `printable.html missing local link to #${id}`);
  }
});

test("no stubs, TODOs, or placeholder content in source files", () => {
  const files = [
    "README.md",
    "docs/job-basics.md",
    "docs/duty-checklist.md",
    "docs/gear-log.md",
    "docs/macro-list.md",
    "printable.html",
  ];
  const patterns = [/TODO/i, /FIXME/i, /placeholder/i, /lorem ipsum/i, /stub/i];
  for (const rel of files) {
    const text = read(rel);
    for (const pat of patterns) {
      assert.ok(!pat.test(text), `${rel} contains placeholder/stub text matching ${pat}`);
    }
  }
});
