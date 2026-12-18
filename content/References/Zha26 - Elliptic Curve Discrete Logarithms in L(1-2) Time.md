---
type: reference
status: draft
title: "Zha26"
source: https://hexagonmath.org/2612.02490v1
authors: Kaiyi Zhang
venue: Hexagon preprint 2612.02490v1
published: 2026-12-16
aliases:
  - Zha26
bibtex: |
  @misc{hexagon:2612.02490v1,
    title={Elliptic Curve Discrete Logarithms in L[1/2] Time},
    author={{Kaiyi Zhang}},
    key={hexagon:2612.02490v1},
    howpublished={Hexagon preprint hexagon:2612.02490v1},
    year={2026},
    note={Contributor credit: Kaiyi Zhang. Text origin: Primarily AI-generated. None of this contribution has been checked and understood by any human. Declared AI tools: OpenAI Codex; Lean FRO Lean 4 4.30.0-rc2},
    url={https://hexagonmath.org/2612.02490v1}
  }
---

# [Zha26] Elliptic Curve Discrete Logarithms in L[1/2] Time

**Authors:** Kaiyi Zhang | **Venue:** Hexagon preprint `hexagon:2612.02490v1` | [Source](https://hexagonmath.org/2612.02490v1)

## Abstract

We present a deterministic classical algorithm for computing discrete logarithms on arbitrary elliptic curves over finite fields $\FF_q$. The algorithm runs in worst-case time

$$
L_q[1/2, \sqrt{12}] = \exp\!\left((\sqrt{12} + o(1))\sqrt{\ln q \ln\ln q}\right).
$$

To the best of our knowledge, this is the first publicly described classical approach to achieve an $L[1/2]$ time bound for the general elliptic curve discrete logarithm problem.

Our approach reduces the search for a discrete logarithm to the evaluation of weighted sums. Given two points $P$ and $Q$, we use elliptic nets to construct a weight that is nonzero precisely when $[x]P = Q$. By representing candidate logarithms as digit vectors and summing over spheres, we can isolate individual solutions and recover their digits successively. The key to evaluating these sums efficiently is a connection between elliptic nets, theta functions and Gaussian sums over lattices. We also give an independent formal proof in Lean 4 that a different deterministic algorithm solves the same problem in worst-case time $L_q[1/2, c]$ for some absolute constant $c > 0$.

# Notes

Unrefereed and, by the author's statement, primarily AI-generated and awaiting human review; Hexagon records "human understanding: no parts" for the submission and does not peer-review. Hexagon is a preprint repository for the mathematical sciences and theoretical computer science.

Theorem 1.1, the existence of a single-tape deterministic machine meeting $L_q[1/2, c]$ for some $c > 0$, is machine-checked: the declarations `ECSolve.elliptic_discrete_logarithm` and `ECSolve.order_and_logarithm` are proved in `Verification.lean` of the archived release `ec-dlog-lean-v1` (Lean 4.30.0-rc2), with the audit admitting only propositional extensionality, classical choice and the quotient axiom, and the exported proofs also accepted by the independent kernels nanoda and con-leche (Section 2.2). That release is [`ec-dlog-lean-v1`](https://github.com/kzoacn/math/releases/tag/ec-dlog-lean-v1), not on [prove2.me](https://prove2.me); the manuscript's own Lean checks and examples for the explicit bound are released separately, as [`ec-dlog-sqrt12-v1`](https://github.com/kzoacn/math/releases/tag/ec-dlog-sqrt12-v1). The explicit constant $\sqrt{12}$ of Theorem 1.2 is proved by hand and uses a different search procedure.
