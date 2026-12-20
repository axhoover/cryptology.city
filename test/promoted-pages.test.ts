import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";
import { slug as slugAnchor } from "github-slugger";

const ROOT = path.resolve(import.meta.dirname, "..");
const read = (page: string) =>
  fs.readFileSync(path.join(ROOT, "content", page), "utf8");

// The section under the heading whose anchor is `anchor`, up to the next
// heading of the same or a higher level.
const section = (text: string, anchor: string) => {
  const lines = text.split("\n");
  const start = lines.findIndex((l) => {
    const m = /^(#{1,6}) (.*)$/.exec(l);
    return m !== null && slugAnchor(m[2]) === anchor;
  });
  if (start < 0) return undefined;
  const level = /^#+/.exec(lines[start])![0].length;
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((l) => {
    const m = /^(#+) /.exec(l);
    return m !== null && m[1].length <= level;
  });
  return (end >= 0 ? rest.slice(0, end) : rest).join("\n");
};

// Sections moved to their own pages keep their old fragment on the parent,
// so published links such as key-exchange#three-party-nike still land on a
// pointer to the new definition.
const kept: [string, string, string][] = [
  [
    "Primitives/key-exchange.md",
    "non-interactive-key-exchange-nike",
    "[[non-interactive-key-exchange|",
  ],
  [
    "Primitives/key-exchange.md",
    "multiparty-non-interactive-key-exchange",
    "[[non-interactive-key-exchange#Multiparty non-interactive key exchange|",
  ],
  [
    "Primitives/key-exchange.md",
    "three-party-nike",
    "[[non-interactive-key-exchange#Three-party NIKE|",
  ],
  [
    "Primitives/trapdoor-permutation.md",
    "lossy-trapdoor-functions",
    "[[lossy-trapdoor-function|",
  ],
  [
    "Primitives/trapdoor-permutation.md",
    "highly-lossy-trapdoor-functions",
    "[[lossy-trapdoor-function#Highly lossy trapdoor functions|",
  ],
  [
    "Primitives/digital-signature.md",
    "aggregate-signatures",
    "[[aggregate-signature|",
  ],
  [
    "Primitives/succinct-argument.md",
    "batch-arguments-for-np",
    "[[batch-argument|",
  ],
];

for (const [page, anchor, link] of kept) {
  test(`${page}#${anchor} still exists and points to the moved definition`, () => {
    const body = section(read(page), anchor);
    assert.ok(body !== undefined, `${page} keeps a heading with id #${anchor}`);
    assert.ok(body.includes(link), `#${anchor} on ${page} links ${link}`);
  });
}

// Each pointer's target section exists on the new page.
const targets: [string, string][] = [
  [
    "Primitives/non-interactive-key-exchange.md",
    "multiparty-non-interactive-key-exchange",
  ],
  ["Primitives/non-interactive-key-exchange.md", "three-party-nike"],
  ["Primitives/lossy-trapdoor-function.md", "highly-lossy-trapdoor-functions"],
];
for (const [page, anchor] of targets) {
  test(`${page} has #${anchor}`, () => {
    assert.ok(section(read(page), anchor) !== undefined);
  });
}
