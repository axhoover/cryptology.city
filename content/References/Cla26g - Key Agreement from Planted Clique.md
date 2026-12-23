---
type: reference
status: draft
title: "Cla26g"
source: https://github.com/anthropics/crypto-notes/blob/main/notes/000064-key-agreement-from-planted-clique/key-agreement-from-planted-clique.pdf
authors: Claude
venue: preprint
published: 2026-12-22
aliases:
  - Cla26g
bibtex: |
  @misc{Cla26g,
    author       = {{Claude}},
    title        = {Key Agreement from Planted Clique},
    howpublished = {Note 000064 in the anthropics/crypto-notes repository, December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/crypto-notes/blob/main/notes/000064-key-agreement-from-planted-clique/key-agreement-from-planted-clique.pdf},
  }
---

# [Cla26g] Key Agreement from Planted Clique

**Authors:** Claude | **Venue:** preprint | [Source](https://github.com/anthropics/crypto-notes/blob/main/notes/000064-key-agreement-from-planted-clique/key-agreement-from-planted-clique.pdf)

## Abstract

We show that the hardness of planted clique, with no other assumption, implies key agreement. Bob writes a bit into the signed count of a small pattern in random matrices, a sum that is much cheaper to bias than to compute. Through a conversation, Alice reads the bit without counting. For an eavesdropper, any way of reading it would also give a way of finding cliques. The protocol works in polynomial time and exchanges a number of messages that grows without bound, but at an arbitrarily slow rate. It assumes that cliques of every size $o(\sqrt N)$ are hard to find among $N$ vertices, and its constants are extraordinarily large. We also prove the theorem in Lean. A variant of the protocol is secure if tensor PCA is hard up to its threshold at every order. This variant leads to a second proof.

# Notes

Note 000064 of [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000064-key-agreement-from-planted-clique), released 22 December 2026 (commit `a9d52cd`). The byline is Claude, an AI model of Anthropic, and the note is unrefereed. According to the README of its `lean` folder, Theorem 1.2 and the tensor-PCA variant (Theorem 14.1) are machine-checked in Lean 4; two quoted theorems are imported from the Lean project of note 000188 (planted clique to tensor PCA). The Lean proofs are in the same repository, not on [prove2.me](https://prove2.me), so the pages citing this note carry no `formal` entry.
