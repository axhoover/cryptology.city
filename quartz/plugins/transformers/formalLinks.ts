import fs from "node:fs";
import path from "node:path";
import { Root, Paragraph, PhrasingContent, Heading } from "mdast";
import { toString } from "mdast-util-to-string";
import GithubSlugger from "github-slugger";
import { QuartzTransformerPlugin } from "../types";
import { NO_DESCRIPTION_CLASS } from "./description";

// Links from a page to its machine-checked formalizations on prove2.me.
//
// The frontmatter `formal` lists prove2.me items (validated by
// scripts/formal.mjs, which this file mirrors in TypeScript); their status
// comes from the snapshot .formal/status.json that
// scripts/sync-formal-status.mjs writes. Nothing is fetched at build time.
//
// A reduction page shows its first entry as one part of the metadata line
// under the H1, built by RelationMeta with `formalPart` below:
//
//   Implication · fully black-box reduction · random oracle model · PS96 · Lean: proved
//
// An object page gets a line of the same style (class `relation-meta`) under
// its H1 for the entries on the page, and under a variant's heading for the
// entries that name that variant:
//
//   ## Schnorr signatures
//   Formal definition: CryptologyCity_SchnorrROM
//
// The links are external, so CrawlLinks adds its external-link icon.

export const FORMAL_META_CLASS = "relation-meta";

export type FormalKind = "theorem" | "definition";

export interface FormalEntry {
  kind: FormalKind;
  lean: string;
  prove2me: string;
  covers?: "statement" | "part";
  variant?: string;
}

/** Snapshot entries by prove2.me id: { kind, lean, status? }. */
export type FormalStatus = Map<
  string,
  { kind: FormalKind; lean?: string; status?: string }
>;

export const prove2meUrl = (id: string) => `https://prove2.me/theorems/${id}`;

const PROVE2ME_ID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** A page's well-formed entries, in order; anything else is skipped. */
export function formalEntries(fm: Record<string, unknown> | undefined) {
  const list = fm?.formal;
  if (!Array.isArray(list)) return [];
  const out: FormalEntry[] = [];
  for (const e of list) {
    if (!e || typeof e !== "object") continue;
    const r = e as Record<string, unknown>;
    const kind: FormalKind | null =
      typeof r.theorem === "string"
        ? "theorem"
        : typeof r.definition === "string"
          ? "definition"
          : null;
    if (
      !kind ||
      typeof r.prove2me !== "string" ||
      !PROVE2ME_ID.test(r.prove2me)
    )
      continue;
    out.push({
      kind,
      lean: r[kind] as string,
      prove2me: r.prove2me,
      ...(r.covers === "statement" || r.covers === "part"
        ? { covers: r.covers }
        : {}),
      ...(typeof r.variant === "string" ? { variant: r.variant } : {}),
    });
  }
  return out;
}

// Read once per build process, and again when the file changes (`--serve`).
let cached: { file: string; mtime: number; status: FormalStatus } | null = null;

export function loadFormalStatus(file: string): FormalStatus {
  let mtime = -1;
  try {
    mtime = fs.statSync(file).mtimeMs;
  } catch {}
  if (cached?.file === file && cached.mtime === mtime) return cached.status;
  const status: FormalStatus = new Map();
  try {
    const items = JSON.parse(fs.readFileSync(file, "utf8")).items ?? {};
    for (const [id, v] of Object.entries(items)) {
      const r = v as Record<string, unknown>;
      if (r?.kind !== "theorem" && r?.kind !== "definition") continue;
      status.set(id, {
        kind: r.kind,
        ...(typeof r.lean === "string" ? { lean: r.lean } : {}),
        ...(typeof r.status === "string" ? { status: r.status } : {}),
      });
    }
  } catch {}
  cached = { file, mtime, status };
  return status;
}

/**
 * An entry's prove2.me status ("Proved", "Open", "Disproved"), or undefined
 * when the snapshot has none for it. A snapshot record for the same id but a
 * different kind or Lean name does not count: the status shown must be the
 * status of the declaration the page names.
 */
export function entryStatus(
  e: FormalEntry,
  status: FormalStatus,
): string | undefined {
  const s = status.get(e.prove2me);
  if (!s || s.kind !== e.kind || s.lean !== e.lean) return undefined;
  return s.status;
}

/**
 * The status of several theorems together, lower-cased: "proved" only when
 * every one is Proved; "disproved" when any is Disproved, else "open" when any
 * is Open; undefined when any has no known status, or there are none.
 */
export function jointStatus(
  entries: FormalEntry[],
  status: FormalStatus,
): string | undefined {
  const theorems = entries.filter((e) => e.kind === "theorem");
  if (!theorems.length) return undefined;
  const all = theorems.map((e) => entryStatus(e, status));
  if (all.some((x) => x === undefined)) return undefined;
  if (all.includes("Disproved")) return "disproved";
  if (all.includes("Open")) return "open";
  return all.every((x) => x === "Proved") ? "proved" : undefined;
}

/**
 * The visible text of a link: "Lean: part, proved". `covers: part` (first
 * entry of a reduction or barrier page) adds "part"; `joint` is the status to show.
 */
