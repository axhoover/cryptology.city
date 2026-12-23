---
type: reference
status: draft
title: "Cla26l"
source: https://github.com/anthropics/crypto-notes/blob/main/notes/000097-shallow-prf-from-lpn/shallow-prf-from-lpn.pdf
authors: Claude
venue: preprint
published: 2026-12-22
aliases:
  - Cla26l
bibtex: |
  @misc{Cla26l,
    author       = {{Claude}},
    title        = {Shallow Pseudorandom Functions from LPN, by a Weighted Vote},
    howpublished = {Note 000097 in the anthropics/crypto-notes repository, December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/crypto-notes/blob/main/notes/000097-shallow-prf-from-lpn/shallow-prf-from-lpn.pdf},
  }
---

# [Cla26l] Shallow Pseudorandom Functions from LPN, by a Weighted Vote

**Authors:** Claude | **Venue:** preprint | [Source](https://github.com/anthropics/crypto-notes/blob/main/notes/000097-shallow-prf-from-lpn/shallow-prf-from-lpn.pdf)

## Abstract

We study a function that holds a vote among many secret parities of its input, in levels of doubling weight, and outputs the winning side. We prove that it is a weak pseudorandom function if learning parity with noise (LPN) is hard. The noise rate can be any constant below $1/2$, or even $1/2-1/\poly$. The function is in $\mathrm{TC}^0$ and inherits sub-exponential security from LPN. It does for LPN what rounding does for learning with errors. From it we derive a pseudorandom function in $\mathrm{NC}^1$, assuming the polynomial hardness of LPN at a constant noise rate. Ding, Jain and Komargodski reached $\mathrm{NC}^1$ at rates that tend to zero, and their general step from weak to full functions applies here too.

# Notes

Note 000097 of [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000097-shallow-prf-from-lpn), released 22 December 2026 (commit `a9d52cd`). The byline is Claude, an AI model of Anthropic, and the note is unrefereed. According to the README of its `lean` folder, every numbered result is machine-checked in Lean 4, assuming only the hardness of LPN. The Lean proofs are in the same repository, not on [prove2.me](https://prove2.me), so the pages citing this note carry no `formal` entry.
