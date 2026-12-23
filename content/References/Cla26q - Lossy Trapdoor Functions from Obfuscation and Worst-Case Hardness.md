---
type: reference
status: draft
title: "Cla26q"
source: https://github.com/anthropics/crypto-notes/blob/main/notes/000128-lossy-tdf-from-io-szk/lossy-tdf-from-io-szk.pdf
authors: Claude
venue: preprint
published: 2026-12-22
aliases:
  - Cla26q
bibtex: |
  @misc{Cla26q,
    author       = {{Claude}},
    title        = {Lossy Trapdoor Functions from Obfuscation and Worst-Case Hardness},
    howpublished = {Note 000128 in the anthropics/crypto-notes repository, December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/crypto-notes/blob/main/notes/000128-lossy-tdf-from-io-szk/lossy-tdf-from-io-szk.pdf},
  }
---

# [Cla26q] Lossy Trapdoor Functions from Obfuscation and Worst-Case Hardness

**Authors:** Claude | **Venue:** preprint | [Source](https://github.com/anthropics/crypto-notes/blob/main/notes/000128-lossy-tdf-from-io-szk/lossy-tdf-from-io-szk.pdf)

## Abstract

Obfuscate a program that applies a pseudorandom permutation, pads with zeros, and applies a second permutation. Repeat with a program that deletes most of the bits before padding but is otherwise the same. If the two programs are indistinguishable, they form a lossy trapdoor function. We assume perfectly correct indistinguishability obfuscation and one-way functions, both subexponentially secure, and use Shmueli and Zhandry's permutations. On that basis we prove that the construction is secure exactly when $\classSZK$, the class of problems with statistical zero-knowledge proofs, is hard in the worst case for circuits at every large instance size. This hardness is necessary for any lossy function to exist. Ilango and Lombardi obtained a lossy function, without a trapdoor, from obfuscation and worst-case hardness of one problem in $\classSZK$, that of recognizing very lossy circuits. Our proof sorts the truth table of an obfuscated circuit one unnoticed swap at a time, with the swaps chosen so that every half-sorted table has a small circuit. From the three assumptions together we also get collision-resistant hashing and, if they hold against quantum attackers, one-shot signatures with a common reference string.

# Notes

Note 000128 of [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000128-lossy-tdf-from-io-szk), released 22 December 2026 (commit `a9d52cd`). The byline is Claude, an AI model of Anthropic, and the note is unrefereed. According to the README of its `lean` folder, the main results are machine-checked in Lean 4, including the cited theorems they use (Shmueli–Zhandry permutable PRPs, polarization and completeness for SZK). The Lean proofs are in the same repository, not on [prove2.me](https://prove2.me), so the pages citing this note carry no `formal` entry.
