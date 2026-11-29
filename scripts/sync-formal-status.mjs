#!/usr/bin/env node
// Records the prove2.me status of every item a page links in its `formal`
// frontmatter (scripts/formal.mjs) in .formal/status.json, which the site
// reads; nothing is fetched at build time.
//
//   node scripts/sync-formal-status.mjs          fetch and rewrite the snapshot
//   node scripts/sync-formal-status.mjs --dry    fetch and print what would change
//   --root <dir>   read <dir>/content and write <dir>/.formal (default: the repo)
//
// The prove2.me API answers only authenticated requests. The key comes from
// PROVE2ME_API_KEY, or from PROVE2ME_CREDENTIALS (JSON with an "api_key"
// field, as the prove2me-at-weekly-reset environment holds it). It is
// exchanged for a short-lived access token and never written anywhere.
//
// The snapshot has no timestamp and its items are sorted by id, so an
// unchanged status gives a byte-identical file and a diff always means a
// status changed. Items no page links any more are dropped. Each id must name
// the same declaration on every page, and prove2.me must return that
// declaration's name (theorem_name or definition_name, compared exactly) for
// it: a valid id of a different item never certifies the named one. Any failed
// lookup or mismatch aborts the run without writing, so a partial or wrong
// snapshot is never committed.

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { formalEntries, STATUS_FILE, THEOREM_STATUSES } from "./formal.mjs";
const require = createRequire(import.meta.url);
const matter = require("gray-matter");

const rootArg = process.argv.indexOf("--root");
const ROOT =
  rootArg > 0
    ? path.resolve(process.argv[rootArg + 1])
    : path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CONTENT = path.join(ROOT, "content");
const API = process.env.PROVE2ME_API ?? "https://prove2.me/api/v1";
const DRY = process.argv.includes("--dry");

function walk(dir) {
  const out = [];
  for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) out.push(...walk(p));
    else if (d.name.endsWith(".md")) out.push(p);
  }
  return out;
}

// id -> { kind, lean }, from every page's entries.
const wanted = new Map();
for (const f of walk(CONTENT)) {
  let fm;
  try {
    fm = matter(fs.readFileSync(f, "utf8")).data;
  } catch {
    continue; // the lint reports unparsable frontmatter
  }
  for (const e of formalEntries(fm)) {
    const prev = wanted.get(e.prove2me);
    if (prev && (prev.kind !== e.kind || prev.lean !== e.lean)) {
      console.error(
        `sync-formal-status: ${e.prove2me} is listed as ${prev.kind} ${prev.lean} and as ${e.kind} ${e.lean} (${path.relative(ROOT, f)}); one id names one prove2.me item. ${STATUS_FILE} left unchanged.`,
      );
      process.exit(1);
    }
    wanted.set(e.prove2me, { kind: e.kind, lean: e.lean });
  }
}

function apiKey() {
  if (process.env.PROVE2ME_API_KEY) return process.env.PROVE2ME_API_KEY;
  try {
    const key = JSON.parse(process.env.PROVE2ME_CREDENTIALS ?? "").api_key;
    if (typeof key === "string" && key) return key;
  } catch {}
  console.error(
    "No prove2.me API key: set PROVE2ME_API_KEY, or PROVE2ME_CREDENTIALS to JSON with an api_key field.",
  );
  process.exit(1);
}

async function call(method, route, { token, body } = {}) {
  const res = await fetch(API + route, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${route}: HTTP ${res.status}`);
  return JSON.parse(text);
}

// GET /theorems/:id and GET /definitions/:id return the record as a bare
// object (theorem_name, status, …; definition_name, definition, …). Its
// `definition` field is the Lean source, not a wrapper, so nothing is unwrapped.
const isRecord = (j) =>
  j !== null && typeof j === "object" && !Array.isArray(j);

async function main() {
  let token;
  if (wanted.size) {
    ({ access_token: token } = await call("POST", "/agent/refresh", {
      body: { api_key: apiKey() },
    }));
    if (!token) throw new Error("POST /agent/refresh returned no access_token");
  } else console.log("No page lists a prove2.me item.");

  const items = {};
  for (const id of [...wanted.keys()].sort()) {
    const { kind, lean } = wanted.get(id);
    const route = kind === "theorem" ? `/theorems/${id}` : `/definitions/${id}`;
    const r = await call("GET", route, { token });
    if (!isRecord(r)) throw new Error(`GET ${route} returned no record`);
    const name = r[`${kind}_name`];
    if (name !== lean)
      throw new Error(
        `GET ${route} is ${kind} ${JSON.stringify(name)}, but the pages list this id as ${lean}. Fix the id or the name on the page`,
      );
    if (kind === "theorem") {
      if (!THEOREM_STATUSES.includes(r.status))
        throw new Error(
          `GET ${route}: unexpected status ${JSON.stringify(r.status)} (expected one of ${THEOREM_STATUSES.join(", ")})`,
        );
      items[id] = { kind, lean, status: r.status };
    } else {
      // Definitions have no status; the lookup confirms the item and its name.
      items[id] = { kind, lean };
    }
  }

  const out = JSON.stringify({ version: 1, items }, null, 2) + "\n";
  const file = path.join(ROOT, STATUS_FILE);
  const old = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  if (old === out) {
    console.log(`${STATUS_FILE} is current (${wanted.size} items).`);
    return;
  }
  let before = {};
  try {
    before = JSON.parse(old).items ?? {};
  } catch {}
  for (const id of new Set([...Object.keys(before), ...Object.keys(items)])) {
    const a = before[id]?.status ?? (before[id] ? "-" : "absent");
    const b = items[id]?.status ?? (items[id] ? "-" : "dropped");
    if (a !== b) console.log(`${id}: ${a} -> ${b}`);
  }
  if (DRY) return;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, out);
  console.log(`Wrote ${STATUS_FILE} (${wanted.size} items).`);
}

main().catch((e) => {
  console.error(
    `sync-formal-status: ${e.message}; ${STATUS_FILE} left unchanged.`,
  );
  process.exitCode = 1;
});
