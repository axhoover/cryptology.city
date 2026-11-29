---
type: reduction
status: draft
title: "Subgroup decision ⇒ Perfect NIZK arguments for NP"
aliases: []
id: red-subgroup-decision-to-nonadaptive-nizk-argument-for-np-gos06a
kind: implication
hypotheses: [subgroup-decision]
conclusion: nonadaptive-nizk-argument-for-np
class: unstated
model: crs
source:
  - "[[GOS06a - Perfect Non-Interactive Zero Knowledge for NP|GOS06a]]"
security-loss: ""
rationale:
  formal: "Only the perfect properties are formalized: the BGN commitment and its 0/1 proofs, perfect completeness and soundness of the Circuit-SAT proof on binding keys, and perfect zero knowledge on hiding keys; the step from subgroup decision to indistinguishable keys is not."
formal:
  - theorem: GOSNIZK.BGNCommit.theorem_2
    prove2me: c7174ce7-6dd2-4f3b-894d-98f3cad14275
    covers: part
  - theorem: GOSNIZK.CircuitSound.theorem_6
    prove2me: 41367cc5-27c2-4d1a-b9a8-859792ee30a7
  - theorem: GOSNIZK.CircuitZK.lemma_8
    prove2me: c3e0d880-b3c2-4eb2-b0aa-f5253b8743a2
---

# Subgroup decision ⇒ Perfect NIZK arguments for NP

## Statement

Assume the [[bilinear-map-assumptions#subgroup-decision|subgroup decision assumption]] in composite-order bilinear groups. Then every language in $\classNP$ has a [[non-interactive-zero-knowledge#non-adaptively-sound-nizk-arguments-for-np|NIZK argument]] in the common reference string model with perfect zero knowledge, sound for false statements fixed before the reference string is sampled. It is the first perfect NIZK argument for $\classNP$ — [[GOS06a - Perfect Non-Interactive Zero Knowledge for NP|GOS06a]].

## Notes

- The arguments are adaptively sound only for statements restricted in advance, for example by an a-priori bound on their size. An adaptively sound perfect NIZK argument for $\classNP$ with no such restriction follows from an extended knowledge-of-exponent assumption over bilinear groups, and the usual proof approach cannot give adaptively sound statistical NIZK arguments for $\classNP$ unless $\classNP \subseteq \classPpoly$ — [[AF07 - Perfect NIZK with Adaptive Soundness|AF07]].
- The same paper gives the first UC-secure NIZK argument for $\classNP$ against adaptive adversaries — [[GOS06a - Perfect Non-Interactive Zero Knowledge for NP|GOS06a]].
- Under the decisional linear assumption in prime-order symmetric bilinear groups, $\classNP$ has NIZK proofs with perfect soundness ([[bdh-to-nizk-gro16|DLIN ⇒ NIZK]]) — [[GOS06 - Non-interactive Zaps and New Techniques for NIZK|GOS06b]].
