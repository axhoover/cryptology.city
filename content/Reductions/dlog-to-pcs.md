---
type: reduction
status: draft
title: "DLOG ⇒ PCS"
aliases: []
id: red-dlog-to-pcs
kind: implication
hypotheses: [prime-order-dlog]
conclusion: pcs
class: fully-black-box
model: rom
source:
  - "[[BCCGP16 - Efficient Zero-Knowledge Arguments for Arithmetic Circuits in the Discrete Log Setting|BCCGP16]]"
security-loss: ""
rationale:
  class: "One fixed construction, a Pedersen vector commitment with the inner-product argument, uses only the group operation, and the extractor runs the prover only as an oracle, rewinding it over a tree of challenges, or forking it in the random-oracle version."
  model: "The wiki's PCS syntax makes an opening a non-interactive proof, so openings apply Fiat–Shamir to the public-coin inner-product argument; the interactive BCCGP16 protocol needs no random oracle."
  formal: "The Lean proves, in the random-oracle model, soundness under DLOG and knowledge soundness of the non-interactive inner-product argument obtained by strong Fiat–Shamir, for a $q$-query prover with error $(q+1)\\kappa$ and an extractor making at most $7^k + q(7^k - 1)$ prover runs in expectation; the polynomial commitment built on it, committing to coefficient vectors and proving $f(z) = y$, is not formalized."
formal:
  - theorem: CityIPAFC.ipa_fs_ks_c
    prove2me: aa4eddfe-b955-51c9-9c09-c759cb7504ee
    covers: part
  - theorem: CityIPAF.ipa_fs_sound_dl
    prove2me: 3ba77e4d-fe49-5b9c-a92e-c5709548a17d
  - theorem: CityIPAFC.afkC_cost
    prove2me: 6e333d67-afa1-5260-bffe-988f455032ad
  - theorem: CityIPAF.afk_valid
    prove2me: 2cbe2389-41dc-595c-8f58-7fb6a2f1933f
  - theorem: CityIPAF.afk_success
    prove2me: 83ae7fb2-4dbe-5a1c-8b3c-162cfbfdb262
  - theorem: CityIPAF.ipa_fs_extract
    prove2me: 15d48ee0-cc18-5edb-a5db-622f91ad5930
  - theorem: CityIPAFC.afkC_fst
    prove2me: 10a2d964-9c24-5c03-8020-5b6b82621c1c
---

# DLOG ⇒ PCS

## Statement

If [[discrete-logarithm#dlog-in-prime-order-groups|DLOG is hard in prime-order groups]] for a group generator, a transparent [[polynomial-commitment|polynomial commitment scheme]] exists: commit to the coefficient vector of a degree-$d$ polynomial $f$ with a Pedersen vector commitment and prove $f(z) = y$ with the recursive inner-product argument, giving $O(\log d)$-size openings and $O(d)$ verifier time — [[BCCGP16 - Efficient Zero-Knowledge Arguments for Arithmetic Circuits in the Discrete Log Setting|BCCGP16]]. The non-interactive scheme $\mathrm{PC}_{\mathrm{DL}}$ applies [[fiat-shamir-heuristic|Fiat–Shamir]] to the public-coin protocol and is secure under DLOG in the [[random-oracle-model|ROM]] — [[BCMS20 - Recursive Proof Composition from Accumulation Schemes|BCMS20]]. The commitment is one group element, polynomials are over $\ZZ_p$ for the group order $p$, and the inner-product argument is perfectly complete, so the scheme is perfectly correct, and its verifier, which recomputes the Fiat–Shamir challenges from the random oracle, is deterministic — standard.

## Sketch

The claim $f(z) = y$ is the inner product $\langle \vec{f}, (1, z, \dots, z^d) \rangle = y$. Each round folds both vectors in half with a random challenge; after $\log d$ rounds the prover reveals the last entry of the folded $\vec{f}$, and the verifier, which folds the public vector and the generators itself in $O(d)$ time, checks one commitment equation. The extractor rewinds each round to build a tree of accepting transcripts, and two openings of one commitment to distinct polynomials give a nontrivial discrete-log relation among the public generators.

## Notes

- Bulletproofs halve the communication of the inner-product argument — [[BBB+18 - Bulletproofs Short Proofs for Confidential Transactions and More|BBB+18]].
