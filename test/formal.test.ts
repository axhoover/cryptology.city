import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";
import {
  formalProblems,
  formalEntries,
  formalRecord,
  STATUS_FILE,
  // @ts-ignore — plain ESM helpers shared with scripts/lint.mjs
} from "../scripts/formal.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const ID = "b85705f5-4ec3-4475-98ec-040c7793b928";
const ID2 = "67f60c5b-8624-4006-8c3f-45015894dc41";

const reduction = (formal: unknown) => ({ type: "reduction", formal });

test("a well-formed reduction entry has no problems", () => {
  assert.deepStrictEqual(
    formalProblems(
      reduction([
        { theorem: "CryptologyCity.ddh_to_cdh", prove2me: ID, covers: "part" },
        { theorem: "CryptologyCity.cdh_to_dlog", prove2me: ID2 },
      ]),
    ),
    [],
  );
});

test("covers is required on the first reduction entry and only there", () => {
  const missing = formalProblems(
    reduction([{ theorem: "CryptologyCity.ddh_to_cdh", prove2me: ID }]),
  );
  assert.strictEqual(missing.length, 1);
  assert.match(missing[0], /formal\[0\]\.covers must be/);
  const extra = formalProblems(
    reduction([
      { theorem: "A.b", prove2me: ID, covers: "statement" },
      { theorem: "A.c", prove2me: ID2, covers: "statement" },
    ]),
  );
  assert.strictEqual(extra.length, 1);
  assert.match(extra[0], /formal\[1\]\.covers belongs only on the first entry/);
  const onObject = formalProblems({
    type: "assumption",
    formal: [{ definition: "A_B", prove2me: ID, covers: "statement" }],
  });
  assert.strictEqual(onObject.length, 1);
});

test("malformed entries are reported", () => {
  assert.match(formalProblems(reduction([]))[0], /non-empty YAML list/);
  assert.match(formalProblems(reduction({}))[0], /non-empty YAML list/);
  const both = formalProblems(
    reduction([
      { theorem: "A.b", definition: "C", prove2me: ID, covers: "part" },
    ]),
  );
  assert.ok(both.some((m: string) => /exactly one of theorem/.test(m)));
  const badId = formalProblems(
    reduction([{ theorem: "A.b", prove2me: "not-a-uuid", covers: "part" }]),
  );
  assert.ok(badId.some((m: string) => /lower-case UUID/.test(m)));
  const badName = formalProblems(
    reduction([{ theorem: "A b", prove2me: ID, covers: "part" }]),
  );
  assert.ok(badName.some((m: string) => /must be a Lean name/.test(m)));
  const unknown = formalProblems(
    reduction([{ theorem: "A.b", prove2me: ID, covers: "part", url: "x" }]),
  );
  assert.ok(unknown.some((m: string) => /unknown key "url"/.test(m)));
  const twice = formalProblems(
    reduction([
      { theorem: "A.b", prove2me: ID, covers: "part" },
      { theorem: "A.c", prove2me: ID },
    ]),
  );
  assert.ok(twice.some((m: string) => /listed twice/.test(m)));
});

test("variant: object pages only, and must be one of the page's variants", () => {
  const fm = {
    type: "primitive",
    variants: { "schnorr-signature": "#schnorr-signatures" },
    formal: [
      { definition: "A_B", prove2me: ID, variant: "schnorr-signature" },
      // The same item may serve two sections.
      { definition: "A_B", prove2me: ID },
    ],
  };
  assert.deepStrictEqual(formalProblems(fm), []);
  const wrong = formalProblems({
    ...fm,
    formal: [{ definition: "A_B", prove2me: ID, variant: "eddsa" }],
  });
  assert.match(wrong[0], /not one of this page's variants/);
  const onReduction = formalProblems(
    reduction([{ theorem: "A.b", prove2me: ID, covers: "part", variant: "x" }]),
  );
  assert.ok(onReduction.some((m: string) => /only to object pages/.test(m)));
});

test("a barrier entry takes covers on its first entry and no variant", () => {
  const barrier = (formal: unknown) => ({ type: "barrier", formal });
  assert.deepStrictEqual(
    formalProblems(
      barrier([
        { theorem: "A.lower_bound", prove2me: ID, covers: "statement" },
      ]),
    ),
    [],
  );
  assert.match(
    formalProblems(barrier([{ theorem: "A.b", prove2me: ID }]))[0],
    /formal\[0\]\.covers must be/,
  );
  const withVariant = formalProblems(
    barrier([{ theorem: "A.b", prove2me: ID, covers: "part", variant: "x" }]),
  );
  assert.ok(withVariant.some((m: string) => /only to object pages/.test(m)));
});

test("entries normalise to relations.json records", () => {
  const entries = formalEntries({
    formal: [
      { theorem: "A.b", prove2me: ID, covers: "part" },
      { definition: "C_D", prove2me: ID2, variant: "v" },
      { prove2me: ID }, // malformed: skipped
    ],
  });
  assert.deepStrictEqual(entries, [
    { kind: "theorem", lean: "A.b", prove2me: ID, covers: "part" },
    { kind: "definition", lean: "C_D", prove2me: ID2, variant: "v" },
  ]);
  assert.deepStrictEqual(entries.map(formalRecord), [
    { kind: "theorem", lean: "A.b", prove2me: ID, covers: "part" },
    { kind: "definition", lean: "C_D", prove2me: ID2 },
  ]);
});

test("the committed snapshot is sorted, versioned and well-typed", () => {
  const src = fs.readFileSync(path.join(ROOT, STATUS_FILE), "utf8");
  const json = JSON.parse(src);
  assert.strictEqual(json.version, 1);
  const ids = Object.keys(json.items);
  assert.deepStrictEqual(ids, [...ids].sort());
  for (const [id, v] of Object.entries(json.items) as [string, any][]) {
    assert.match(id, /^[0-9a-f-]{36}$/);
    assert.match(v.lean, /^[A-Za-z_][\w'.]*$/, id);
    if (v.kind === "theorem") {
      assert.ok(["Open", "Proved", "Disproved"].includes(v.status), id);
      assert.deepStrictEqual(Object.keys(v), ["kind", "lean", "status"], id);
    } else assert.deepStrictEqual(Object.keys(v), ["kind", "lean"], id);
  }
  // Byte-stable: the format sync-formal-status.mjs writes.
  assert.strictEqual(src, JSON.stringify(json, null, 2) + "\n");
});
