# Weekly Orchestrator Report — run #26

- **Head:** `8fe093ad6b39b2a478765ad0d166812080f92f70`
- **Previous:** `9e4320e1ca97e55afaff5399cc4c612dae13921e`
- **Days since last run:** 7.018135659722223
- **Changed content files:** 77
- **Open TODOs:** 659
- **LLM refinement:** no

## Bot decisions

### `editor` — **RUN**

- Reason: 77 content file(s) changed since last run (capped at 40 of 77)
- Scope (40):
  - `content/Barriers/no-oram-to-sublogarithmic-oram-ln18.md`
  - `content/Complexity/bounded-error-probabilistic-polynomial-time.md`
  - `content/Complexity/interactive-proof-systems.md`
  - `content/Glossary/fiat-shamir-heuristic.md`
  - `content/Glossary/gkr-protocol.md`
  - `content/Glossary/multilinear-maps.md`
  - `content/Primitives/aggregate-signature.md`
  - `content/Primitives/attribute-based-encryption.md`
  - `content/Primitives/batch-argument.md`
  - `content/Primitives/deterministic-public-key-encryption.md`
  - `content/Primitives/digital-signature.md`
  - `content/Primitives/distributed-point-function.md`
  - `content/Primitives/homomorphic-encryption.md`
  - `content/Primitives/identity-based-encryption.md`
  - `content/Primitives/indistinguishability-obfuscation.md`
  - `content/Primitives/key-exchange.md`
  - `content/Primitives/language-model-watermarking.md`
  - `content/Primitives/lossy-trapdoor-function.md`
  - `content/Primitives/non-interactive-key-exchange.md`
  - `content/Primitives/oblivious-ram.md`
  - `content/Primitives/pseudorandom-correlation-generator.md`
  - `content/Primitives/pseudorandom-error-correcting-code.md`
  - `content/Primitives/pseudorandom-function.md`
  - `content/Primitives/secure-multi-party-computation.md`
  - `content/Primitives/single-server-private-information-retrieval.md`
  - `content/Primitives/succinct-argument.md`
  - `content/Primitives/trapdoor-hash-function.md`
  - `content/Primitives/trapdoor-permutation.md`
  - `content/Reductions/bilinear-pairing-and-k-linear-assumption-to-barg-for-np-ww22.md`
  - `content/Reductions/cdh-to-non-interactive-key-exchange-dh76.md`
  - `content/Reductions/co-cdh-to-aggregate-signature-bgls03.md`
  - `content/Reductions/dbdh-to-three-party-nike-jou04.md`
  - `content/Reductions/dcr-to-highly-lossy-trapdoor-function-fgkrs10.md`
  - `content/Reductions/ddh-to-lossy-trapdoor-function-pw08.md`
  - `content/Reductions/ddh-to-non-interactive-key-exchange-nike.md`
  - `content/Reductions/dlog-to-pcs.md`
  - `content/Reductions/dpf-to-computational-multi-server-pir-gi14.md`
  - `content/Reductions/hash-function-and-io-to-deniable-encryption-sw14.md`
  - `content/Reductions/hash-function-and-io-to-ds-sw14.md`
  - `content/Reductions/hash-function-and-io-to-nizk-sw14.md`

### `reference_fixer` — **RUN**

