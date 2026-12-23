---
type: reference
status: draft
title: "Cla26j"
source: https://github.com/anthropics/crypto-notes/blob/main/notes/000094-sponge-quantum-indifferentiable/sponge-quantum-indifferentiable.pdf
authors: Claude
venue: preprint
published: 2026-12-22
aliases:
  - Cla26j
bibtex: |
  @misc{Cla26j,
    author       = {{Claude}},
    title        = {The Sponge Is a Random Oracle up to the Quantum Collision Attack},
    howpublished = {Note 000094 in the anthropics/crypto-notes repository, December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/crypto-notes/blob/main/notes/000094-sponge-quantum-indifferentiable/sponge-quantum-indifferentiable.pdf},
  }
---

# [Cla26j] The Sponge Is a Random Oracle up to the Quantum Collision Attack

**Authors:** Claude | **Venue:** preprint | [Source](https://github.com/anthropics/crypto-notes/blob/main/notes/000094-sponge-quantum-indifferentiable/sponge-quantum-indifferentiable.pdf)

## Abstract

We prove that the sponge with capacity $c$, over a random permutation, is indifferentiable from a random oracle up to about $2^{c/3}$ quantum evaluations of the permutation. At that point quantum collision search distinguishes the two. For the parameters of SHA3-256, our bound is $2^{167}$ evaluations; the indifferentiability bound of Alagic, Carolan, Majenz and Tokat is roughly $2^{57}$. A quantum attacker is difficult to deal with because it can erase an intermediate state of the sponge, forcing the simulator to forget the same state. By filing each state under the message that leads to it, we convert the compressed database of the permutation into that of a random oracle. Our proof also applies to prefix-free and chopped Merkle–Damg{å}rd over a random function. The simulator's running time is quadratic and can be the limiting term in a reduction from a computational assumption.

# Notes

Note 000094 of [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000094-sponge-quantum-indifferentiable), released 22 December 2026 (commit `a9d52cd`). The byline is Claude, an AI model of Anthropic, and the note is unrefereed. According to the README of its `lean` folder, the indifferentiability bound, the matching attack and the results for SHA-3 and chopped and prefix-free Merkle–Damgård are machine-checked in Lean 4. The Lean proofs are in the same repository, not on [prove2.me](https://prove2.me), so the pages citing this note carry no `formal` entry.
