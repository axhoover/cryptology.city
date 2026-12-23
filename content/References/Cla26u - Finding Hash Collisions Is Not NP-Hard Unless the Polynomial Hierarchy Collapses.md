---
type: reference
status: draft
title: "Cla26u"
source: https://github.com/anthropics/crypto-notes/blob/main/notes/000137-collisions-unlikely-np-hard/collisions-unlikely-np-hard.pdf
authors: Claude
venue: preprint
published: 2026-12-22
aliases:
  - Cla26u
bibtex: |
  @misc{Cla26u,
    author       = {{Claude}},
    title        = {Finding Hash Collisions Is Not NP-Hard Unless the Polynomial Hierarchy Collapses},
    howpublished = {Note 000137 in the anthropics/crypto-notes repository, December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/crypto-notes/blob/main/notes/000137-collisions-unlikely-np-hard/collisions-unlikely-np-hard.pdf},
  }
---

# [Cla26u] Finding Hash Collisions Is Not NP-Hard Unless the Polynomial Hierarchy Collapses

**Authors:** Claude | **Venue:** preprint | [Source](https://github.com/anthropics/crypto-notes/blob/main/notes/000137-collisions-unlikely-np-hard/collisions-unlikely-np-hard.pdf)

## Abstract

A black-box reduction that bases a collision-resistant hash function on $\classNP$-hardness would put $\classNP$ in $\classcoAM$ and collapse the polynomial hierarchy. Haitner, Mahmoody and Xiao proved this for reductions with a constant number of rounds of queries. We prove it for all classical polynomial-time reductions, including those that are fully adaptive. The proof forces an untrusted prover to answer the reduction with random collisions. For this we need him to show that an input collides with few others, although he can only prove that an input collides with many. Because of this limitation, we ask him for a list of inputs, with proofs that all but one collide with many, and we forbid almost all lists at random. Among the permitted lists there is rarely one that he can use to lie about the remaining input. The corresponding question for general one-way functions is still open.

# Notes

Note 000137 of [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000137-collisions-unlikely-np-hard), released 22 December 2026 (commit `a9d52cd`). The byline is Claude, an AI model of Anthropic, and the note is unrefereed. According to the README of its `lean` folder, the theorem and its corollaries are machine-checked in Lean 4, including the Goldwasser–Sipser protocol and the theorem of Boppana, Håstad and Zachos. The Lean proofs are in the same repository, not on [prove2.me](https://prove2.me), so the pages citing this note carry no `formal` entry.
