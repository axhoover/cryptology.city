import { strict as assert } from "node:assert";
import { test } from "node:test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

// Every wikilink in content/ must be a target ObsidianFlavoredMarkdown accepts.
// Its wikilinkRegex excludes "[", "]", "|" and "#" from the target, so a link to
// a file whose name contains a bracket renders as raw `[[…]]` rather than an
// anchor, with no build or link-resolution error to show for it.
const CONTENT = path.join(import.meta.dirname, "content");
const OFM = path.join(
  import.meta.dirname,
  "quartz",
  "plugins",
  "transformers",
  "ofm.ts",
);

// A copy of ObsidianFlavoredMarkdown's wikilinkRegex. ofm.ts cannot be imported
// here (it pulls in .scss), so the last test below asserts that this source text
// still appears in it.
const WIKILINK_SOURCE = String.raw`/!?\[\[([^\[\]\|\#\\]+)?(#+[^\[\]\|\#\\]+)?(\\?\|[^\[\]\#]*)?\]\]/g`;
const wikilinkRegex = new RegExp(
  /!?\[\[([^\[\]\|\#\\]+)?(#+[^\[\]\|\#\\]+)?(\\?\|[^\[\]\#]*)?\]\]/g,
);

function markdownFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...markdownFiles(full));
    else if (entry.endsWith(".md")) out.push(full);
  }
  return out;
}

// `[[...]]` runs, however they are spelled, so a bracketed target is seen.
const anyWikilink = /\[\[[^\n]*?\]\]/g;

test("no wikilink in content/ has a bracket in its target", () => {
  const broken: string[] = [];
  for (const file of markdownFiles(CONTENT)) {
    const text = readFileSync(file, "utf8");
    for (const m of text.matchAll(anyWikilink)) {
      const link = m[0];
      if (!/[[\]]/.test(link.slice(2, -2))) continue;
      wikilinkRegex.lastIndex = 0;
      const parsed = wikilinkRegex.exec(link);
      if (!parsed || parsed[0] !== link) {
        broken.push(`${path.relative(CONTENT, file)}: ${link}`);
      }
    }
  }
  assert.deepEqual(broken, []);
});

test("a bracketed target does not parse, which is what the scan catches", () => {
  const link =
    "[[Zha26 - Elliptic Curve Discrete Logarithms in L[1-2] Time|Zha26]]";
  wikilinkRegex.lastIndex = 0;
  const parsed = wikilinkRegex.exec(link);
  assert.notEqual(parsed?.[0], link);
});

test("the copy of the parser's regex matches ofm.ts", () => {
  const ofm = readFileSync(OFM, "utf8").replace(/\s+/g, "");
  assert.ok(ofm.includes(WIKILINK_SOURCE.replace(/\s+/g, "")));
});
