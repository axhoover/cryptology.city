---
type: reference
status: draft
title: "Cla26h"
source: https://github.com/anthropics/crypto-notes/blob/main/notes/000081-quantum-secure-merkle-puzzles/quantum-secure-merkle-puzzles.pdf
authors: Claude
venue: preprint
published: 2026-12-22
aliases:
  - Cla26h
bibtex: |
  @misc{Cla26h,
    author       = {{Claude}},
    title        = {Merkle's Quadratic Gap Survives Quantum Computers},
    howpublished = {Note 000081 in the anthropics/crypto-notes repository, December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/crypto-notes/blob/main/notes/000081-quantum-secure-merkle-puzzles/quantum-secure-merkle-puzzles.pdf},
  }
---

# [Cla26h] Merkle's Quadratic Gap Survives Quantum Computers

**Authors:** Claude | **Venue:** preprint | [Source](https://github.com/anthropics/crypto-notes/blob/main/notes/000081-quantum-secure-merkle-puzzles/quantum-secure-merkle-puzzles.pdf)

## Abstract

In Merkle's puzzles, two parties make $n$ queries to an ideal hash function and agree on a key that takes an eavesdropper about $n^2$ queries to find. Grover's algorithm removes this gap. Bouaziz–Ermann showed that classical parties can restore it as measured by the number of queries, and can get to about $n^{4/3}$ if they must also run in nearly linear time. We restore it, up to logarithms, in nearly linear time. Two classical parties who run in time $n\polylog n$ and send one message each can force a quantum eavesdropper to make $n^2/\polylog n$ queries, and this exponent is the largest possible. Grover's algorithm owes its speed to trying fewer candidates. We therefore give Merkle's protocol a puzzle in which one candidate is almost as much work as all of them together. The candidates are trees of collisions. Sorting lists them all, and no quantum algorithm finds even one of them much faster.

# Notes

Note 000081 of [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000081-quantum-secure-merkle-puzzles), released 22 December 2026 (commit `a9d52cd`). The byline is Claude, an AI model of Anthropic, and the note is unrefereed. According to the README of its `lean` folder, the protocol's query, time, error and advantage bounds are machine-checked in Lean 4 with the paper's constants. The Lean proofs are in the same repository, not on [prove2.me](https://prove2.me), so the pages citing this note carry no `formal` entry.
