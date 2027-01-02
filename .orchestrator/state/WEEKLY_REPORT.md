# Weekly Orchestrator Report — run #27

- **Head:** `c1e2b8fe7b179c72917fb3d08d87307224fa475f`
- **Previous:** `8fe093ad6b39b2a478765ad0d166812080f92f70`
- **Days since last run:** 7.021291770833333
- **Changed content files:** 8
- **Open TODOs:** 659
- **LLM refinement:** no

## Bot decisions

### `editor` — **RUN**

- Reason: 8 content file(s) changed since last run
- Scope (8):
  - `content/Primitives/hash-function.md`
  - `content/Primitives/multi-server-private-information-retrieval.md`
  - `content/Primitives/pseudorandom-function.md`
  - `content/Primitives/pseudorandom-permutation.md`
  - `content/Reductions/crhf-to-arbitrary-length-crhf.md`
  - `content/Reductions/polynomial-ratio-lwe-to-barg-for-np-cjj21.md`
  - `content/Reductions/polynomial-ratio-lwe-to-snarg-for-p-cjj21.md`
  - `content/Reductions/ss-to-it-pir-cgks98.md`

### `reference_fixer` — skip

- Reason: no reference-touching changes

### `skeptical_checker` — **RUN**

- Reason: 4 deep-content file(s) changed
- Scope (4):
  - `content/Primitives/hash-function.md`
  - `content/Primitives/multi-server-private-information-retrieval.md`
  - `content/Primitives/pseudorandom-function.md`
  - `content/Primitives/pseudorandom-permutation.md`

### `refactor_simplifier` — skip

- Reason: recent activity and verifications are fresh

### `todo_triage` — **RUN**

- Reason: 659 open TODOs — board refreshes; nag is delta-gated
- Scope: 659

### `microcrypt_sync` — **RUN**

- Reason: upstream microcrypt.gv hash changed since last sync
- Scope: microcrypt-map