export function formalLabel(e: FormalEntry, joint?: string): string {
  if (e.kind === "definition") return "Formal definition";
  const qualifiers = [e.covers === "part" ? "part" : "", joint ?? ""].filter(
    Boolean,
  );
  return qualifiers.length ? `Lean: ${qualifiers.join(", ")}` : "Lean";
}

/** The link's tooltip: the Lean name, and how many more items the page has. */
export function formalTitle(e: FormalEntry, more: number): string {
  const rest = more > 0 ? `, +${more} milestone${more > 1 ? "s" : ""}` : "";
  return `${e.lean} on prove2.me${rest}`;
}

/**
 * The part of a reduction or barrier page's metadata line: a markdown link to the first
 * entry, titled with its Lean name and the number of further theorems. The
 * status is the joint status of every theorem the page lists, since `covers`
 * describes what they prove together: one open or unknown milestone keeps the
 * line from reading "proved". Empty when the page lists none.
 */
export function formalPart(
  fm: Record<string, unknown>,
  status: FormalStatus,
): string {
  const entries = formalEntries(fm);
  const first = entries[0];
  if (!first) return "";
  const more = entries.slice(1).filter((e) => e.kind === "theorem").length;
  const joint = jointStatus(entries, status);
  return `[${formalLabel(first, joint)}](<${prove2meUrl(first.prove2me)}> "${formalTitle(first, more)}")`;
}

// ------------------------------------------------------- object pages ----

const SEPARATOR = " · ";

function link(url: string, title: string, text: string): PhrasingContent {
  return {
    type: "link",
    url,
    title,
    children: [{ type: "text", value: text }],
  };
}

/**
 * The paragraph listing `entries` on an object page: "Formal definition:
 * <Lean name>" per definition, "Lean: proved" per theorem (Lean name in the
 * tooltip), joined like the metadata line.
 */
export function formalParagraph(
  entries: FormalEntry[],
  status: FormalStatus,
): Paragraph {
  const children: PhrasingContent[] = [];
  entries.forEach((e, i) => {
    if (i > 0) children.push({ type: "text", value: SEPARATOR });
    const url = prove2meUrl(e.prove2me);
    if (e.kind === "definition") {
      children.push({ type: "text", value: "Formal definition: " });
      children.push(link(url, `${e.lean} on prove2.me`, e.lean));
    } else {
      const s = entryStatus(e, status)?.toLowerCase();
      children.push(link(url, formalTitle(e, 0), formalLabel(e, s)));
    }
  });
  return {
    type: "paragraph",
    children,
    data: {
      hProperties: { className: [FORMAL_META_CLASS, NO_DESCRIPTION_CLASS] },
    },
  };
}

export interface Options {
  /** Path to the status snapshot, relative to the content directory. */
  statusJson: string;
}

const defaultOptions: Options = { statusJson: "../.formal/status.json" };

const variantAnchor = (v: unknown) =>
  typeof v === "string"
    ? v
    : v && typeof v === "object"
      ? (v as Record<string, unknown>).anchor
      : undefined;

/**
 * Inserts the formalization lines on object pages. Reduction and barrier pages
 * carry them in RelationMeta's line instead.
 */
export const FormalLinks: QuartzTransformerPlugin<Partial<Options>> = (
  userOpts,
) => {
  const opts = { ...defaultOptions, ...userOpts };
  return {
    name: "FormalLinks",
    markdownPlugins(ctx) {
      return [
        () => (tree: Root, file) => {
          const fm = file.data.frontmatter as
            | Record<string, unknown>
            | undefined;
          if (!fm || fm.type === "reduction" || fm.type === "barrier") return;
          const entries = formalEntries(fm);
          if (!entries.length) return;
          const status = loadFormalStatus(
            path.resolve(ctx.argv.directory, opts.statusJson),
          );
          // Variant id -> heading id it points at (without the "#").
          const variants = (fm.variants ?? {}) as Record<string, unknown>;
          const anchorOf = new Map<string, string>();
          for (const [vid, v] of Object.entries(variants)) {
            const a = variantAnchor(v);
            if (typeof a === "string") anchorOf.set(vid, a.replace(/^#/, ""));
          }
          const byHeading = new Map<string, FormalEntry[]>();
          const onPage: FormalEntry[] = [];
          for (const e of entries) {
            const a = e.variant ? anchorOf.get(e.variant) : undefined;
            if (e.variant && a === undefined) continue; // the lint reports it
            if (a === undefined) onPage.push(e);
            else byHeading.set(a, [...(byHeading.get(a) ?? []), e]);
          }
          // Heading ids as rehype-slug assigns them, in document order.
          const slugger = new GithubSlugger();
          const inserts: { at: number; p: Paragraph }[] = [];
          let h1 = -1;
          tree.children.forEach((node, i) => {
            if (node.type !== "heading") return;
            const slug = slugger.slug(toString(node as Heading));
            if (h1 < 0 && (node as Heading).depth === 1) h1 = i;
            const here = byHeading.get(slug);
            if (here) {
              inserts.push({ at: i + 1, p: formalParagraph(here, status) });
              byHeading.delete(slug);
            }
          });
          if (onPage.length)
            inserts.push({
              at: h1 + 1,
              p: formalParagraph(onPage, status),
            });
          inserts
            .sort((a, b) => b.at - a.at)
            .forEach(({ at, p }) => tree.children.splice(at, 0, p));
        },
      ];
    },
  };
};
