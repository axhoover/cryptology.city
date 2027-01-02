---
type: reduction
status: draft
title: OWF ⇒ Statistically hiding COM (Haitner–Reingold)
aliases: []
id: red-owf-to-statistically-hiding-commitment-hr07
kind: implication
hypotheses: [owf]
conclusion: statistically-hiding-commitment
class: fully-black-box
model: standard
source:
  - "[[HR07 - Statistically-hiding commitment from any one-way function|HR07]]"
security-loss: "polynomial"
rationale:
  class: "The committer evaluates the one-way function only as an oracle, and the reduction inverts it using any binding-breaking committer only as an oracle."
  formal: "The Lean proves the two steps of the inaccessible-entropy construction of [[HRVW09 - Inaccessible entropy|HRVW09]] rather than HR07's protocol: every efficient online generator consistent with $G_f(x) = (f(x)$ in $b$-bit blocks$, x)$ yields a fixed inverter of $f$ whose success is at least $2^{-2(n - \\mathrm{AccH} + 1)}$ minus a sampling term, while $G_f$ has real entropy $n$; and the commitment built from any block generator by $t$-wise and universal hashing is honest-receiver statistically hiding up to its low-entropy mass plus $\\sqrt{2^{k_1 + n + n_F - k}}$, and weakly binding up to accessible-entropy, hashing and target-collision terms of fixed reductions; the two steps are not composed into one theorem, and the entropy equalization, gap amplification and parallel repetition that yield a full-fledged commitment are formalized only in part."
formal:
  - theorem: CityIEG.ieg_owf
    prove2me: 20856ff6-a5fe-5085-8a29-78ca4e39bc19
    covers: part
  - theorem: CityIEG.ieg_real
    prove2me: 5937eae6-49d2-56d3-b8b4-5ca9e2d4fe2b
  - theorem: CityIEG.equalize_real
    prove2me: 324143db-4c75-5412-9b41-5d06b5f44c03
  - theorem: CityIEG.equalize_acc
    prove2me: 365e8a97-d8c3-563a-ae5a-9cdf5d07b3ff
  - theorem: CityIEG.dprod_real
    prove2me: 714faad4-8706-5c20-8e2e-0d6c8140c3b7
  - theorem: CityIEG.dprod_acc
    prove2me: 3107df02-b965-5130-9c1c-8505343c9187
  - theorem: CityIECom.com_ieg
    prove2me: 7d437b39-70e8-54ef-8b03-18ce6c702849
  - theorem: CityIECom.hide
    prove2me: 1a88839a-694d-542a-84eb-297912e6e62d
  - theorem: CityIECom.weak_bind
    prove2me: e09fa1c4-9319-583c-8965-93e4a4341cb1
  - theorem: CityIECom.strong_bind
    prove2me: d0c372d2-8518-5ad9-9411-7e0d73d30f76
  - theorem: CityIECom.nf_bind
    prove2me: 0b8dfdb0-fdee-5079-b784-0e62d6d2f1f6
  - theorem: CityIECom.nf_conv
    prove2me: 18844f3c-7dd9-505e-8f9e-790be23ff0b5
  - theorem: CityIECom.low_card
    prove2me: 415e01c1-b40c-582e-9b11-e716865a8106
---

# OWF ⇒ Statistically hiding COM (Haitner–Reingold)

## Statement

Every [[hash-function#preimage-resistance-one-wayness|one-way function]] yields an interactive bit-commitment scheme that is [[commitment-scheme#statistically-hiding-commitments|statistically hiding]] and computationally [[commitment-scheme#binding|binding]] — [[HR07 - Statistically-hiding commitment from any one-way function|HR07]].

## Notes

- Statistical zero-knowledge arguments for $\classNP$ from any one-way function came first — [[NOV06 - Statistical Zero-Knowledge Arguments for NP from Any One-Way Function|NOV06]] — and follow from HR07's commitments as in [[owp-to-statistically-hiding-commitment-novy98|NOVY98]].
- HR07's protocol has polynomially many rounds; inaccessible entropy gives a simpler and more efficient construction — [[HRVW09 - Inaccessible entropy|HRVW09]]. Every fully-black-box construction, even from a one-way permutation on $n$ bits, has $\Omega(n / \log n)$ rounds — [[HHRS07 - Finding Collisions in Interactive Protocols - A Tight Lower Bound on the Round Complexity of Statistically-Hiding Commitments|HHRS07]].
- For one-way permutations, interactive hashing gives the construction directly: [[owp-to-statistically-hiding-commitment-novy98|OWP ⇒ statistically hiding COM]] — [[NOVY98 - Perfect Zero-Knowledge Arguments for NP Using Any One-Way Permutation|NOVY98]].
- With collision-resistant hashing, two messages suffice: [[crhf-to-statistically-hiding-commitment-dpp97|Arbitrary-length CRHF ⇒ statistically hiding COM]] — [[DPP97 - On the Existence of Statistically Hiding Bit Commitment Schemes and Fail-Stop Signatures|DPP97]].
