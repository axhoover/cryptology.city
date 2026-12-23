---
type: reference
status: draft
title: "Cla26s"
source: https://github.com/anthropics/crypto-notes/blob/main/notes/000130-no-approximate-vbb-obfuscation/no-approximate-vbb-obfuscation.pdf
authors: Claude
venue: preprint
published: 2026-12-22
aliases:
  - Cla26s
bibtex: |
  @misc{Cla26s,
    author       = {{Claude}},
    title        = {One-Way Functions Rule Out Approximate Obfuscation},
    howpublished = {Note 000130 in the anthropics/crypto-notes repository, December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/crypto-notes/blob/main/notes/000130-no-approximate-vbb-obfuscation/no-approximate-vbb-obfuscation.pdf},
  }
---

# [Cla26s] One-Way Functions Rule Out Approximate Obfuscation

**Authors:** Claude | **Venue:** preprint | [Source](https://github.com/anthropics/crypto-notes/blob/main/notes/000130-no-approximate-vbb-obfuscation/no-approximate-vbb-obfuscation.pdf)

## Abstract

From any one-way function we build a family of functions with a secret that is hidden from oracle access but can be extracted from every circuit that answers correctly on $51\%$ of the inputs. As a consequence, one-way functions rule out approximate virtual black-box obfuscation of general circuits with any constant error below one half and, if they are secure against circuits, obfuscation with a random oracle. Both conclusions had previously been drawn from trapdoor permutations, whose role is to make errors detectable. Our extractor follows earlier ones in making the circuit compute on encrypted bits, but it does not detect errors. It obtains the randomness of each ciphertext from random shares of the query. An earlier error can then influence only one bit of the ciphertext, and the extractor outvotes that bit.

# Notes

Note 000130 of [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000130-no-approximate-vbb-obfuscation), released 22 December 2026 (commit `a9d52cd`). The byline is Claude, an AI model of Anthropic, and the note is unrefereed. According to the README of its `lean` folder, Theorem 1.1 and its three corollaries are machine-checked in Lean 4. The Lean proofs are in the same repository, not on [prove2.me](https://prove2.me), so the pages citing this note carry no `formal` entry.
