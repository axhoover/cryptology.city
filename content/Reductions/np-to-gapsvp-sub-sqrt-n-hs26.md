---
type: reduction
status: draft
title: "NP ⇒ GapSVP below factor √n (Hair–Sahai)"
aliases: []
id: red-np-to-gapsvp-sub-sqrt-n-hs26
kind: implication
hypotheses: [np]
conclusion: gapsvp-sub-sqrt-n
class: unstated
model: standard
source:
  - "[[HS26 - Resolving the Hardness of Approximation Factor for the Euclidean Shortest Vector Problem and More|HS26]]"
security-loss: ""
rationale:
  class: "The result is a deterministic Karp reduction between decision problems, which the reduction-class vocabulary does not classify."
---

# NP ⇒ GapSVP below factor √n (Hair–Sahai)

## Statement

For every fixed $0 < \varepsilon < 1/2$, $\mathrm{GapSVP}_{n^{1/2-\varepsilon}}$ ([[shortest-vector-problem#factors-below-square-root-of-n|GapSVP below factor √n]]) in the Euclidean norm is [[nondeterministic-polynomial-time|NP]]-hard under deterministic polynomial-time many-one reductions, where $n$ is the dimension of the square integer basis; so a probabilistic polynomial-time algorithm for it puts $\classNP$ in $\classBPP$ — [[HS26 - Resolving the Hardness of Approximation Factor for the Euclidean Shortest Vector Problem and More|HS26]].

## Notes

- In the $\ell_p$ norm, for every fixed $1 \le p \le \infty$, the same reduction gives $\classNP$-hardness within $n^{\max\{1/p, 1/2\} - \varepsilon}$ for every fixed $0 < \varepsilon < \max\{1/p, 1/2\}$ — [[HS26 - Resolving the Hardness of Approximation Factor for the Euclidean Shortest Vector Problem and More|HS26]].
- The Euclidean exponent $1/2$ is optimal unless $\classNP = \classcoNP$: at factor $c\sqrt{n}$ GapSVP lies in $\classcoNP$ ([[no-np-to-gapsvp-ar04|No Karp reduction from NP to GapSVP for γ ≥ c√n unless NP = coNP]]) — [[AR04 - Lattice Problems in NP intersect coNP|AR04]].
- Version 1 of HS26 is a preliminary draft whose main results were found by an AI model in discussion with the authors — [[HS26 - Resolving the Hardness of Approximation Factor for the Euclidean Shortest Vector Problem and More|HS26]].
