---
type: reduction
status: draft
title: "GGM ⇒ DDH"
aliases: []
id: red-ggm-to-ddh-sho97
kind: implication
hypotheses: [ggm]
conclusion: ddh
class: free
model: generic-group
source:
  - "[[Sho97 - Lower Bounds for Discrete Logarithms and Related Problems|Sho97]]"
security-loss: "advantage $O(q^2/p)$ for $q$ queries, $p$ the prime group order"
rationale:
  class: "The hypothesis is a model of computation rather than a primitive, so no black-box class applies; Sho97 bounds every generic algorithm unconditionally, which is the free class scoped by the model."
  model: "Sho97's bound holds only for generic algorithms; nothing is claimed in the standard model."
  formal: "Proved in Maurer's generic model, with group operations and equality queries on handles, for groups of prime order $p$ only: an algorithm making $m$ group operations and $e$ equality queries distinguishes DDH tuples from random tuples with advantage at most $3\\min(e, \\binom{m+5}{2})/p$."
formal:
  - theorem: CityGG.ddh
    prove2me: 7fd15683-ecca-50d6-918a-0e244df220e0
    covers: part
  - theorem: CityGG.sim
    prove2me: 95706885-be9d-5c04-85f1-2695a2b23791
---

# GGM ⇒ DDH

## Statement

In the [[generic-group-model|generic group model]], [[decisional-diffie-hellman|DDH]] is hard in groups of prime order $p$: every generic distinguisher $\calA$ between $(g, g^x, g^y, g^{xy})$ and $(g, g^x, g^y, g^z)$ making $q$ group-operation queries has $\Adv^{\text{ddh}}_{\GrGen,\calA}(\secpar) = O(q^2/p)$, so deciding DDH generically takes $\Omega(\sqrt{p})$ queries — [[Sho97 - Lower Bounds for Discrete Logarithms and Related Problems|Sho97]].

## Sketch

Treat $x, y, z$ as indeterminates, answer group-oracle queries with random labels, and record the affine polynomial each label represents; in the real world substitute $z = xy$, giving polynomials of degree at most $2$. Choosing the point only after the adversary halts, the two worlds are simulated identically unless two distinct recorded polynomials agree at it, probability at most $2/p$ per pair over $O(q^2)$ pairs.

## Notes

- The bound needs a group order with no small prime factor, and a generic algorithm. For a prime $r$ dividing the group order $p$, raising the tuple to the power $p/r$ and testing $z \equiv xy \pmod r$ is a generic distinguisher with advantage $1 - 1/r$ after $O(r + \log p)$ group operations, and a symmetric pairing, which is not a generic operation, decides DDH in a group of prime order $p$ with advantage $1 - 1/p$ ([[decisional-diffie-hellman#attacks|DDH attacks]]) — standard.
