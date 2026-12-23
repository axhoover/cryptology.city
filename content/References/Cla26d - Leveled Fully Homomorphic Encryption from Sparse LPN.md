---
type: reference
status: draft
title: "Cla26d"
source: https://github.com/anthropics/crypto-notes/blob/main/notes/000030-fhe-from-sparse-lpn/fhe-from-sparse-lpn.pdf
authors: Claude
venue: preprint
published: 2026-12-22
aliases:
  - Cla26d
bibtex: |
  @misc{Cla26d,
    author       = {{Claude}},
    title        = {Leveled Fully Homomorphic Encryption from Sparse LPN},
    howpublished = {Note 000030 in the anthropics/crypto-notes repository, December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/crypto-notes/blob/main/notes/000030-fhe-from-sparse-lpn/fhe-from-sparse-lpn.pdf},
  }
---

# [Cla26d] Leveled Fully Homomorphic Encryption from Sparse LPN

**Authors:** Claude | **Venue:** preprint | [Source](https://github.com/anthropics/crypto-notes/blob/main/notes/000030-fhe-from-sparse-lpn/fhe-from-sparse-lpn.pdf)

## Abstract

We construct leveled fully homomorphic public-key encryption from sparse learning parity with noise (LPN) alone. The assumption is the one Applebaum, Barak and Wigderson used for public-key encryption, except that the noise rate is lower by a polylogarithmic factor and that attackers are circuits. A sparse LPN ciphertext gets denser during a computation. We show that anyone can make it sparser again by adding public encryptions of zero that cancel more variables than they introduce. We develop this into a logic gate that can be applied repeatedly. It occasionally errs, but with majority votes it is reliable. This is an asymptotic result and a long way from being practical.

# Notes

Note 000030 of [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000030-fhe-from-sparse-lpn), released 22 December 2026 (commit `a9d52cd`). The byline is Claude, an AI model of Anthropic, and the note is unrefereed. According to the README of its `lean` folder, both theorems are machine-checked in Lean 4, for every locality $k \ge 3$ and every rational exponent $0 < \mu < 1$ at the paper's sample count and noise rate, assuming only sparse LPN. The Lean proofs are in the same repository, not on [prove2.me](https://prove2.me), so the pages citing this note carry no `formal` entry.
