---
type: reduction
status: draft
title: "GGM ⇒ DLOG"
aliases: []
id: red-ggm-to-dlog-sho97
kind: implication
hypotheses: [ggm]
conclusion: dlog
class: free
model: generic-group
source:
  - "[[Sho97 - Lower Bounds for Discrete Logarithms and Related Problems|Sho97]]"
security-loss: "success probability $O(q^2/p)$ for $q$ queries, $p$ the largest prime factor of the group order"
rationale:
  class: "The hypothesis is a model of computation rather than a primitive, so no black-box class applies; Sho97 bounds every generic algorithm unconditionally, which is the free class scoped by the model."
  model: "Sho97's bound holds only for generic algorithms; nothing is claimed in the standard model."
  formal: "Proved in Maurer's generic model, with group operations and equality queries on handles, for groups of prime order $p$ only: an algorithm making $m$ group operations and $e$ equality queries outputs the logarithm with probability at most $(\\min(e, \\binom{m+3}{2}) + 1)/p$, so success probability $1/2$ needs $p \\le (m+3)^2$, and for every $e < p$ some algorithm with $e + 1$ group operations and $e$ equality queries succeeds with probability exactly $(e+1)/p$."
formal:
  - theorem: CityGG.main
    prove2me: acd82e49-cd83-5d71-b852-9287cedc2356
    covers: part
  - theorem: CityGG.dlog
    prove2me: cd9091d8-5e69-58f9-9800-78191b33a6b9
  - theorem: CityGG.dlog_tight
    prove2me: 5383b591-a869-5990-b853-4db6cd48b275
  - theorem: CityGG.sim
    prove2me: 95706885-be9d-5c04-85f1-2695a2b23791
---

# GGM ⇒ DLOG

## Statement

In the [[generic-group-model|generic group model]], every generic algorithm making $q$ group-operation queries in a cyclic group of order $n$ computes $x$ from $(g, g^x)$ with probability $O(q^2/p)$, where $p$ is the largest prime dividing $n$, so solving [[discrete-logarithm|DLOG]] generically takes $\Omega(\sqrt{p})$ queries, matching Pohlig–Hellman combined with baby-step giant-step or Pollard rho — [[Sho97 - Lower Bounds for Discrete Logarithms and Related Problems|Sho97]].

## Sketch

For prime $n = p$, treat $x$ as an indeterminate, answer group-oracle queries with random labels, record the affine polynomial $a + bx$ each label represents, and choose $x$ only after the adversary halts. Its view is then independent of $x$, and it wins only if two distinct recorded polynomials agree at $x$ (probability at most $1/p$ per pair, $O(q^2)$ pairs) or its output equals $x$ (probability $1/p$). For composite $n$, give the adversary $x \bmod n/p^e$ for free, $p^e$ the largest power of $p$ dividing $n$, and run the same argument over $\ZZ_{p^e}$, where a nonzero affine polynomial vanishes at a uniform point with probability at most $1/p$.

## Notes

- For prime $n = p$ and an algorithm making $q$ queries in the [[generic-group-model#discrete-logarithm-game|generic discrete-logarithm game]], the success probability is at most $\big(\binom{q+2}{2} + 1\big)/p$: at most $q + 2$ affine polynomials are recorded, each pair of distinct ones agrees at $x$ with probability at most $1/p$, and the final output equals $x$ with probability $1/p$ — standard.
