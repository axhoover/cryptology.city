---
type: reduction
status: draft
title: "OWF + iO ⇒ PKE"
aliases: []
id: red-hash-function-and-io-to-pke-sw14
kind: implication
hypotheses: [owf, sampler-io]
conclusion: pke
class: free
model: standard
source:
  - "[[SW14 - How to Use Indistinguishability Obfuscation Deniable Encryption, and More|SW14]]"
security-loss: "additive: at most twice the sum of the PRG, iO and punctured-PRF advantages, one hybrid each, and $2^{-\\secpar}$ for a uniform $t^*$ in the PRG's image, with the PRG and the punctured PRF built from the one-way function at a polynomial loss"
rationale:
  class: "The construction obfuscates a circuit containing the code of a puncturable PRF and a PRG built from the one-way function, so it is not black-box in the OWF, and SW14 state no reduction notion."
  formal: "The Lean proves correctness and IND-CPA security of the Sahai–Waters scheme from iO for its sampler, a selectively secure puncturable PRF and a PRG, with the sampler admissible except with probability $|R|/|T|$, and IND-CCA security of the corresponding KEM up to an extra $2q/|T|$ for $q$ phase-one decapsulation queries; the puncturable PRF and the PRG are hypotheses rather than built from a one-way function."
formal:
  - theorem: CityIO.pke_cpa
    prove2me: df7c1c72-afce-55f4-9dd8-e23df65ac481
    covers: part
  - theorem: CityIO.kem_cca
    prove2me: c5c344d5-ce47-5238-88ae-c292e3bff74d
---

# OWF + iO ⇒ PKE

## Statement

[[indistinguishability-obfuscation#io-for-sampled-circuit-pairs|iO for sampled circuit pairs]] of polynomial-size circuits together with a [[hash-function#preimage-resistance-one-wayness|one-way function]] implies [[public-key-encryption#cpa-security|IND-CPA-secure]] [[public-key-encryption|PKE]] — [[SW14 - How to Use Indistinguishability Obfuscation Deniable Encryption, and More|SW14]]. The iO hybrid samples $K$ and a uniform $t^*$, which leaves the two programs equivalent unless $t^*$ lies in the PRG's image, and its distinguisher needs $t^*$ and $F(K, t^*)$, which the sampler passes on as auxiliary input, to form the challenge ciphertext; the game for a fixed pair of circuit families cannot supply them to a uniform distinguisher — standard.

## Sketch

The secret key is a puncturable PRF key $K$; the public key is an obfuscation of the program $(m, r) \mapsto (t, F(K, t) \oplus m)$ with $t = \PRG(r)$. The proof replaces $t^*$ by a uniform string, which lies outside the PRG's image with overwhelming probability, punctures $K$ at $t^*$ — the punctured program agrees with the original on every input, so iO hides the switch — and applies pseudorandomness at the punctured point.

## Notes

- The same punctured-programs technique also gives [[public-key-encryption#cca-security|IND-CCA-secure]] PKE — [[SW14 - How to Use Indistinguishability Obfuscation Deniable Encryption, and More|SW14]].
- Efficiency: a ciphertext is $2\secpar$ bits longer than the message — [[SW14 - How to Use Indistinguishability Obfuscation Deniable Encryption, and More|SW14]].
