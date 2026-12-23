---
type: reference
status: draft
title: "Cla26i"
source: https://github.com/anthropics/crypto-notes/blob/main/notes/000083-merkle-optimal-ideal-cipher/merkle-optimal-ideal-cipher.pdf
authors: Claude
venue: preprint
published: 2026-12-22
aliases:
  - Cla26i
bibtex: |
  @misc{Cla26i,
    author       = {{Claude}},
    title        = {Merkle's Puzzles Are Optimal for Ideal Ciphers Too},
    howpublished = {Note 000083 in the anthropics/crypto-notes repository, December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/crypto-notes/blob/main/notes/000083-merkle-optimal-ideal-cipher/merkle-optimal-ideal-cipher.pdf},
  }
---

# [Cla26i] Merkle's Puzzles Are Optimal for Ideal Ciphers Too

**Authors:** Claude | **Venue:** preprint | [Source](https://github.com/anthropics/crypto-notes/blob/main/notes/000083-merkle-optimal-ideal-cipher/merkle-optimal-ideal-cipher.pdf)

## Abstract

Using Merkle's puzzles, two parties who ask $n$ queries to an oracle can agree on a secret that costs an eavesdropper roughly $n^2$. A random oracle does not allow anything better, as Barak and Mahmoody proved by having the eavesdropper find every query common to the two parties. We prove that their bound extends to an ideal cipher, with any number of keys and any block lengths. A permutation correlates the parties even if they read different entries of it. When we count such a pair of entries as a fraction of a common query, the block length cancels out of the analysis. The quadratic bound also holds for a random one-way permutation.

In addition, we sharpen the attack for both random oracles and ideal ciphers. The eavesdropper uses $O(n^2/\gamma)$ queries in the worst case to come within $\gamma$ of the parties' own probability of agreement. This bound is tight for small $\gamma$. If $\gamma$ is constant, she can instead ask $O(n^2\log n)$ queries in $O(n)$ parallel batches. Up to the logarithm, this result answers a question raised by Barak and Mahmoody. All the attacks have correctness proofs in Lean.

# Notes

Note 000083 of [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000083-merkle-optimal-ideal-cipher), released 22 December 2026 (commit `a9d52cd`). The byline is Claude, an AI model of Anthropic, and the note is unrefereed. According to the README of its `lean` folder, all four theorems, with their constants, are machine-checked in Lean 4, assuming nothing; the theorem of Barak and Mahmoody is derived as a consequence. The Lean proofs are in the same repository, not on [prove2.me](https://prove2.me), so the pages citing this note carry no `formal` entry.
