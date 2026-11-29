import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";
// @ts-ignore — plain ESM script; importing it does not run the planner
import { capScopes } from "../.orchestrator/decide.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");

test("file-list scopes are capped, and the reason says by how much", () => {
  const files = Array.from({ length: 5 }, (_, i) => `content/p${i}.md`);
  const plan = capScopes(
    {
      bots: {
        editor: { run: true, scope: files, reason: "5 changed" },
        skeptical_checker: { run: true, scope: files.slice(0, 2), reason: "2" },
        refactor_simplifier: { run: false, scope: "oldest-pages", reason: "" },
        todo_triage: { run: true, scope: 7, reason: "" },
      },
    },
    3,
  );
  assert.deepStrictEqual(plan.bots.editor.scope, files.slice(0, 3));
  assert.strictEqual(plan.bots.editor.scope_total, 5);
  assert.strictEqual(plan.bots.editor.reason, "5 changed (capped at 3 of 5)");
  assert.deepStrictEqual(plan.bots.skeptical_checker.scope, files.slice(0, 2));
  assert.strictEqual(plan.bots.skeptical_checker.scope_total, undefined);
  assert.strictEqual(plan.bots.refactor_simplifier.scope, "oldest-pages");
  assert.strictEqual(plan.bots.todo_triage.scope, 7);
});

test("every Claude bot job has a turn limit and a timeout", () => {
  const src = fs.readFileSync(
    path.join(ROOT, ".github/workflows/weekly-orchestrator.yml"),
    "utf8",
  );
  const jobs = src.split(/\n  (?=[a-z_]+:\n)/).slice(1);
  const bots = jobs.filter((j) => j.includes("anthropics/claude-code-action"));
  assert.strictEqual(bots.length, 5);
  for (const j of bots) {
    const name = j.split(":")[0];
    assert.match(j, /timeout-minutes: \d+/, name);
    assert.match(j, /--max-turns \d+/, name);
  }
  assert.ok(!src.includes("sync-formal-status"), "status refresh moved out");
});
