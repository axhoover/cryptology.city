---
type: reference
status: stub
title: "AHY26"
source: https://eprint.iacr.org/2026/3307
authors: Josh Alman, Yizhi Huang, Kevin Yeo
venue: ePrint 2026
published: 2026-12-11
aliases:
  - AHY26
bibtex: |
  @misc{AHY26,
    author       = {Josh Alman and Yizhi Huang and Kevin Yeo},
    title        = {$t$-Private, $(t+1)$-Server {PIR} with Subpolynomial Communication},
    howpublished = {Cryptology ePrint Archive, Paper 2026/3307},
    year         = {2026},
    url          = {https://eprint.iacr.org/2026/3307}
  }
---

# [AHY26] $t$-Private, $(t+1)$-Server PIR with Subpolynomial Communication

**Authors:** Josh Alman, Yizhi Huang, Kevin Yeo | **Venue:** ePrint 2026 | [Source](https://eprint.iacr.org/2026/3307)

## Abstract

We study private information retrieval (PIR) where $k \ge 2$ servers each hold an $n$-bit database and a client wishes to privately retrieve one of the entries. A PIR protocol is information-theoretically $t$-private if the view of any $t < k$ servers remains distributionally independent from the client's queried entry. The work of Dvir and Gopi [STOC '15] presented a $1$-private, $2$-server PIR with $2^{O(\sqrt{\log n \log\log n})}$ communication that is subpolynomial in the database size $n$. For $t \ge 2$, one can obtain a $t$-private, $2^t$-server PIR with subpolynomial communication using the privacy amplification of Barkol, Ishai and Weinreb [APPROX-RANDOM '07]. It remained open whether one can construct $t$-private PIR with subpolynomial communication using fewer than $2^t$ servers.

In this paper, we present a new construction for PIR that obtains subpolynomial communication for any privacy threshold $t$ using the minimal number of servers. For any fixed $t \ge 2$, we obtain a $t$-private, $(t+1)$-server PIR protocol using $2^{O(\sqrt{\log n \log\log n})}$ communication. To obtain our constructions, we present a new $t$-private, $(t+1)$-party secret sharing scheme with more general share conversions compatible with PIR. Our new scheme is non-linear to bypass the impossibilities of Alon [ePrint '26]. Furthermore, we show that our schemes enable sharing constant-degree functions used to represent inner products of matching vectors that overcome linearity requirements in past constructions.
