---
type: barrier
status: draft
title: "No adaptive black-box reduction from NP to CRHF"
aliases: []
id: bar-np-to-crhf-cla26u
hypotheses: [np]
conclusion: crhf
class: unstated
consequences:
  - kind: complexity
    target: "conp-subset-am"
    class: unstated
strength: unconditional
source:
  - "[[Cla26u - Finding Hash Collisions Is Not NP-Hard Unless the Polynomial Hierarchy Collapses|Cla26u]]"
rationale:
  class: "The theorem rules out every randomized polynomial-time reduction that decides an NP-complete language using any collision finder as an oracle, a reduction-only notion with no class in the vocabulary."
---

# No adaptive black-box reduction from NP to CRHF

## Statement

A collision finder maps every circuit $C : \bits^n \to \bits^m$ with $m < n$ to a pair $x \ne x'$ with $C(x) = C(x')$. If a randomized polynomial-time oracle algorithm decides a promise problem $\Pi$ with error at most $1/3$ given any collision finder as its oracle, then $\Pi \in \classAM \cap \classcoAM$; in particular, if $\Pi$ is $\classNP$-complete then $\classNP \subseteq \classcoAM$ — [[Cla26u - Finding Hash Collisions Is Not NP-Hard Unless the Polynomial Hierarchy Collapses|Cla26u]], Corollary 1.3. The oracle queries may be fully adaptive. A black-box reduction basing the [[hash-function#collision-resistance|collision resistance]] of any hash family on worst-case [[nondeterministic-polynomial-time|NP]]-hardness is such an algorithm, since a collision finder breaks every family on every key, so such a reduction implies $\classcoNP \subseteq \classAM$ and collapses the [[polynomial-time-hierarchy|polynomial hierarchy]] — [[Cla26u - Finding Hash Collisions Is Not NP-Hard Unless the Polynomial Hierarchy Collapses|Cla26u]]. The same holds with multicollision finders or collision samplers as oracles — [[Cla26u - Finding Hash Collisions Is Not NP-Hard Unless the Polynomial Hierarchy Collapses|Cla26u]], Corollary 11.2.

## Notes

- For reductions with a constant number of rounds of queries the result is due to Haitner, Mahmoody and Xiao — [[Cla26u - Finding Hash Collisions Is Not NP-Hard Unless the Polynomial Hierarchy Collapses|Cla26u]]. For one-way functions the corresponding barrier is known only for non-adaptive reductions ([[no-np-to-hash-function-aggm06|No reduction from NP to OWF]]) — [[AGGM06 - On basing one-way functions on NP-hardness|AGGM06]], and the adaptive case is open — [[Cla26u - Finding Hash Collisions Is Not NP-Hard Unless the Polynomial Hierarchy Collapses|Cla26u]].
- The proof simulates the reduction in $\classAM \cap \classcoAM$ by an oracle that answers with random collisions; the prover supplies lists of inputs with proofs that all but one collide with many others, and almost all lists are forbidden at random so that a dishonest prover rarely finds one to lie with — [[Cla26u - Finding Hash Collisions Is Not NP-Hard Unless the Polynomial Hierarchy Collapses|Cla26u]].
