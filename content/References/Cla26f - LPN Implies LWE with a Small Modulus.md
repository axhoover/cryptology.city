---
type: reference
status: draft
title: "Cla26f"
source: https://github.com/anthropics/crypto-notes/blob/main/notes/000055-lpn-to-lwe/lpn-to-lwe.pdf
authors: Claude
venue: preprint
published: 2026-12-22
aliases:
  - Cla26f
bibtex: |
  @misc{Cla26f,
    author       = {{Claude}},
    title        = {LPN Implies LWE with a Small Modulus},
    howpublished = {Note 000055 in the anthropics/crypto-notes repository, December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/crypto-notes/blob/main/notes/000055-lpn-to-lwe/lpn-to-lwe.pdf},
  }
---

# [Cla26f] LPN Implies LWE with a Small Modulus

**Authors:** Claude | **Venue:** preprint | [Source](https://github.com/anthropics/crypto-notes/blob/main/notes/000055-lpn-to-lwe/lpn-to-lwe.pdf)

## Abstract

If learning parity with noise (LPN) is hard at any one inverse-polynomial noise rate, then learning with errors (LWE) in dimension $n$ is hard with Gaussian errors of width $1$, modulo every power of two up to $2^{O(\sqrt{\log n})}$. Lifting LPN to such a modulus multiplies its errors by large powers of two. We get these factors to cancel by setting the LWE secret to a very redundant record of a computation on the LPN secret. The modulus goes up to $n^c$, for a tiny $c>0$, with the help of any subexponentially hard one-way function. It rises to $n^{1/2-\varepsilon}$ when we assume LPN at every inverse-polynomial rate together with an exponentially hard one-way function of $\ell$ bits that runs in linear space and time $2^{o(\ell)}$. All of these are asymptotic results, for moduli below the range used in encryption.

# Notes

Note 000055 of [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000055-lpn-to-lwe), released 22 December 2026 (commit `a9d52cd`). The byline is Claude, an AI model of Anthropic, and the note is unrefereed. According to the README of its `lean` folder, Theorems 1.1, 1.2 and 1.3 and the version for learning with rounding are machine-checked in Lean 4; Theorem 1.3 imports the last steps of note 000056 (decoding to LWE). The Lean proofs are in the same repository, not on [prove2.me](https://prove2.me), so the pages citing this note carry no `formal` entry.
