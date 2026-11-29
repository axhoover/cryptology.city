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
  entryStatus,
  formalEntries,
  formalLabel,
  jointStatus,
  formalPart,
  prove2meUrl,
} from "./formalLinks";
import { relationMetaParts } from "./relationMeta";
import { BuildCtx } from "../../util/ctx";

const T = "a2116c31-7349-5f74-89c9-f88fabe7590a";
const T2 = "60f917de-51ec-5fd6-8915-5ed737628c52";
const D = "4efe456f-28d7-5667-904a-5b7c9494f104";
const ROM = "CryptologyCity.schnorr_rom_security";
const SIM = "CryptologyCity.schnorr_sim_bound";
const DEF = "CryptologyCity_SchnorrROM";
const status: FormalStatus = new Map([
  [T, { kind: "theorem", lean: ROM, status: "Proved" }],
  [T2, { kind: "theorem", lean: SIM, status: "Open" }],
  [D, { kind: "definition", lean: DEF }],
]);
const with2 = (s2: string) =>
  new Map([
    ...status,
    [T2, { kind: "theorem" as const, lean: SIM, status: s2 }],
  ]);

test("label: status as given, part marked, bare when unknown", () => {
  const [e] = formalEntries({
    formal: [{ theorem: ROM, prove2me: T, covers: "statement" }],
  });
  assert.strictEqual(formalLabel(e, "proved"), "Lean: proved");
  assert.strictEqual(
    formalLabel({ ...e, covers: "part" }, "proved"),
    "Lean: part, proved",
  );
  assert.strictEqual(formalLabel(e), "Lean");
  assert.strictEqual(formalLabel({ ...e, covers: "part" }), "Lean: part");
  assert.strictEqual(
    formalLabel({ kind: "definition", lean: DEF, prove2me: D }, "proved"),
    "Formal definition",
  );
});

test("entry status: only for the declaration the page names", () => {
  const [e] = formalEntries({ formal: [{ theorem: ROM, prove2me: T }] });
  assert.strictEqual(entryStatus(e, status), "Proved");
  // A valid id whose snapshot record is another theorem certifies nothing.
  assert.strictEqual(entryStatus({ ...e, lean: SIM }, status), undefined);
  assert.strictEqual(
    entryStatus({ ...e, kind: "definition" }, status),
    undefined,
  );
  assert.strictEqual(entryStatus(e, new Map()), undefined);
});

test("joint status: proved only when every theorem is", () => {
  const entries = formalEntries({
    formal: [
      { theorem: ROM, prove2me: T, covers: "statement" },
      { theorem: SIM, prove2me: T2 },
      { definition: DEF, prove2me: D }, // no status; ignored
    ],
  });
  assert.strictEqual(jointStatus(entries, with2("Proved")), "proved");
  assert.strictEqual(jointStatus(entries, with2("Open")), "open");
  assert.strictEqual(jointStatus(entries, with2("Disproved")), "disproved");
  const missing = new Map(status);
  missing.delete(T2);
  assert.strictEqual(jointStatus(entries, missing), undefined);
  // The milestones proved but the goal Open: never "proved".
  const goalOpen = new Map([
    ...with2("Proved"),
    [T, { kind: "theorem" as const, lean: ROM, status: "Open" }],
  ]);
  assert.strictEqual(jointStatus(entries, goalOpen), "open");
  assert.strictEqual(jointStatus(entries.slice(2), status), undefined);
});

test("reduction line: first entry linked, joint status, theorems counted", () => {
  const fm = {
    type: "reduction",
    class: "fully-black-box",
    model: "rom",
    source: ["[[PS96 - Security Proofs for Signature Schemes|PS96]]"],
    "security-loss": "factor $q_H$",
    formal: [
      { theorem: ROM, prove2me: T, covers: "statement" },
      { theorem: SIM, prove2me: T2 },
      { definition: DEF, prove2me: D },
    ],
  };
  const link = (label: string) =>
    `[${label}](<${prove2meUrl(T)}> "${ROM} on prove2.me, +1 milestone")`;
  // The goal is Proved, the milestone Open: the page is not "proved".
  assert.strictEqual(formalPart(fm, status), link("Lean: open"));
  assert.strictEqual(formalPart(fm, with2("Proved")), link("Lean: proved"));
  assert.strictEqual(formalPart(fm, new Map()), link("Lean"));
  const parts = relationMetaParts(fm, new Map(), {}, status);
  // After the sources, before the security loss.
  assert.strictEqual(parts.at(-2), formalPart(fm, status));
  assert.match(parts.at(-1)!, /^security loss/);
  assert.strictEqual(formalPart({ type: "reduction" }, status), "");
  // A barrier's line ends with the link, after its sources.
  const barrier = {
    type: "barrier",
    strength: "unconditional",
    source: [
      "[[GO96 - Software Protection and Simulation on Oblivious RAMs|GO96]]",
    ],
    formal: [{ theorem: ROM, prove2me: T, covers: "part" }],
  };
  const bparts = relationMetaParts(barrier, new Map(), {}, status);
  assert.strictEqual(bparts.at(-1), formalPart(barrier, status));
  assert.match(bparts.at(-1)!, /^\[Lean: part, proved\]/);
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
      { definition: DEF, prove2me: D, variant: "schnorr-signature" },
      {
        theorem: SIM,
        prove2me: T2,
        variant: "second",
      },
      { theorem: ROM, prove2me: T },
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
