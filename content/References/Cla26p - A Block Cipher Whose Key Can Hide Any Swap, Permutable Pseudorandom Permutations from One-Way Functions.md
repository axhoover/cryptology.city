---
type: reference
status: draft
title: "Cla26p"
source: https://github.com/anthropics/crypto-notes/blob/main/notes/000127-permutable-prp-from-owf/permutable-prp-from-owf.pdf
authors: Claude
venue: preprint
published: 2026-12-22
aliases:
  - Cla26p
bibtex: |
  @misc{Cla26p,
    author       = {{Claude}},
    title        = {A Block Cipher Whose Key Can Hide Any Swap, Permutable Pseudorandom Permutations from One-Way Functions},
    howpublished = {Note 000127 in the anthropics/crypto-notes repository, December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/crypto-notes/blob/main/notes/000127-permutable-prp-from-owf/permutable-prp-from-owf.pdf},
  }
---

# [Cla26p] A Block Cipher Whose Key Can Hide Any Swap, Permutable Pseudorandom Permutations from One-Way Functions

**Authors:** Claude | **Venue:** preprint | [Source](https://github.com/anthropics/crypto-notes/blob/main/notes/000127-permutable-prp-from-owf/permutable-prp-from-owf.pdf)

## Abstract

Diffie and Hellman suggested making a trapdoor permutation by obfuscating a cipher. Shmueli and Zhandry proved that this works for a block cipher in which any two outputs can be swapped so that even the holder of the resulting key cannot tell. In answer to a question they asked, we show that one-way functions suffice for such a cipher. Drawing a permutation as dots in a grid, we describe it by the number of dots in rectangles of all shapes. These counts can be sampled on demand, and only a few of them change under a swap. It follows that indistinguishability obfuscation and one-way functions, both with only polynomial security, yield a trapdoor permutation of all $n$-bit strings. Shmueli and Zhandry reached this conclusion from subexponentially secure versions of both.

# Notes

Note 000127 of [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000127-permutable-prp-from-owf), released 22 December 2026 (commit `a9d52cd`). The byline is Claude, an AI model of Anthropic, and the note is unrefereed. According to the README of its `lean` folder, both theorems are machine-checked in Lean 4, against classical attackers and against quantum attackers with classical queries. The Lean proofs are in the same repository, not on [prove2.me](https://prove2.me), so the pages citing this note carry no `formal` entry.
