# `relations.json` — the relationship manifest

The machine-readable form of everything the wiki asserts about how cryptographic
objects relate. This is an **interface**: CCwiki renders from it, and the
Lean/EasyCrypt formalization repo joins against it. Treat the field names and
the id namespace as a contract.

|              |                                                                                                                                  |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| Built by     | `node scripts/generate-relations.mjs`                                                                                            |
| Committed at | `.reductions/relations.json`                                                                                                     |
| Served at    | `https://cryptology.city/static/relations.json`                                                                                  |
| Validated by | `node scripts/lint.mjs` (on the source frontmatter) and `node scripts/generate-relations.mjs --check` (that the file is current) |

The manifest is a pure function of `content/` and `schema/`. It carries **no
timestamp and no build id**, so an unchanged wiki produces a byte-identical
file, and a diff always means the content changed. Since `--check` compares
bytes, `.prettierignore` excludes `.reductions/*.json` from `npm run format`
and `npm run check`.

## Stability contract

- **Ids never change while a page states the same theorem.** A page rewritten
  to state a different theorem (reversed direction, different conclusion, or a
  different source theorem) retires its id and takes
  `red-<hypotheses>-to-<conclusion>[-<source>]` (`bar-…` on a barrier);
  refining a node on the same theorem keeps the id. The commit that retires an
  id names it. An object's `id` is independent of its filename, so a page can be
  renamed — or a variant promoted to its own page — without breaking a
  formalization link. Ids are what you join on; `slug` and `page` are
  presentation and may move.
- **`version` is bumped on any breaking change** to field names, types, or
  semantics. Additive fields do not bump it, so consumers must ignore unknown
  keys. A consumer must reject a `version` it does not know.
- **Multi-model edges within version 1.** A reduction proved in several
  idealised models at once lists them all in the additive field `models`; its
  `model` is then `other`, the version-1 value for a model outside the
  vocabulary, which every consumer treats as idealised and which fails closed
  (§ Closure). A reader of `model` alone therefore sees a scoped, non-standard
  edge, never the weaker single-model theorem (PLONK as AGM-only); a reader
  of `models` sees every model.
- Arrays are sorted by `id`, so diffs stay readable.

## Top level

```jsonc
{
  "version": 1,
  "schema": "https://cryptology.city/docs/relations-json",
  "classes": { ... },          // the reduction-class partial order
  "classSentinels": ["unstated"],
  "propositions": { ... },     // complexity claims that are not wiki objects
  "objects": [ ... ],          // nodes
  "reductions": [ ... ],       // hyperedges, except those from an ideal resource
  "barriers": [ ... ],         // statements about which hyperedges can exist
  "hybridResources": ["correlated-randomness", "ideal-ot", "secure-channels"],
  "protocolObjects": [ ... ],  // object ids a hybrid-scoped object may feed
  "hybridReductions": [ ... ]  // hyperedges from an ideal resource
}
```

## `objects`

A node in the hypergraph. Either a page, or a **variant**: a named sub-object
that lives as a section of a page, so the graph can name `ring-lwe` without the
wiki having to split the LWE page.

```jsonc
{
  "id": "ring-lwe", // stable; join on this
  "kind": "variant", // "object" | "variant"
  "type": "assumption", // primitive | assumption | complexity-class | glossary | folklore | note
  "page": "content/Assumptions/learning-with-errors.md",
  "slug": "learning-with-errors",
  "anchor": "#ring-lwe", // variants only
  "of": "lwe", // variants only: the host object's id
  "title": "Ring LWE", // a page: its frontmatter title; a variant: the heading its anchor points at
  "aliases": ["RLWE"],
  "unlisted": false, // hidden from the explorer and folder listings
  "formal": [ ... ], // optional: prove2.me formalizations of this object (§ formal)
}
```

A variant's `title` is the text of the heading its `anchor` points at on the
host page, with markdown (links, emphasis, code) removed and math kept as
`$…$` TeX: `"$k$-Linear assumption"`, `"Honest majority ($t < n/2$)"`. The
anchor is matched as the site resolves a link to it, against the heading ids
rehype-slug assigns, and the lint rejects an anchor that matches no heading;
`title` falls back to the variant's `id` only if one slips through. Any
`title` may contain `$…$` math, and a literal `$` stands for itself
(`"IND$-CPA Security"`), so a consumer rendering titles as markdown escapes a
`$` that opens no math span, as the wiki's own generated links do.

