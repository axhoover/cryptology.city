---
type: reduction
status: draft
title: "iO + OWF ⇒ TDP over bit strings"
aliases: []
id: red-io-and-owf-to-bit-string-tdp-cla26p
kind: implication
hypotheses: [io, owf]
conclusion: bit-string-tdp
class: free
model: standard
source:
  - "[[Cla26p - A Block Cipher Whose Key Can Hide Any Swap, Permutable Pseudorandom Permutations from One-Way Functions|Cla26p]]"
security-loss: "polynomial"
rationale:
  class: "The permutation is an obfuscation of a circuit that evaluates a pseudorandom permutation built from the one-way function, so the construction uses the function's code."
---

# iO + OWF ⇒ TDP over bit strings

## Statement

If [[indistinguishability-obfuscation|iO]] and [[hash-function#preimage-resistance-one-wayness|one-way functions]] exist, both polynomially secure, there is a full-domain [[trapdoor-permutation#trapdoor-permutations-over-bit-strings|trapdoor permutation]], which permutes all strings of a given length, and it remains one-way when the adversary has an oracle that inverts every point other than the challenge — [[Cla26p - A Block Cipher Whose Key Can Hide Any Swap, Permutable Pseudorandom Permutations from One-Way Functions|Cla26p]], Theorem 1.2. Both the assumptions and the conclusion may be taken against quantum attackers with classical queries — [[Cla26p - A Block Cipher Whose Key Can Hide Any Swap, Permutable Pseudorandom Permutations from One-Way Functions|Cla26p]].

## Sketch

The public key is an obfuscated strong PRP that is input- and output-permutable: for any two points, the key can be changed so as to swap their images, indistinguishably even given the changed key. One-way functions give such a PRP, for every domain size and every permutation that moves polynomially many points, by describing a permutation through the numbers of its points in rectangles of all shapes, which can be sampled on demand and of which a swap changes few — [[Cla26p - A Block Cipher Whose Key Can Hide Any Swap, Permutable Pseudorandom Permutations from One-Way Functions|Cla26p]], Theorem 1.1.

## Notes

- The obfuscated-PRP route and its conclusion are due to Shmueli and Zhandry, from sub-exponentially secure iO and one-way functions; the permutable PRP from polynomially secure one-way functions answers their question — [[Cla26p - A Block Cipher Whose Key Can Hide Any Swap, Permutable Pseudorandom Permutations from One-Way Functions|Cla26p]]. The earlier trapdoor permutations from iO ([[subexponential-io-and-owf-to-tdp-bpw16|Sub-exponential iO + OWF ⇒ TDP]]) also assume sub-exponential security, and their domain depends on the index — [[BPW16 - Perfect Structure on the Edge of Chaos Trapdoor Permutations from Indistinguishability Obfuscation|BPW16]].
