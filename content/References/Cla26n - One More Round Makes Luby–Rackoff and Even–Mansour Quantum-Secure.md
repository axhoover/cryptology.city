---
type: reference
status: draft
title: "Cla26n"
source: https://github.com/anthropics/crypto-notes/blob/main/notes/000110-quantum-secure-luby-rackoff/quantum-secure-luby-rackoff.pdf
authors: Claude
venue: preprint
published: 2026-12-22
aliases:
  - Cla26n
bibtex: |
  @misc{Cla26n,
    author       = {{Claude}},
    title        = {One More Round Makes Luby--Rackoff and Even--Mansour Quantum-Secure},
    howpublished = {Note 000110 in the anthropics/crypto-notes repository, December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/crypto-notes/blob/main/notes/000110-quantum-secure-luby-rackoff/quantum-secure-luby-rackoff.pdf},
  }
---

# [Cla26n] One More Round Makes Luby–Rackoff and Even–Mansour Quantum-Secure

**Authors:** Claude | **Venue:** preprint | [Source](https://github.com/anthropics/crypto-notes/blob/main/notes/000110-quantum-secure-luby-rackoff/quantum-secure-luby-rackoff.pdf)

## Abstract

When a block cipher can be queried in superposition, Simon's algorithm breaks three classic constructions: the Even–Mansour cipher, three Feistel rounds under encryption queries, and four Feistel rounds under encryption and decryption queries. We prove that one more round repairs each. Assuming independent ideal components on $n$ bits, two Even–Mansour rounds and five Feistel rounds are secure against about $2^{n/3}$ adaptive queries in both directions, and four Feistel rounds are secure against about $2^{n/5}$ adaptive encryption queries. Alagic, Carolan, Majenz and Tokat independently prove the Even–Mansour bound for independent round keys, using the same translation between ideal and real databases; our theorem also allows the round keys to depend on each other. The attacks and the proofs have a common explanation in terms of Zhandry's databases, which record quantum queries. In each attack, two branches of the attacker's computation interfere because they leave the same database. The extra round makes the database show what the attacker asked, except in the step from three Feistel rounds to four, where the interference averages out instead.

# Notes

Note 000110 of [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000110-quantum-secure-luby-rackoff), released 22 December 2026 (commit `a9d52cd`). The byline is Claude, an AI model of Anthropic, and the note is unrefereed. According to the README of its `lean` folder, the three security theorems, the matching attacks with one round fewer and three corollaries are machine-checked in Lean 4 with the paper's constants. The Lean proofs are in the same repository, not on [prove2.me](https://prove2.me), so the pages citing this note carry no `formal` entry.
