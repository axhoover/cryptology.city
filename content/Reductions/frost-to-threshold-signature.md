---
type: reduction
status: draft
title: "FROST ⇒ Threshold signature"
aliases: []
id: red-frost-to-threshold-signature
kind: implication
hypotheses: [frost]
conclusion: threshold-signature
class: fully-black-box
model: standard
source: folklore
security-loss: "none"
rationale:
  class: "The construction is the identity on schemes, and the reduction forwards any forger unchanged."
  formal: "Only perfect correctness is formalized: for $n$ the prime secp256k1 group order, any $\\ZZ_n$-module, identifiers in $S$ below $n$ (so distinct modulo $n$), and a polynomial of degree below $|S|$, responses that pass the share checks with the Lagrange coefficients over $S$ aggregate to a valid response for the key $f(0)G$. Unforgeability is not formalized."
formal:
  - theorem: BitcoinMuSig.frost_correct
    prove2me: 0d65ecc7-5933-4013-8bc0-fd2cee42cb9f
    covers: part
---

# FROST ⇒ Threshold signature

## Statement

[[threshold-signature#frost|FROST]] with trusted-dealer key generation, if unforgeable against static corruption of $t$ parties for all polynomials $n$ and $t$ with $1 \le t < n$, is a [[threshold-signature|threshold signature scheme]], with the same advantage for every forger; it is perfectly correct, since honest shares pass their checks and combine into $(R, z)$ with $g^z = R Y^c$ — folklore.
