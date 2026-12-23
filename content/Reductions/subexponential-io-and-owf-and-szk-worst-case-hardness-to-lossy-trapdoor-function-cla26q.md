---
type: reduction
status: draft
title: "Sub-exponential iO + OWF + worst-case-hard SZK ⇒ Lossy TDF"
aliases: []
id: red-subexponential-io-and-owf-and-szk-worst-case-hardness-to-lossy-trapdoor-function-cla26q
kind: implication
hypotheses: [subexponential-io, subexponential-owf, szk-worst-case-hardness]
conclusion: lossy-trapdoor-function
class: unstated
model: standard
source:
  - "[[Cla26q - Lossy Trapdoor Functions from Obfuscation and Worst-Case Hardness|Cla26q]]"
security-loss: ""
---

# Sub-exponential iO + OWF + worst-case-hard SZK ⇒ Lossy TDF

## Statement

Assume perfectly correct [[indistinguishability-obfuscation#sub-exponentially-secure-io|iO]] and [[hash-function#sub-exponential-one-wayness|one-way functions]], both sub-exponentially secure, and fix a rational $\varepsilon \in (0, 1)$. Let the injective mode obfuscate the program that applies a pseudorandom permutation $\pi$, pads with zeros and applies a second pseudorandom permutation $\sigma^{-1}$, and the lossy mode the same program that deletes all but $r = 2\lfloor n^\varepsilon/2 \rfloor$ input bits before padding, with $\pi$, $\sigma^{-1}$ the permutations of Shmueli and Zhandry. Then the following are equivalent: $\classSZK$ is [[statistical-zero-knowledge#worst-case-hardness|hard in the worst case]]; these programs are a [[lossy-trapdoor-function|lossy trapdoor function]]; there is a lossy function, with or without a trapdoor, that loses at least one bit — [[Cla26q - Lossy Trapdoor Functions from Obfuscation and Worst-Case Hardness|Cla26q]], Theorem 1.1. Under the same assumptions, worst-case hardness of $\classSZK$ gives a lossy trapdoor function with residual leakage $n^\varepsilon$ for every $\varepsilon > 0$ — [[Cla26q - Lossy Trapdoor Functions from Obfuscation and Worst-Case Hardness|Cla26q]], Theorem 6.5.

## Notes

- The construction never refers to the hard problem in $\classSZK$; the proof sorts the truth table of the obfuscated circuit one transposition at a time, choosing the swaps so that every partly sorted table has a small circuit — [[Cla26q - Lossy Trapdoor Functions from Obfuscation and Worst-Case Hardness|Cla26q]].
- Worst-case hardness of $\classSZK$ is necessary for any lossy function — [[Cla26q - Lossy Trapdoor Functions from Obfuscation and Worst-Case Hardness|Cla26q]]. No fully-black-box reduction derives a hard problem in $\classSZK$ from iO and one-way permutations, even sub-exponentially secure ones ([[no-io-and-owp-to-szk-hardness-bdv17|No fully-black-box reduction from iO + OWP to average-case-hard SZK]]) — [[BDV17 - Structure vs Hardness Through the Obfuscation Lens|BDV17]]; by [[Cla26q - Lossy Trapdoor Functions from Obfuscation and Worst-Case Hardness|Cla26q]], Section 1, the separation covers worst-case hardness as well.
- The three assumptions together also give collision-resistant hashing, a dual-mode trapdoor claw-free function and average-case hardness of the collision problem, and, against quantum attackers, one-shot signatures with a common reference string — [[Cla26q - Lossy Trapdoor Functions from Obfuscation and Worst-Case Hardness|Cla26q]].
