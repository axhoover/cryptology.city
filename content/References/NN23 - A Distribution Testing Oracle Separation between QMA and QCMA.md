---
type: reference
status: draft
title: "NN23"
source: https://arxiv.org/abs/2210.15380
authors: Anand Natarajan, Chinmay Nirkhe
venue: CCC 2023
published: 2022-10-27
aliases:
  - NN23
bibtex: |
  @inproceedings{NN23,
    author    = {Anand Natarajan and Chinmay Nirkhe},
    title     = {A Distribution Testing Oracle Separating {QMA} and {QCMA}},
    booktitle = {38th Computational Complexity Conference (CCC 2023)},
    series    = {LIPIcs},
    volume    = {264},
    pages     = {22:1--22:27},
    year      = {2023},
    url       = {https://arxiv.org/abs/2210.15380}
  }
---

# [NN23] A Distribution Testing Oracle Separation between QMA and QCMA

**Authors:** Anand Natarajan, Chinmay Nirkhe | **Venue:** CCC 2023 (_Quantum_ 2024) | [Source](https://arxiv.org/abs/2210.15380)

## Abstract

It is a long-standing open question in quantum complexity theory whether the definition of $\textit{non-deterministic}$ quantum computation requires quantum witnesses $(\textsf{QMA})$ or if classical witnesses suffice $(\textsf{QCMA})$. We make progress on this question by constructing a randomized classical oracle separating the respective computational complexity classes. Previous separations [Aaronson-Kuperberg (CCC'07), Fefferman-Kimmel (MFCS'18)] required a quantum unitary oracle. The separating problem is deciding whether a distribution supported on regular un-directed graphs either consists of multiple connected components (yes instances) or consists of one expanding connected component (no instances) where the graph is given in an adjacency-list format by the oracle. Therefore, the oracle is a distribution over $n$-bit boolean functions.
