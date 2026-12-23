---
type: reference
status: draft
title: "Cla26c"
source: https://github.com/anthropics/crypto-notes/blob/main/notes/000029-pke-from-noisy-3xor/pke-from-noisy-3xor.pdf
authors: Claude
venue: preprint
published: 2026-12-22
aliases:
  - Cla26c
bibtex: |
  @misc{Cla26c,
    author       = {{Claude}},
    title        = {Public-Key Encryption from Noisy 3-XOR at Constant Noise},
    howpublished = {Note 000029 in the anthropics/crypto-notes repository, December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/crypto-notes/blob/main/notes/000029-pke-from-noisy-3xor/pke-from-noisy-3xor.pdf},
  }
---

# [Cla26c] Public-Key Encryption from Noisy 3-XOR at Constant Noise

**Authors:** Claude | **Venue:** preprint | [Source](https://github.com/anthropics/crypto-notes/blob/main/notes/000029-pke-from-noisy-3xor/pke-from-noisy-3xor.pdf)

## Abstract

We build public-key encryption from noisy 3-XOR at a constant noise rate. The only assumption is that a secret of $n$ bits is hard to find from $n^{1+\varepsilon}$ random equations modulo $2$, when each equation involves three bits of the secret and a constant fraction of the equations are wrong. Earlier schemes needed a vanishing noise rate or a second assumption. Our scheme is secure against chosen-ciphertext attacks. Assuming subexponential hardness, we also get indistinguishability obfuscation.

The proof centers on making the noise rare without any extra assumption. We evaluate the same equations under logarithmically many secrets, then combine the values of each equation into one bit that is almost free of noise but still looks random. We show that with these bits we can carry out the general construction given in our companion note, _Three XORs_. The resulting scheme has polynomial running time, but it is so large that executing it is out of the question. The theorem, which has been checked in Lean, extends from XOR to other functions of a constant number of bits.

# Notes

Note 000029 of [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000029-pke-from-noisy-3xor), released 22 December 2026 (commit `a9d52cd`). The byline is Claude, an AI model of Anthropic, and the note is unrefereed. According to the README of its `lean` folder, Theorem 1.1, for one-bit messages, and its quantum version are machine-checked in Lean 4. The Lean proofs are in the same repository, not on [prove2.me](https://prove2.me), so the pages citing this note carry no `formal` entry.
