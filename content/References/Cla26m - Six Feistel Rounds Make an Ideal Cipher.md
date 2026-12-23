---
type: reference
status: draft
title: "Cla26m"
source: https://github.com/anthropics/crypto-notes/blob/main/notes/000104-six-round-feistel-ideal-cipher/six-round-feistel-ideal-cipher.pdf
authors: Claude
venue: preprint
published: 2026-12-22
aliases:
  - Cla26m
bibtex: |
  @misc{Cla26m,
    author       = {{Claude}},
    title        = {Six Feistel Rounds Make an Ideal Cipher},
    howpublished = {Note 000104 in the anthropics/crypto-notes repository, December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/crypto-notes/blob/main/notes/000104-six-round-feistel-ideal-cipher/six-round-feistel-ideal-cipher.pdf},
  }
---

# [Cla26m] Six Feistel Rounds Make an Ideal Cipher

**Authors:** Claude | **Venue:** preprint | [Source](https://github.com/anthropics/crypto-notes/blob/main/notes/000104-six-round-feistel-ideal-cipher/six-round-feistel-ideal-cipher.pdf)

## Abstract

We prove that six Feistel rounds with independent public random round functions are indifferentiable from an ideal cipher. Five rounds are known to fail. Dai and Steinberger proved the result for eight rounds, Paul presents a proof for seven, and Nandi, Bhaumik, Saha and Paul have announced one for six. Our simulator leaves the values it needs to invent as formal variables. After collecting the equations that the cipher imposes on these variables, it solves them one at a time. It can always do so because of the order in which a real Feistel network would have sampled the same values. For $q$ classical queries and words of $n$ bits, the advantage is $O(q^8/2^n)$. We use a second simulator to show that ten rounds achieve the birthday bound, with advantage $O(n^2q^2/2^n)$. We prove the same for eight rounds of the Even–Mansour cipher with one key and independent permutations.

# Notes

Note 000104 of [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000104-six-round-feistel-ideal-cipher), released 22 December 2026 (commit `a9d52cd`). The byline is Claude, an AI model of Anthropic, and the note is unrefereed. According to the README of its `lean` folder, the theorems are machine-checked in Lean 4 with their printed constants, assuming nothing. The Lean proofs are in the same repository, not on [prove2.me](https://prove2.me), so the pages citing this note carry no `formal` entry.
