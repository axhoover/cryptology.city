import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { unified } from "unified";
import remarkParse from "remark-parse";
import { Root, Paragraph } from "mdast";
import { toString } from "mdast-util-to-string";
import { VFile } from "vfile";
import {
  FormalLinks,
  FormalStatus,
  formalEntries,
  formalLabel,
  formalPart,
  prove2meUrl,
} from "./formalLinks";
import { relationMetaParts } from "./relationMeta";
import { BuildCtx } from "../../util/ctx";

const T = "a2116c31-7349-5f74-89c9-f88fabe7590a";
const T2 = "60f917de-51ec-5fd6-8915-5ed737628c52";
const D = "4efe456f-28d7-5667-904a-5b7c9494f104";
const status: FormalStatus = new Map([
  [T, { kind: "theorem", status: "Proved" }],
  [T2, { kind: "theorem", status: "Open" }],
  [D, { kind: "definition" }],
]);

test("label: status lower-cased, part marked, bare when unknown", () => {
  const [e] = formalEntries({
    formal: [{ theorem: "A.b", prove2me: T, covers: "statement" }],
  });
  assert.strictEqual(formalLabel(e, status), "Lean: proved");
  assert.strictEqual(
    formalLabel({ ...e, covers: "part" }, status),
    "Lean: part, proved",
  );
  assert.strictEqual(formalLabel(e, new Map()), "Lean");
  assert.strictEqual(
    formalLabel({ ...e, covers: "part" }, new Map()),
    "Lean: part",
  );
  assert.strictEqual(
    formalLabel({ kind: "definition", lean: "X", prove2me: D }, status),
    "Formal definition",
  );
});

test("reduction line: first entry linked, further theorems counted", () => {
  const fm = {
    type: "reduction",
    class: "fully-black-box",
    model: "rom",
    source: ["[[PS96 - Security Proofs for Signature Schemes|PS96]]"],
    "security-loss": "factor $q_H$",
    formal: [
      {
        theorem: "CryptologyCity.schnorr_rom_security",
        prove2me: T,
        covers: "statement",
      },
      { theorem: "CryptologyCity.schnorr_sim_bound", prove2me: T2 },
      { definition: "CryptologyCity_SchnorrROM", prove2me: D },
    ],
  };
  assert.strictEqual(
    formalPart(fm, status),
    `[Lean: proved](<${prove2meUrl(T)}> "CryptologyCity.schnorr_rom_security on prove2.me, +1 milestone")`,
  );
  const parts = relationMetaParts(fm, new Map(), {}, status);
  // After the sources, before the security loss.
  assert.strictEqual(parts.at(-2), formalPart(fm, status));
  assert.match(parts.at(-1)!, /^security loss/);
  assert.strictEqual(formalPart({ type: "reduction" }, status), "");
});

test("object page: a line under the H1 and under the variant's heading", async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "formal-links-"));
  fs.mkdirSync(path.join(dir, "content"));
  fs.mkdirSync(path.join(dir, ".formal"));
  fs.writeFileSync(
    path.join(dir, ".formal", "status.json"),
    JSON.stringify({ version: 1, items: Object.fromEntries(status) }),
  );
  const ctx = {
    argv: { directory: path.join(dir, "content") },
  } as unknown as BuildCtx;
  const src = [
    "# Digital signature",
    "",
    "Intro.",
    "",
    "## Schnorr signatures",
    "",
    "Body.",
    "",
    "## Schnorr signatures",
    "",
    "A second heading with the same text slugs to schnorr-signatures-1.",
  ].join("\n");
  const file = new VFile(src);
  file.data.frontmatter = {
    title: "Digital signature",
    type: "primitive",
    variants: {
      "schnorr-signature": "#schnorr-signatures",
      second: { anchor: "#schnorr-signatures-1" },
    },
    formal: [
      {
        definition: "CryptologyCity_SchnorrROM",
        prove2me: D,
        variant: "schnorr-signature",
      },
      {
        theorem: "CryptologyCity.schnorr_sim_bound",
        prove2me: T2,
        variant: "second",
      },
      { theorem: "CryptologyCity.schnorr_rom_security", prove2me: T },
    ],
  } as never;
  const processor = unified()
    .use(remarkParse)
    .use(FormalLinks().markdownPlugins!(ctx));
  const tree = (await processor.run(processor.parse(file), file)) as Root;
  const texts = tree.children.map((n) => toString(n));
  assert.deepStrictEqual(texts, [
    "Digital signature",
    "Lean: proved",
    "Intro.",
    "Schnorr signatures",
    "Formal definition: CryptologyCity_SchnorrROM",
    "Body.",
    "Schnorr signatures",
    "Lean: open",
    "A second heading with the same text slugs to schnorr-signatures-1.",
  ]);
  const line = tree.children[4] as Paragraph;
  assert.deepStrictEqual(line.data?.hProperties?.className, [
    "relation-meta",
    "no-description",
  ]);
  const a = line.children[1];
  assert.strictEqual(a.type, "link");
  assert.strictEqual(a.type === "link" && a.url, prove2meUrl(D));
  fs.rmSync(dir, { recursive: true, force: true });
});

test("reduction and barrier pages are left to RelationMeta", async () => {
  const ctx = { argv: { directory: "/nonexistent" } } as unknown as BuildCtx;
  const file = new VFile("# T\n\n## Statement\n\nS.");
  file.data.frontmatter = {
    title: "T",
    type: "reduction",
    formal: [{ theorem: "A.b", prove2me: T, covers: "part" }],
  } as never;
  const processor = unified()
    .use(remarkParse)
    .use(FormalLinks().markdownPlugins!(ctx));
  const tree = (await processor.run(processor.parse(file), file)) as Root;
  assert.strictEqual(tree.children.length, 3);
});
