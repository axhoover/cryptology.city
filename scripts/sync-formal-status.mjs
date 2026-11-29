#!/usr/bin/env node
// Records the prove2.me status of every item a page links in its `formal`
// frontmatter (scripts/formal.mjs) in .formal/status.json, which the site
// reads; nothing is fetched at build time.
//
//   node scripts/sync-formal-status.mjs          fetch and rewrite the snapshot
//   node scripts/sync-formal-status.mjs --dry    fetch and print what would change
//
// The prove2.me API answers only authenticated requests. The key comes from
// PROVE2ME_API_KEY, or from PROVE2ME_CREDENTIALS (JSON with an "api_key"
// field, as the prove2me-at-weekly-reset environment holds it). It is
// exchanged for a short-lived access token and never written anywhere.
//
// The snapshot has no timestamp and its items are sorted by id, so an
// unchanged status gives a byte-identical file and a diff always means a
// status changed. Items no page links any more are dropped. Any failed lookup
// aborts the run without writing, so a partial snapshot is never committed.

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { formalEntries, STATUS_FILE, THEOREM_STATUSES } from "./formal.mjs";
const require = createRequire(import.meta.url);
const matter = require("gray-matter");

const ROOT = path.resolve(
  path.dirname(new URL(import.meta.url).pathname),
  "..",
);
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

// id -> kind, from every page's entries.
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
    if (prev && prev !== e.kind) {
      console.error(
        `${e.prove2me} is listed as both a theorem and a definition; fix the pages first (npm run lint).`,
      );
      process.exit(1);
    }
    wanted.set(e.prove2me, e.kind);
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

// The record may come bare or wrapped ({ theorem: {...} }, { data: {...} }).
const unwrap = (j, key) => j?.[key] ?? j?.data ?? j;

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
    const kind = wanted.get(id);
    if (kind === "theorem") {
      const t = unwrap(
        await call("GET", `/theorems/${id}`, { token }),
        "theorem",
      );
      if (!THEOREM_STATUSES.includes(t?.status))
        throw new Error(
          `GET /theorems/${id}: unexpected status ${JSON.stringify(t?.status)} (expected one of ${THEOREM_STATUSES.join(", ")})`,
        );
      items[id] = { kind, status: t.status };
    } else {
      // Definitions have no status; the lookup confirms the item exists.
      unwrap(await call("GET", `/definitions/${id}`, { token }), "definition");
      items[id] = { kind };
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
