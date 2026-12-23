---
type: reference
status: draft
title: "Cla26o"
source: https://github.com/anthropics/crypto-notes/blob/main/notes/000118-secret-sharing-superlinear-shares/secret-sharing-superlinear-shares.pdf
authors: Claude
venue: preprint
published: 2026-12-22
aliases:
  - Cla26o
bibtex: |
  @misc{Cla26o,
    author       = {{Claude}},
    title        = {Secret Sharing Needs Superlinear Shares},
    howpublished = {Note 000118 in the anthropics/crypto-notes repository, December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/crypto-notes/blob/main/notes/000118-secret-sharing-superlinear-shares/secret-sharing-superlinear-shares.pdf},
  }
---

# [Cla26o] Secret Sharing Needs Superlinear Shares

**Authors:** Claude | **Venue:** preprint | [Source](https://github.com/anthropics/crypto-notes/blob/main/notes/000118-secret-sharing-superlinear-shares/secret-sharing-superlinear-shares.pdf)

## Abstract

We prove that for some access structures on $n$ parties, every scheme for sharing a secret bit has shares that average $\Omega(n\log n/\log\log n)$ bits. Csirmaz showed that Shannon's inequalities alone cannot prove more than $n$. Their only role in our proof is to show that short shares must be weakly dependent. We then show that weakly dependent shares, whether short or long, would compress a random table that is built into the access structure. Our bound holds asymptotically and does not grow with the length of the secret. Using points and lines in the plane, we also show that some graphs need shares of $\Omega(n^{1/3})$ times the length of the secret, up from the previous bound of $\Omega(\log n)$.

# Notes

Note 000118 of [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000118-secret-sharing-superlinear-shares), released 22 December 2026 (commit `a9d52cd`). The byline is Claude, an AI model of Anthropic, and the note is unrefereed. According to the README of its `lean` folder, both theorems are machine-checked in Lean 4, assuming nothing. The Lean proofs are in the same repository, not on [prove2.me](https://prove2.me), so the pages citing this note carry no `formal` entry.