- Reason: 35 reference-touching change(s)
- Scope (35):
  - `content/Glossary/multilinear-maps.md`
  - `content/Primitives/aggregate-signature.md`
  - `content/Primitives/batch-argument.md`
  - `content/Primitives/deterministic-public-key-encryption.md`
  - `content/Primitives/digital-signature.md`
  - `content/Primitives/key-exchange.md`
  - `content/Primitives/lossy-trapdoor-function.md`
  - `content/Primitives/non-interactive-key-exchange.md`
  - `content/Primitives/succinct-argument.md`
  - `content/Primitives/trapdoor-hash-function.md`
  - `content/Primitives/trapdoor-permutation.md`
  - `content/Reductions/bilinear-pairing-and-k-linear-assumption-to-barg-for-np-ww22.md`
  - `content/Reductions/cdh-to-non-interactive-key-exchange-dh76.md`
  - `content/Reductions/co-cdh-to-aggregate-signature-bgls03.md`
  - `content/Reductions/dbdh-to-three-party-nike-jou04.md`
  - `content/Reductions/dcr-to-highly-lossy-trapdoor-function-fgkrs10.md`
  - `content/Reductions/ddh-to-lossy-trapdoor-function-pw08.md`
  - `content/Reductions/ddh-to-non-interactive-key-exchange-nike.md`
  - `content/Reductions/highly-lossy-trapdoor-function-to-lossy-trapdoor-function.md`
  - `content/Reductions/io-and-owf-to-multi-party-nike-bz14.md`
  - `content/Reductions/ke-to-pke-dh76.md`
  - `content/Reductions/lossy-trapdoor-function-to-crhf-pw08.md`
  - `content/Reductions/lossy-trapdoor-function-to-injective-trapdoor-function-pw08.md`
  - `content/Reductions/lossy-trapdoor-function-to-ot-pw08.md`
  - `content/Reductions/lossy-trapdoor-functions-to-pke.md`
  - `content/Reductions/lwe-to-lossy-trapdoor-function-pw08.md`
  - `content/Reductions/multi-party-nike-to-non-interactive-key-exchange.md`
  - `content/Reductions/multi-party-nike-to-three-party-nike.md`
  - `content/Reductions/non-interactive-key-exchange-to-ke.md`
  - `content/Reductions/phi-hiding-to-lossy-trapdoor-function-kos10.md`
  - `content/Reductions/polynomial-ratio-lwe-to-barg-for-np-cjj21.md`
  - `content/Reductions/polynomial-ratio-lwe-to-snarg-for-p-cjj21.md`
  - `content/Reductions/qr-to-lossy-trapdoor-function-fgkrs10.md`
  - `content/Reductions/subgroup-decision-to-barg-for-np-ww22.md`
  - `content/Reductions/three-party-nike-to-ke.md`

### `skeptical_checker` — **RUN**

- Reason: 27 deep-content file(s) changed
- Scope (27):
  - `content/Complexity/bounded-error-probabilistic-polynomial-time.md`
  - `content/Complexity/interactive-proof-systems.md`
  - `content/Glossary/fiat-shamir-heuristic.md`
  - `content/Glossary/gkr-protocol.md`
  - `content/Glossary/multilinear-maps.md`
  - `content/Primitives/aggregate-signature.md`
  - `content/Primitives/attribute-based-encryption.md`
  - `content/Primitives/batch-argument.md`
  - `content/Primitives/deterministic-public-key-encryption.md`
  - `content/Primitives/digital-signature.md`
  - `content/Primitives/distributed-point-function.md`
  - `content/Primitives/homomorphic-encryption.md`
  - `content/Primitives/identity-based-encryption.md`
  - `content/Primitives/indistinguishability-obfuscation.md`
  - `content/Primitives/key-exchange.md`
  - `content/Primitives/language-model-watermarking.md`
  - `content/Primitives/lossy-trapdoor-function.md`
  - `content/Primitives/non-interactive-key-exchange.md`
  - `content/Primitives/oblivious-ram.md`
  - `content/Primitives/pseudorandom-correlation-generator.md`
  - `content/Primitives/pseudorandom-error-correcting-code.md`
  - `content/Primitives/pseudorandom-function.md`
  - `content/Primitives/secure-multi-party-computation.md`
  - `content/Primitives/single-server-private-information-retrieval.md`
  - `content/Primitives/succinct-argument.md`
  - `content/Primitives/trapdoor-hash-function.md`
  - `content/Primitives/trapdoor-permutation.md`

### `refactor_simplifier` — skip

- Reason: recent activity and verifications are fresh

### `todo_triage` — **RUN**

- Reason: 659 open TODOs — board refreshes; nag is delta-gated
- Scope: 659

### `microcrypt_sync` — **RUN**

- Reason: upstream microcrypt.gv hash changed since last sync
- Scope: microcrypt-map