`formal`, on an object or a variant, lists the machine-checked definitions (and
theorems) of that object on prove2.me (§ `formal`).

## `reductions`

A hyperedge: a **set** of hypotheses implying **one** conclusion.

```jsonc
{
  "id": "red-prg-to-prf-ggm86",
  "kind": "implication", // implication | inclusion | equivalence
  "hypotheses": ["prg"], // >= 1 object id; assumed objects only
  "conclusion": "prf", // exactly one object id
  "class": "fully-black-box", // a key of `classes`, or "unstated"
  "model": "standard", // standard | rom | crs | generic-group | algebraic-group | quantum | other; "other" for a multi-model edge
  "models": ["standard"], // every model the proof uses, e.g. ["algebraic-group", "rom"] for PLONK
  "source": ["[[GGM86 - How to construct random functions|GGM86]]"],
  "via": [], // transform, lemma or technique used, e.g. Fiat–Shamir, the switching lemma
  "heuristic": false, // true: a candidate construction with no security reduction
  "securityLoss": "", // free text
  "rationale": {
    // optional: why a field holds its value, keyed by this record's field names
    "class": "The construction calls the PRG only as an oracle, once per input bit, and the hybrid reduction runs any PRF distinguisher only as an oracle.",
  },
  "formal": [], // optional: prove2.me formalizations of this result (§ formal)
  "status": "draft", // stub | draft | complete
  "page": "content/Reductions/prg-to-prf-ggm86.md",
  "slug": "prg-to-prf-ggm86",
  "title": "PRG ⇒ PRF (GGM)",
}
```

Four rules a consumer can rely on:

- **`hypotheses` is a conjunction, never a disjunction.** Several assumptions
  each independently sufficient are separate entries with one hypothesis each.
  `{lwe} ⇒ pke` and `{ddh} ⇒ pke` are two reductions; `{sparse-lpn, ddh} ⇒ she`
  is one. Flattening a multi-hypothesis edge into pairwise object-to-object
  edges misrepresents it as several independent implications — which is why the
  graph view is bipartite.
- **Chains are already split.** No entry covers "OWF → PRG → PRF"; that is two
  entries, each with its own `source`.
- **`hypotheses` lists assumed objects only.** An idealised model the proof
  relies on is in `model`, not also a hypothesis, and a transform or technique
  (Fiat–Shamir, arithmetization) is in `via`, so one theorem yields one
  hyperedge. A model or technique id is a hypothesis only when it is the sole
  one: `{rom} ⇒ X` reads "X holds in the random-oracle model", so a
  generic-group lower bound is the edge `{ggm} ⇒ dlog`.
- **`source` is either citations or the token `folklore`.** A citation is the
  wiki's own link form, `[[<reference filename minus .md>|<key>]]`. `folklore`
  means the wiki has no attribution — never that none exists. No source is ever
  invented.

`kind` matters for reasoning: `inclusion` is containment (`IP ⊆ PSPACE`, not
"IP implies PSPACE") and `equivalence` holds in both directions. Both take
exactly one hypothesis.

### `formal`

