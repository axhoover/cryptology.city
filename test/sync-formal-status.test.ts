import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { AddressInfo } from "node:net";

// scripts/sync-formal-status.mjs against a mock prove2.me API.

const SCRIPT = path.resolve(
  import.meta.dirname,
  "..",
  "scripts",
  "sync-formal-status.mjs",
);
const BINDING = "8a5fb4e1-9c4e-49dc-ae26-9d4970d513bd";
const HIDING = "4dc35beb-9fb3-4ff3-8fe9-7330f69637c1";
const DEF = "a1be51c2-146b-4890-a821-656403929a2e";

// What prove2.me holds: id -> record, as GET /theorems/:id and
// GET /definitions/:id return it (bare objects, checked against the live API).
const API: Record<string, Record<string, unknown>> = {
  [BINDING]: {
    theorem_name: "CryptologyCity.pedersen_binding",
    status: "Proved",
  },
  [HIDING]: { theorem_name: "CryptologyCity.pedersen_hiding", status: "Open" },
  [DEF]: {
    definition_name: "CryptologyCity_DLogCommitments",
    // The real record carries the Lean source in `definition`.
    definition: "noncomputable def pedersen ...",
  },
};

async function withServer<T>(fn: (url: string) => Promise<T>): Promise<T> {
  const server = http.createServer((req, res) => {
    const m = /^\/(theorems|definitions)\/([0-9a-f-]+)$/.exec(req.url ?? "");
    let body: unknown = null;
    if (req.method === "POST" && req.url === "/agent/refresh")
      body = { access_token: "t" };
    else if (m && req.headers.authorization === "Bearer t" && API[m[2]])
      body = {
        [`${m[1] === "theorems" ? "theorem" : "definition"}_id`]: m[2],
        ...API[m[2]],
      };
    res.writeHead(body ? 200 : 404, { "Content-Type": "application/json" });
    res.end(JSON.stringify(body ?? { error: "not found" }));
  });
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  try {
    const { port } = server.address() as AddressInfo;
    return await fn(`http://127.0.0.1:${port}`);
  } finally {
    server.close();
  }
}

function site(entries: string[]): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "formal-sync-"));
  fs.mkdirSync(path.join(dir, "content", "Reductions"), { recursive: true });
  fs.mkdirSync(path.join(dir, ".formal"));
  fs.writeFileSync(
    path.join(dir, "content", "Reductions", "ped.md"),
    ["---", "type: reduction", "formal:", ...entries, "---", "", "# P"].join(
      "\n",
    ),
  );
  return dir;
}

const run = (root: string, api: string) =>
  new Promise<{ code: number | null; out: string }>((resolve) => {
    const p = spawn(process.execPath, [SCRIPT, "--root", root], {
      env: {
        ...process.env,
        PROVE2ME_API: api,
        PROVE2ME_API_KEY: "k",
        PROVE2ME_CREDENTIALS: "",
      },
    });
    let out = "";
    p.stdout.on("data", (d) => (out += d));
    p.stderr.on("data", (d) => (out += d));
    p.on("close", (code) => resolve({ code, out }));
  });

const entry = (kind: string, lean: string, id: string) => [
  `  - ${kind}: ${lean}`,
  `    prove2me: ${id}`,
];
const OLD = '{\n  "version": 1,\n  "items": {}\n}\n';

test("writes each item's kind, name and status, sorted", async () => {
  const root = site([
    ...entry("theorem", "CryptologyCity.pedersen_binding", BINDING),
    ...entry("theorem", "CryptologyCity.pedersen_hiding", HIDING),
    ...entry("definition", "CryptologyCity_DLogCommitments", DEF),
  ]);
  const { code, out } = await withServer((api) => run(root, api));
  assert.strictEqual(code, 0, out);
  const snap = JSON.parse(
    fs.readFileSync(path.join(root, ".formal", "status.json"), "utf8"),
  );
  assert.deepStrictEqual(snap, {
    version: 1,
    items: {
      [HIDING]: {
        kind: "theorem",
        lean: "CryptologyCity.pedersen_hiding",
        status: "Open",
      },
      [BINDING]: {
        kind: "theorem",
        lean: "CryptologyCity.pedersen_binding",
        status: "Proved",
      },
      [DEF]: { kind: "definition", lean: "CryptologyCity_DLogCommitments" },
    },
  });
  assert.deepStrictEqual(
    Object.keys(snap.items),
    [HIDING, BINDING, DEF].sort(),
  );
  fs.rmSync(root, { recursive: true, force: true });
});

test("swapped ids: refresh fails and leaves the snapshot byte-identical", async () => {
  const root = site([
    ...entry("theorem", "CryptologyCity.pedersen_binding", HIDING),
    ...entry("theorem", "CryptologyCity.pedersen_hiding", BINDING),
  ]);
  const file = path.join(root, ".formal", "status.json");
  fs.writeFileSync(file, OLD);
  const { code, out } = await withServer((api) => run(root, api));
  assert.strictEqual(code, 1);
  assert.match(out, /pages list this id as CryptologyCity\.pedersen_/);
  assert.strictEqual(fs.readFileSync(file, "utf8"), OLD);
  fs.rmSync(root, { recursive: true, force: true });
});

test("one id declared as two items: refresh fails before any lookup", async () => {
  const root = site([
    ...entry("theorem", "CryptologyCity.pedersen_binding", BINDING),
    ...entry("theorem", "CryptologyCity.pedersen_hiding", BINDING),
  ]);
  const file = path.join(root, ".formal", "status.json");
  fs.writeFileSync(file, OLD);
  const { code, out } = await withServer((api) => run(root, api));
  assert.strictEqual(code, 1);
  assert.match(out, /one id names one prove2\.me item/);
  assert.strictEqual(fs.readFileSync(file, "utf8"), OLD);
  fs.rmSync(root, { recursive: true, force: true });
});
