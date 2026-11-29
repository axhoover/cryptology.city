// Links from wiki pages to their machine-checked formalizations on prove2.me.
//
// A page lists its formal counterparts in the frontmatter `formal`, one entry
// per prove2.me item, the item the page's Statement is about first:
//
//   formal:
//     - theorem: CryptologyCity.schnorr_rom_security
//       prove2me: a2116c31-7349-5f74-89c9-f88fabe7590a
//       covers: statement
//     - theorem: CryptologyCity.schnorr_sim_bound
//       prove2me: 60f917de-51ec-5fd6-8915-5ed737628c52
//       covers: part
//
// Each entry names exactly one Lean `theorem` or `definition` and its
// prove2.me item id. On a reduction page the first entry also says whether the
// listed items together formalize the whole Statement (`covers: statement`) or
// only a part of it (`covers: part`), and so does the first entry of a barrier
// page; the site shows that entry, so the reader
// is never told a page is formalized when only special soundness is. An entry
// on an object page may name one of the page's `variants`, and then belongs to
// that section rather than to the page.
//
// The status of each item (Open, Proved, Disproved) is not frontmatter: it
// changes on prove2.me, so scripts/sync-formal-status.mjs records it in
// STATUS_FILE, and the site reads it from there (schema/README.md
// § Formalizations). Shared by scripts/lint.mjs, scripts/generate-relations.mjs,
// scripts/sync-formal-status.mjs and the tests.

/** Where the status snapshot lives, relative to the repository root. */
export const STATUS_FILE = ".formal/status.json";

/** A prove2.me item id: a lower-case UUID. */
export const PROVE2ME_ID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** A Lean declaration name: dot-separated identifiers. */
export const LEAN_NAME =
  /^[A-Za-z_][A-Za-z0-9_']*(\.[A-Za-z_][A-Za-z0-9_']*)*$/;

export const COVERS = ["statement", "part"];
export const THEOREM_STATUSES = ["Open", "Proved", "Disproved"];
const ENTRY_KEYS = new Set([
  "theorem",
  "definition",
  "prove2me",
  "covers",
  "variant",
]);

/** The public prove2.me page of an item; definitions share the route. */
export const prove2meUrl = (id) => `https://prove2.me/theorems/${id}`;

const EXAMPLE = `formal:
  - theorem: CryptologyCity.ddh_to_cdh
    prove2me: b85705f5-4ec3-4475-98ec-040c7793b928
    covers: statement`;

/**
 * Problems with a page's `formal` list, as messages. Which page types may
 * carry `formal` at all (reductions, barriers and object pages) is the
 * caller's check.
 */
export function formalProblems(fm) {
  if (!fm || fm.formal === undefined) return [];
  const list = fm.formal;
  if (!Array.isArray(list) || list.length === 0)
    return [
      `formal must be a non-empty YAML list of prove2.me items, e.g.\n${EXAMPLE}\nOmit the key when the page has no formalization.`,
    ];
  const out = [];
  const seen = new Set();
  const variants =
    fm.variants && typeof fm.variants === "object" ? fm.variants : {};
  list.forEach((e, i) => {
    const at = `formal[${i}]`;
    if (!e || typeof e !== "object" || Array.isArray(e)) {
      out.push(`${at} must be a mapping, e.g.\n${EXAMPLE}`);
      return;
    }
    for (const k of Object.keys(e))
      if (!ENTRY_KEYS.has(k))
        out.push(
          `${at}: unknown key "${k}". An entry takes theorem or definition, prove2me, covers (first entry of a reduction or barrier page only) and, on an object page, variant.`,
        );
    const kinds = ["theorem", "definition"].filter((k) => e[k] !== undefined);
    if (kinds.length !== 1)
      out.push(
        `${at} must name exactly one of theorem (a Lean theorem name, e.g. CryptologyCity.ddh_to_cdh) or definition (a Lean definition file name, e.g. CryptologyCity_DLogGames).`,
      );
    for (const k of kinds)
      if (typeof e[k] !== "string" || !LEAN_NAME.test(e[k]))
        out.push(
          `${at}.${k} must be a Lean name (dot-separated identifiers), got ${JSON.stringify(e[k])}.`,
        );
    if (typeof e.prove2me !== "string" || !PROVE2ME_ID.test(e.prove2me))
      out.push(
        `${at}.prove2me must be the item's prove2.me id, a lower-case UUID as in https://prove2.me/theorems/<id>; got ${JSON.stringify(e.prove2me)}.`,
      );
    else {
      const key = `${e.prove2me} ${e.variant ?? ""}`;
      if (seen.has(key))
        out.push(
          `${at}.prove2me ${e.prove2me} is listed twice${e.variant ? ` for variant ${e.variant}` : ""} on this page.`,
        );
      seen.add(key);
    }
    const relation = fm.type === "reduction" || fm.type === "barrier";
    if (relation && i === 0) {
      if (!COVERS.includes(e.covers))
        out.push(
          `${at}.covers must be "statement" (the listed items together formalize the page's whole Statement) or "part" (they formalize a part of it, e.g. special soundness of a protocol whose Statement claims active security); got ${JSON.stringify(e.covers)}.`,
        );
    } else if (e.covers !== undefined)
      out.push(
        `${at}.covers belongs only on the first entry of a reduction or barrier page, where it says how much of the Statement the listed items formalize together. Remove it here.`,
      );
    if (e.variant !== undefined) {
      if (relation)
        out.push(
          `${at}.variant applies only to object pages. A ${fm.type} page's entries all belong to its Statement.`,
        );
      else if (
        typeof e.variant !== "string" ||
        !Object.hasOwn(variants, e.variant)
      )
        out.push(
          `${at}.variant "${e.variant}" is not one of this page's variants (${Object.keys(variants).join(", ") || "none declared"}).`,
        );
    }
  });
  return out;
}

/**
 * A page's entries, normalised: { kind, lean, prove2me, covers?, variant? }.
 * Malformed entries are skipped (the lint reports them).
 */
export function formalEntries(fm) {
  if (!Array.isArray(fm?.formal)) return [];
  const out = [];
  for (const e of fm.formal) {
    if (!e || typeof e !== "object") continue;
    const kind =
      typeof e.theorem === "string"
        ? "theorem"
        : typeof e.definition === "string"
          ? "definition"
          : null;
    if (!kind || typeof e.prove2me !== "string") continue;
    out.push({
      kind,
      lean: e[kind],
      prove2me: e.prove2me,
      ...(typeof e.covers === "string" ? { covers: e.covers } : {}),
      ...(typeof e.variant === "string" ? { variant: e.variant } : {}),
    });
  }
  return out;
}

/** An entry as relations.json carries it (docs/relations-json.md). */
export const formalRecord = (e) => ({
  kind: e.kind,
  lean: e.lean,
  prove2me: e.prove2me,
  ...(e.covers ? { covers: e.covers } : {}),
});