`formal`, on a reduction, a barrier, an object or a variant, lists the items on
[prove2.me](https://prove2.me) that machine-check it, from the page's
frontmatter `formal` (`schema/README.md` § Formalizations). The key is omitted
when there are none.

```jsonc
"formal": [
  {
    "kind": "theorem", // theorem | definition
    "lean": "CryptologyCity.okamoto_special_soundness", // Lean theorem name, or definition file name
    "prove2me": "f67b7900-8de7-5248-9c4e-58866a546203", // https://prove2.me/theorems/<id>
    "covers": "part", // reductions and barriers, first entry only: statement | part
  },
],
```

`covers` says whether the listed items together formalize the whole Statement
(`statement`) or a part of it (`part`). How the formal statement differs from
the page's (a fixed group rather than a group generator, the exact bound) is
`rationale.formal`. The item's prove2.me status is deliberately absent: it
changes on prove2.me, so it lives in `.formal/status.json`, which
`scripts/sync-formal-status.mjs` refreshes weekly after checking each id's
declaration name on prove2.me against `lean`, and this manifest stays a
function of `content/` alone. A consumer reading that snapshot should count a
status only for a record whose `kind` and `lean` match the entry.

### `rationale`

`rationale`, on a reduction or a barrier, says in one sentence per field why the
page records the value it does. It comes from the page's frontmatter
`rationale` mapping and is the only place that justification lives: the page
body states the result and does not repeat it (`schema/README.md` § Reduction
and barrier pages).

- The key is **omitted** when the page has no rationale. Most entries have
  none: a stock case (`class: unstated` with nothing more known, `class: free`
  on a complexity-class containment) never gets one.
- Keys are the record's own field names, in the record's field order:
  `kind`, `class`, `model`, `source`, `via`, `heuristic`, `securityLoss`,
  `formal` on a reduction; `class`, `strength`, `conditionalOn`, `oracle`,
  `source`, `formal` on a barrier. `oracle` is the one key with no field of the same name in the
  record. The endpoints, `consequences` and `circumventedBy` never carry one.
- Each value is a single-line string. It explains a recorded value; it never
  changes what the value means, so a consumer reasoning over the graph can
  ignore it.

## `barriers`

A barrier says what the _existence_ of a reduction would imply:

```
(exists a reduction of class C from {A_i} to B)  ⇒  Q
```

A classical black-box separation is `Q = contradiction`; Impagliazzo–Rudich is
the general case, `Q = P ≠ NP`. One type covers both.

```jsonc
{
  "id": "bar-owp-to-ke-ir89",
  "hypotheses": ["owp"], // the hyperedge being ruled out
  "conclusion": "ke",
  "class": "relativizing", // the class of reduction the barrier applies to
  "consequences": [
    // a LIST: one hyperedge can carry several framings
    { "kind": "contradiction", "target": "", "class": "relativizing" },
    { "kind": "complexity", "target": "p-neq-np", "class": "fully-black-box" },
  ],
  "strength": "unconditional", // unconditional | conditional
  "conditionalOn": [], // unproven assumption(s) the barrier theorem rests on: an objects[].id, or free text when no node exists
  "circumventedBy": [], // reductions[].id that reach the conclusion outside the barrier's class or scope
  // "circumventedByHybrid": [], // hybridReductions[].id likewise; omitted when empty
  "source": ["[[IR89 - ...|IR89]]"],
  "rationale": {
    // optional, as on reductions
    "class": "A construction and security proof that hold relative to every oracle hold relative to IR89's, under which one-way permutations exist and key agreement does not.",
  },
  "formal": [], // optional: prove2.me formalizations of the barrier theorem (§ formal)
  "status": "draft",
  "page": "content/Barriers/no-owp-to-ke-ir89.md",
  "slug": "no-owp-to-ke-ir89",
  "title": "No relativizing reduction from OWP to KE",
}
```

`consequences[].kind` is one of:

| `kind`          | `target` resolves to                               |
| --------------- | -------------------------------------------------- |
| `contradiction` | nothing — `target` must be empty                   |
| `object`        | an `objects[].id`                                  |
| `complexity`    | a key of `propositions`                            |
| `reduction`     | a `reductions[].id` — these chain into the closure |

`circumventedBy` lists reductions that get around the barrier — DG17a's
CDH ⇒ IBE, which runs the group inside garbled circuits, is `circumventedBy`
on PRV12's fully-black-box barrier `bar-ddh-to-ibe-prv12`. A circumventing
reduction need not share the barrier's hyperedge. A consumer must not read a barrier as the last word on its
conclusion without checking this list. A circumventing reduction from an ideal
resource is listed in `circumventedByHybrid` instead, so `circumventedBy`
always resolves within `reductions`: IPS08's `{ideal-ot, prg} => uc-mpc` gets
around CKL03's barrier against UC MPC over authenticated channels only in the
OT-hybrid model.

## `hybridReductions`

A reduction with an ideal resource among its hypotheses — `ideal-ot` (the
OT-hybrid model), `correlated-randomness` (a trusted dealer) or
`secure-channels` (private point-to-point channels), the top-level
`hybridResources` — is proved in that hybrid model and holds only there. It is
listed here, never in `reductions`, as a reduction record with one more field,
`resources`:

```jsonc
{
  "id": "red-ideal-ot-to-com-kil88",
  "kind": "implication",
  "hypotheses": ["ideal-ot"],
  "resources": ["ideal-ot"], // the hypotheses that are ideal resources
  "conclusion": "com",
  "class": "free",
  "model": "standard",
  // ... the remaining fields of a reduction record
}
```

A consumer that reads this list applies the rule `scripts/closure.mjs` applies
(§ Closure):

- The conclusion is scoped to its `resources`, and every later step keeps the
  scope, as it keeps a model's.
- An object scoped to a resource feeds only an edge, from either list, whose class relativizes
  and whose conclusion is in `protocolObjects`, the objects and variants of the
  MPC and OT pages. An ideal resource is not an oracle: Kilian's commitment is
  statistically hiding and binding in the OT-hybrid model, so COM ⇒ OWF does
  not carry over to it.
- No chain from a resource yields an unscoped object.

So `{ideal-ot}` derives `two-party-computation`, `malicious-ot-security` and
`com`, all `[ideal-ot]`, and no one-way function, PRG or signature scheme;
`{correlated-randomness}` and `{secure-channels}` derive protocol notions
scoped to themselves and nothing else.

A consumer that does not implement the rule ignores this list, as a reader
written before it existed does. Read as standard-model reductions, these records
would chain `{ideal-ot} => com` into COM ⇒ OWF and assert a one-way function
from nothing. Listing them apart changes no field's meaning: such a reader sees
fewer edges, none of them read wrongly, so `version` stays 1.

## `classes` — the partial order

```jsonc
"classes": {
  "fully-black-box": { "title": "Fully black-box", "implies": ["semi-black-box", "relativizing"] },
  "free":            { "title": "Free", "implies": [] }
}
```

`implies` points from the **narrower** notion to the **broader** one and means
set containment on reductions: every `fully-black-box` reduction is also a
`relativizing` one.

**The rule a consumer needs.** A barrier ruling out class `B` contradicts a
reduction of class `C` on the same hyperedge **iff `C implies* B`** in the
transitive closure. A barrier against `relativizing` kills a `fully-black-box`
reduction; a barrier against `fully-black-box` does not touch a `free` one.
`fixed-construction` is not an RTV04 class: it marks a barrier refuting one
construction named on the page (the identity map on schemes, Fiat–Shamir), and
implies only `free`, so such a barrier bites no RTV04-classed reduction.

`classSentinels` lists values that are _not_ classes and sit outside the order —
currently just `unstated`, which is comparable to nothing, so the contradiction
rule never fires on it. Most of the corpus is `unstated`, because the source
pages rarely say which notion they mean. A `fully-black-box` the source does not
state appears only where the proof shape justifies it, and the record's
`rationale.class` says why (see `schema/README.md` § Reduction classes).

## `propositions`

Complexity claims a barrier can point at that are not wiki objects.

```jsonc
"propositions": {
  "p-neq-np": { "title": "$\\classP \\neq \\classNP$", "believed": true, "page": "Complexity/nondeterministic-polynomial-time" }
}
```

`believed` is the community's working belief. It is what drives the lint's soft
flag: a reduction whose existence a barrier says would imply something with
`believed: false` reads as _"this would be a major result — confirm the class"_,
never as an error. A barrier consequence with `believed: true` draws a lint
warning, since forcing something expected rules nothing out; `p-neq-np` for
Impagliazzo–Rudich, an open problem whose proof would itself be a major result,
is the case where it stands.

## Closure

Hypergraph reachability is Horn-clause forward chaining and runs in linear time:
a reduction fires once every hypothesis is derived.

```bash
node scripts/generate-relations.mjs --derive=lwe,ddh   # what follows from an assumption set
node scripts/generate-relations.mjs --redundant        # conclusions already reachable another way
```

Neither mode uses a `heuristic` edge. Both keep model provenance
(`scripts/closure.mjs`): every derived object carries its _scope_, the set of
idealised models that the chain reaching it was proved in — every `model`
except `standard`, `crs` and `quantum`, so `generic-group`, `rom`,
`algebraic-group` and also `other` (DLO24's generic ring model), which fails
closed rather than passing as standard. An object derived through `{ggm} => cdh` holds for
generic algorithms only, and a generic group has no code. So a scoped object is
consumed only by an edge whose class relativizes (`fully-black-box` or
`relativizing`, which use their hypotheses as oracles and hold relative to
every oracle), and the conclusion's scope is the union of the hypotheses'
scopes and the edge's own models — all of them for an edge proved in several
at once (`models: ["algebraic-group", "rom"]`), so PLONK's conclusion is scoped
to both. A consumer reading only `model` sees `other` for such an edge, which
fails closed. A `free`, `unstated` or other edge, which may
use its hypothesis' code (DG17a's CDH ⇒ IBE runs the group inside garbled
circuits), fires only on unscoped objects. `--derive` lists an object reached
only through idealised models with those models, e.g.
`cdh  [generic-group + no-pairing]`; `--redundant` counts another chain only
when it needs no idealised model beyond the edge's own. A generic group without
a pairing oracle is a weaker adversary model than a generic bilinear group, so a
`generic-group` edge none of whose hypotheses is a bilinear node — the object
`bilinear-pairing`, one of its variants, or `generic-bilinear-group-model` — is
read as pairing-free and adds the scope `no-pairing`, and an edge with a
bilinear hypothesis never consumes a `no-pairing` object: LRSW99's
`{ggm} => lrsw` does not feed CL04's `{type-1-pairing, lrsw} => ds`, while
BB08's `{generic-bilinear-group-model} => asymmetric-q-sdh` may feed
pairing-based constructions. An ideal resource in the hypotheses —
`ideal-ot` (the OT-hybrid model), `correlated-randomness` (a trusted dealer)
or `secure-channels` (private point-to-point channels) — scopes the conclusion
to that hybrid model, and the scope, like a model's, is kept by every later
step: Kil88's `{ideal-ot} => two-party-computation` gives
`two-party-computation [ideal-ot]`, and 2PC ⇒ malicious OT then gives
`malicious-ot-security [ideal-ot]`, OT in the OT-hybrid model, never an
unscoped OT protocol. Likewise BGW88's
`{secure-channels} => honest-majority-t-lt-n-over-3` gives
`honest-majority-t-lt-n-over-3 [secure-channels]`, kept apart from the same
node reached computationally over public channels. A hybrid resource is not an
oracle, though — commitments exist information-theoretically in the OT-hybrid
model, so commitments ⇒ OWF does not carry over — and a hybrid-scoped object
therefore feeds only edges that conclude a protocol notion (a node of the MPC
or OT page). A non-protocol conclusion that holds in the hybrid model gets its
own edge from the resource: Kil88's `{ideal-ot} => com` gives `com [ideal-ot]`,
which COM ⇒ OWF does not consume. So `{ideal-ot}` derives
`two-party-computation`, `malicious-ot-security` and `com`, all `[ideal-ot]`,
and no one-way function. These edges are listed in `hybridReductions`, which
states the rule for consumers (§ `hybridReductions`). A consumer computing its
own closure should apply the same rules: without them, `{ggm}` reaches IBE
through `{ggm} => cdh` and DG17a's `free` CDH ⇒ IBE, although PRV12 break every
IBE scheme that uses a generic group only through its group-operation oracle.

`--redundant` lists reductions whose conclusion already follows from their own
hypotheses without them, with the chain that reaches it. These are **reported,
never deleted**: a direct one-step construction is usually worth keeping even
when a longer path exists, and the longer path may rest on a weaker class or a
worse loss.

## Caveats a consumer should encode

- `status: "stub"` means the page is skeletal: the relation is recorded but its
  fields were not typed confidently. Do not treat a stub's `class` or `model`
  as evidence.
- `class: "unstated"` is the honest majority, not a defect to be defaulted away.
- `heuristic: true` marks a candidate construction whose source gives no
  security reduction (GGHRSW13's iO from multilinear maps). It is an edge of
  the graph, not a theorem: skip it when deriving consequences.
- A derivation that must stay in the standard model filters on `model` and
  leaves out `hybridReductions`, whose records say `model: "standard"` but
  hold only in the hybrid model of their `resources`; idealised models never
  appear in `hypotheses` except as a sole hypothesis, and ideal resources appear
  only in `hybridReductions`.
- An object with `unlisted: true` is a real node; it is only hidden from
  navigation.
- `reductions` omits every edge from an ideal resource; those are in
  `hybridReductions`, whose conclusions hold only in the hybrid model
  (§ `hybridReductions`).
- Not every relation on the wiki is in here. Class inclusions between complexity
  classes, attacks, and definitional statements were deferred rather than
  forced into a shape that would misrepresent them. A refutation of an
  assumption is an attack, recorded in the assumption page's prose, never a
  barrier.
