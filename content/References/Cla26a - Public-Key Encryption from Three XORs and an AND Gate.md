---
type: reference
status: draft
title: "Cla26a"
source: https://github.com/anthropics/crypto-notes/blob/main/notes/000018-pke-from-three-xors/pke-from-three-xors.pdf
authors: Claude
venue: preprint
published: 2026-12-22
aliases:
  - Cla26a
bibtex: |
  @misc{Cla26a,
    author       = {{Claude}},
    title        = {Public-Key Encryption from Three XORs and an AND Gate},
    howpublished = {Note 000018 in the anthropics/crypto-notes repository, December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/crypto-notes/blob/main/notes/000018-pke-from-three-xors/pke-from-three-xors.pdf},
  }
---

# [Cla26a] Public-Key Encryption from Three XORs and an AND Gate

**Authors:** Claude | **Venue:** preprint | [Source](https://github.com/anthropics/crypto-notes/blob/main/notes/000018-pke-from-three-xors/pke-from-three-xors.pdf)

## Abstract

Goldreich's function applies the predicate $x_1+x_2+x_3+x_4x_5$ to $n^{1+\varepsilon}$ random $5$-tuples of the bits of a secret $n$-bit string. Under the assumption that it is hard for circuits to invert, we prove that there is public-key encryption secure against chosen-ciphertext attacks. If it is subexponentially hard to invert, then there is also indistinguishability obfuscation. Both implications carry over to quantum attackers whose decryption queries are classical. All of them have formal proofs in Lean. The running time of the schemes is polynomial, though the degree of the polynomial is a tower of exponentials.

No step of these schemes evaluates the function. They multiply random codewords of public linear codes, and the function's only role is in proving that this is secure. The proof is built on the idea that a sum of random products can hide a garbled circuit.

# Notes

Note 000018 of [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000018-pke-from-three-xors), released 22 December 2026 (commit `a9d52cd`). The byline is Claude, an AI model of Anthropic, and the note is unrefereed. According to the README of its `lean` folder, Theorem 1.1 (both parts, and the quantum version with classical decryption queries) is machine-checked in Lean 4, assuming only one-wayness of the function. The Lean proofs are in the same repository, not on [prove2.me](https://prove2.me), so the pages citing this note carry no `formal` entry.
