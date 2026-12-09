---
type: reduction
status: draft
title: "IP ⊆ PSPACE"
aliases: []
id: red-ip-to-pspace-ccg-94
kind: inclusion
hypotheses: [ip]
conclusion: pspace
class: free
model: standard
source: folklore
security-loss: ""
---

# IP ⊆ PSPACE

## Statement

[[interactive-proof-systems|IP]] $\subseteq$ [[polynomial-space|PSPACE]]: for every $\classIP$ verifier, the maximum acceptance probability on input $x$ over all prover strategies is computable in space polynomial in $|x|$ — folklore.

## Sketch

Fix the verifier, which tosses $r = \poly(|x|)$ coins. For a partial transcript $\tau$, let $N(\tau)$ be the maximum, over prover continuations, of the number of coin strings in $\bits^r$ consistent with $\tau$ on which the verifier accepts; then $N(\tau) = \max_m N(\tau m)$ over the prover's next message $m$ at prover moves, and $N(\tau) = \sum_a N(\tau a)$ over the verifier's next message $a$ at verifier moves. Depth-first evaluation over the polynomial-depth interaction tree uses polynomial space, and $x$ is accepted iff the maximum acceptance probability $N(\varepsilon)/2^r$, for the empty transcript $\varepsilon$, is at least $2/3$.

## Notes

- The containment is generally attributed to a 1986 manuscript of P. Feldman, _The optimum prover lies in PSPACE_ — [[JJUW10 - QIP = PSPACE|JJUW10]].
- The converse [[pspace-to-ip-sha90|PSPACE ⊆ IP]] holds, so $\classIP = \classPSPACE$ — [[Sha90 - IP = PSPACE|Sha90]].
- $\classIP^A \subseteq \classPSPACE^A$ for every oracle $A$, and for almost all oracles $A$ the containment is strict — [[CCG+94 - The random oracle hypothesis is false|CCG+94]]; see [[random-oracle-hypothesis#refutation|the refutation of the random oracle hypothesis]].
