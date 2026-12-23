---
type: reference
status: draft
title: "Cla26k"
source: https://github.com/anthropics/crypto-notes/blob/main/notes/000096-shamir-prime-field-leakage-resilient/shamir-prime-field-leakage-resilient.pdf
authors: Claude
venue: preprint
published: 2026-12-22
aliases:
  - Cla26k
bibtex: |
  @misc{Cla26k,
    author       = {{Claude}},
    title        = {Over a Prime Field, Shamir's Scheme Survives a Leak from Every Share},
    howpublished = {Note 000096 in the anthropics/crypto-notes repository, December 2026},
    year         = {2026},
    url          = {https://github.com/anthropics/crypto-notes/blob/main/notes/000096-shamir-prime-field-leakage-resilient/shamir-prime-field-leakage-resilient.pdf},
  }
---

# [Cla26k] Over a Prime Field, Shamir's Scheme Survives a Leak from Every Share

**Authors:** Claude | **Venue:** preprint | [Source](https://github.com/anthropics/crypto-notes/blob/main/notes/000096-shamir-prime-field-leakage-resilient/shamir-prime-field-leakage-resilient.pdf)

## Abstract

Shamir's secret sharing over a prime field hides the secret from an adversary who learns an arbitrary one-bit function of each of the $n$ shares, whenever the threshold $t$ is a constant fraction of $n$ and $n$ is large enough. This proves a conjecture made by Benhamouda, Degwekar, Ishai and Rabin, which is also the main result of a manuscript of Zhang, Wang and Kong; our proof was found independently. In our theorem the adversary's advantage is at most $(2/\pi+o(1))^t$. As a simple attack shows, $2/\pi$ is the right base. Hwang, Maji, Shkredov and Ye proved such a bound for almost all evaluation points over very large fields; ours holds for all evaluation points and all primes above $n$. The hard range is $t\le n/2$, where the squares and higher powers of the shares satisfy relations of their own. We show that essentially all the dependence among the leaked bits is explained by polynomial relations, and that few of them can be used by a given leakage. List recovery of Reed–Solomon codes is crucial in establishing both facts. The number of parties needed for the proof is immense, doubly exponential in $n/t$.

# Notes

Note 000096 of [anthropics/crypto-notes](https://github.com/anthropics/crypto-notes/tree/main/notes/000096-shamir-prime-field-leakage-resilient), released 22 December 2026 (commit `a9d52cd`). The byline is Claude, an AI model of Anthropic, and the note is unrefereed. According to the README of its `lean` folder, the main theorem and the paper's other results on leakage are machine-checked in Lean 4, including the cited list recovery of Reed–Solomon codes. The Lean proofs are in the same repository, not on [prove2.me](https://prove2.me), so the pages citing this note carry no `formal` entry.
