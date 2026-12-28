---
type: reduction
status: draft
title: "Linear SS ⇒ IT-PIR"
aliases: []
id: red-ss-to-it-pir-cgks98
kind: implication
hypotheses: [linear-secret-sharing-scheme]
conclusion: it-pir
class: unstated
model: standard
source:
  - "[[CGKS98 - Private information retrieval|CGKS98]]"
security-loss: "none: privacy is perfect, each server's view being independent of $i$"
rationale:
  formal: "The Lean proves that for all $d, \\ell$ the CGKS cube scheme on $[\\ell]^d$ with $2^d$ servers is perfectly correct and perfectly private with total communication exactly $2^d(d\\ell+1)$ bits ($d = 1$ is the two-server scheme with $O(n)$ communication), and that the covering-code two-server simulation of the $d = 3$ scheme is perfectly correct and perfectly private with $12\\ell + 2$ bits for $n \\le \\ell^3$, hence $O(n^{1/3})$."
formal:
  - theorem: CityITPIR.two_server_cube_root
    prove2me: e1aaac5f-877e-579c-8013-2fc6de298776
    covers: statement
  - theorem: CityITPIR.cube
    prove2me: 6a0cc92a-6ace-596d-b865-cd729c2c6089
  - theorem: CityITPIR.cgks2_spec
    prove2me: 4ea7b5b2-49db-510c-8fe8-2bac2011b349
---

# Linear SS ⇒ IT-PIR

## Statement

For a database $D \in \bits^n$, the client secret-shares its index $i$: with two servers it picks a uniformly random $S \subseteq [n]$ and sends $S$ to one and $S \triangle \{i\}$ to the other — an additive $(2,2)$ [[secret-sharing#linear-secret-sharing-schemes-lsss|linear secret sharing]] of the characteristic vector of $i$ over $\FF_2$ — and each server returns the XOR of the database bits it indexes, so the XOR of the two answers is $D[i]$. Each server's view is a uniformly random subset independent of $i$, so privacy against each non-colluding server is perfect; this is information-theoretic two-server [[multi-server-private-information-retrieval|PIR]] with $O(n)$ communication. Arranging $D$ as a $d$-dimensional cube and sharing each coordinate separately gives $2^d$ servers with $O(n^{1/d})$ communication for constant $d$, and a covering-code argument lets two servers simulate the $d = 3$ scheme with $O(n^{1/3})$ communication, still perfectly correct and perfectly private — [[CGKS98 - Private information retrieval|CGKS98]].

## Sketch

Linearity keeps the answers short: a server holding a share $q$ of the characteristic vector $e_i$ returns $\langle q, D \rangle$, and linear reconstruction applied to the answers gives $\langle e_i, D \rangle = D[i]$; XOR sharing is the $\FF_2$ case.
