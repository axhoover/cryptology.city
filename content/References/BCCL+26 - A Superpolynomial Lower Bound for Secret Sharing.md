---
type: reference
status: stub
title: "BCCL+26"
source: https://hexagonmath.org/2612.04433v1
authors: Jarosław Błasiok, Jeffrey Champion, Valerio Cini, Paul Lou, Giulio Malavolta
venue: Hexagon preprint 2612.04433v1
published: 2026-12-19
aliases:
  - BCCL+26
bibtex: |
  @misc{hexagon:2612.04433v1,
    title={A Superpolynomial Lower Bound for Secret Sharing},
    author={{Jarosław Błasiok} and {Jeffrey Champion} and {Valerio Cini} and {Paul Lou} and {Giulio Malavolta}},
    key={hexagon:2612.04433v1},
    howpublished={Hexagon preprint hexagon:2612.04433v1},
    year={2026},
    note={Contributor credit: Jarosław Błasiok; Jeffrey Champion; Valerio Cini; Paul Lou; Giulio Malavolta. Text origin: Primarily AI-generated. Some parts of this contribution, but not all, have been checked and understood by a human},
    url={https://hexagonmath.org/2612.04433v1}
  }
---

# [BCCL+26] A Superpolynomial Lower Bound for Secret Sharing

**Authors:** Jarosław Błasiok, Jeffrey Champion, Valerio Cini, Paul Lou, Giulio Malavolta | **Venue:** Hexagon preprint `hexagon:2612.04433v1` | [Source](https://hexagonmath.org/2612.04433v1)

## Abstract

We prove that sharing a single bit can require superpolynomially large shares, answering an open question of Beimel (2011). More generally, for every sufficiently large $n$, we construct a monotone access structure on $n$ parties such that every perfect secret-sharing scheme with secret $S$ and shares $X_1,\ldots,X_n$ satisfies

$$
\max_{i\in[n]} H(X_i) \ge n^{(1/2-o(1))\log_2\log_2 n}\,H(S).
$$

Our result holds for arbitrary discrete secrets of finite positive entropy, without any linearity or computational restrictions. This raises the lower bound on the worst-case information ratio from linear (Williamson, 2026) to superpolynomial, even for arbitrarily long secrets.

# Notes

The preprint is unrefereed and declared primarily AI-generated: the record states that the authors set the problem, that GPT Astra 6.3 found the proof and wrote a Lean 4 formalization, and that only part of the text has been checked by a human. The formalization is registered on [Palomar](https://palomar-registry.org/entry.html?id=PALOMAR-2026-12-19-000232&version=1), not on [prove2.me](https://prove2.me), so pages citing it carry no `formal` entry.
