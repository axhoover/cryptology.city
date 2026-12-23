---
type: reference
status: draft
title: "Cla26e"
source: https://github.com/anthropics/crypto-notes/blob/main/notes/000053-pke-from-lpn-beyond-alekhnovich/pke-from-lpn-beyond-alekhnovich.pdf
authors: Claude
venue: preprint
published: 2026-12-22
aliases:
  - Cla26e
bibtex: |
  @misc{Cla26e,
    author       = {{Claude}},
    title        = {Public-Key Encryption from LPN beyond Alekhnovich's Barrier},
    howpublished = {Note 000053 in the anthropics/crypto-notes repository, December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/crypto-notes/blob/main/notes/000053-pke-from-lpn-beyond-alekhnovich/pke-from-lpn-beyond-alekhnovich.pdf},
  }
---

# [Cla26e] Public-Key Encryption from LPN beyond Alekhnovich's Barrier

**Authors:** Claude | **Venue:** preprint | [Source](https://github.com/anthropics/crypto-notes/blob/main/notes/000053-pke-from-lpn-beyond-alekhnovich/pke-from-lpn-beyond-alekhnovich.pdf)

## Abstract

Alekhnovich built public-key encryption from learning parity with noise (LPN) in dimension $k$ at the noise rate $k^{-1/2}$. We show that the rate $k^{-\delta}$ suffices for every $\delta>0$, assuming only polynomial hardness with polynomially many samples. Where Alekhnovich's scheme has bits and sparse noise, the new scheme has matrices and noise that keeps a low rank in sums of any length. Decryption is a rank computation and cannot fail. Most of the effort goes into proving from LPN that uniformly random noise of this kind hides a secret. The proof, combined with a theorem from a companion note, also shows that LPN implies the average-case hardness of MinRank over a wide range of parameters. The size of the keys is a polynomial with an unimaginably large exponent, so the results should be read asymptotically.

# Notes

Note 000053 of [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000053-pke-from-lpn-beyond-alekhnovich), released 22 December 2026 (commit `a9d52cd`). The byline is Claude, an AI model of Anthropic, and the note is unrefereed. According to the README of its `lean` folder, Theorems 1.2 and 7.1 are machine-checked in Lean 4; Theorem 7.1 imports one theorem from note 000068 (encryption from plain MinRank). The Lean proofs are in the same repository, not on [prove2.me](https://prove2.me), so the pages citing this note carry no `formal` entry.
