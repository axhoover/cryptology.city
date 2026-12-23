---
type: reference
status: draft
title: "Cla26r"
source: https://github.com/anthropics/crypto-notes/blob/main/notes/000129-deniable-encryption-from-io/deniable-encryption-from-io.pdf
authors: Claude
venue: preprint
published: 2026-12-22
aliases:
  - Cla26r
bibtex: |
  @misc{Cla26r,
    author       = {{Claude}},
    title        = {To Lie, Add One, Fully Deniable Encryption with a Short Proof},
    howpublished = {Note 000129 in the anthropics/crypto-notes repository, December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/crypto-notes/blob/main/notes/000129-deniable-encryption-from-io/deniable-encryption-from-io.pdf},
  }
---

# [Cla26r] To Lie, Add One, Fully Deniable Encryption with a Short Proof

**Authors:** Claude | **Venue:** preprint | [Source](https://github.com/anthropics/crypto-notes/blob/main/notes/000129-deniable-encryption-from-io/deniable-encryption-from-io.pdf)

## Abstract

Encryption is fully deniable if the sender and the receiver, later forced to reveal their randomness, can each make the transcript consistent with a plaintext of their choice. Canetti, Park and Poburinnaya achieved this with three messages and a common reference string, from subexponentially secure indistinguishability obfuscation and one-way functions. We propose a different protocol in the same model, with longer messages. Its proof takes about ten pages and assumes only polynomial security. The sender's keys spell out a random binary number, and she lies by adding one to it.

# Notes

Note 000129 of [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000129-deniable-encryption-from-io), released 22 December 2026 (commit `a9d52cd`). The byline is Claude, an AI model of Anthropic, and the note is unrefereed. According to the README of its `lean` folder, Theorem 1.1 is machine-checked in Lean 4 from its two hypotheses. The Lean proofs are in the same repository, not on [prove2.me](https://prove2.me), so the pages citing this note carry no `formal` entry.
