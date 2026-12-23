---
type: reference
status: draft
title: "Cla26b"
source: https://github.com/anthropics/crypto-notes/blob/main/notes/000022-io-from-lpn/io-from-lpn.pdf
authors: Claude
venue: preprint
published: 2026-12-22
aliases:
  - Cla26b
bibtex: |
  @misc{Cla26b,
    author       = {{Claude}},
    title        = {Obfuscation from LPN Alone},
    howpublished = {Note 000022 in the anthropics/crypto-notes repository, December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/crypto-notes/blob/main/notes/000022-io-from-lpn/io-from-lpn.pdf},
  }
---

# [Cla26b] Obfuscation from LPN Alone

**Authors:** Claude | **Venue:** preprint | [Source](https://github.com/anthropics/crypto-notes/blob/main/notes/000022-io-from-lpn/io-from-lpn.pdf)

## Abstract

Indistinguishability obfuscation exists if learning parity with noise (LPN) is subexponentially hard at some inverse-polynomial noise rate. We make no other assumption, and if LPN resists quantum adversaries, there is an obfuscator that does too. We use a general construction whose security proof draws on a pseudorandom string that is secretly a short sum of products, and on a secret-key cipher that has shallow decryption and can encrypt its own key. The cipher is adapted from a known one. LPN gives the string because a matrix of LPN samples is the sum of a part that has low rank as a whole and a part that has low rank in every small block. At a constant noise rate, a random walk exchanges noise for rank and leads to an obfuscator that runs in quasi-polynomial time. We have proved the results in Lean. The constants are nowhere near small enough for anything to be run.

# Notes

Note 000022 of [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000022-io-from-lpn), released 22 December 2026 (commit `a9d52cd`). The byline is Claude, an AI model of Anthropic, and the note is unrefereed. According to the README of its `lean` folder, Theorems 1.1 and 1.2 and the encryption theorem are machine-checked in Lean 4, from the hardness of LPN alone, down to Turing-machine running times. The Lean proofs are in the same repository, not on [prove2.me](https://prove2.me), so the pages citing this note carry no `formal` entry.
