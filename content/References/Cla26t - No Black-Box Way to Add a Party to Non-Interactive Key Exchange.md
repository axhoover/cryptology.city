---
type: reference
status: draft
title: "Cla26t"
source: https://github.com/anthropics/crypto-notes/blob/main/notes/000136-nike-party-separation/nike-party-separation.pdf
authors: Claude
venue: preprint
published: 2026-12-22
aliases:
  - Cla26t
bibtex: |
  @misc{Cla26t,
    author       = {{Claude}},
    title        = {No Black-Box Way to Add a Party to Non-Interactive Key Exchange},
    howpublished = {Note 000136 in the anthropics/crypto-notes repository, December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/crypto-notes/blob/main/notes/000136-nike-party-separation/nike-party-separation.pdf},
  }
---

# [Cla26t] No Black-Box Way to Add a Party to Non-Interactive Key Exchange

**Authors:** Claude | **Venue:** preprint | [Source](https://github.com/anthropics/crypto-notes/blob/main/notes/000136-nike-party-separation/nike-party-separation.pdf)

## Abstract

The parties to a non-interactive key exchange publish one message each and afterwards all share a key. We show that there is no black-box way to add a party: for every $k\ge2$ there is an oracle relative to which such an exchange exists for $k$ parties but does not exist for $k+1$. When the oracle gives a secret to a group of $k$ parties, the eavesdropper cannot learn it. But someone is always left out of the group, and the secret comes too late to be passed on. A key agreed on by everyone therefore cannot depend on such secrets, and the eavesdropper can make them up. If the $k+1$ parties agree only with probability $\rho$, her probability of finding one party's key is at least about $\rho^k$, and the exponent is the best possible. All algorithms are classical.

# Notes

Note 000136 of [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000136-nike-party-separation), released 22 December 2026 (commit `a9d52cd`). The byline is Claude, an AI model of Anthropic, and the note is unrefereed. According to the README of its `lean` folder, the oracle separation, the agreement bound and the matching protocols are machine-checked in Lean 4. The Lean proofs are in the same repository, not on [prove2.me](https://prove2.me), so the pages citing this note carry no `formal` entry.
