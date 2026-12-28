---
type: reference
status: stub
title: "WW26"
source: https://eprint.iacr.org/2026/3383
authors: Brent Waters, David J. Wu
venue: ePrint 2026
published: 2026-12-15
aliases:
  - WW26
bibtex: |
  @misc{WW26,
    author       = {Brent Waters and David J. Wu},
    title        = {Broadcast Encryption from Plain Learning with Errors},
    howpublished = {Cryptology ePrint Archive, Paper 2026/3383},
    year         = {2026},
    url          = {https://eprint.iacr.org/2026/3383}
  }
---

# [WW26] Broadcast Encryption from Plain Learning with Errors

**Authors:** Brent Waters, David J. Wu | **Venue:** ePrint 2026 | [Source](https://eprint.iacr.org/2026/3383)

## Abstract

A long-standing open problem in lattice-based cryptography is constructing broadcast encryption from the plain learning with errors (LWE) assumption. In this work, we give the first such scheme from LWE. To encrypt to a set of users $S$, ciphertexts in our scheme have size $\sqrt{|S|} \cdot \mathsf{poly}(\lambda)$, where $\lambda$ is the security parameter. In fact, we achieve the more general notion of flexible (or distributed) broadcast encryption where users can choose their own keys without relying on a trusted authority. Moreover, our scheme is setup-free in that the public parameters just consist of the lattice parameters (which can be derived as a deterministic function of the security parameter). There is no trusted sampling of a random/structured string. We achieve adaptive security from the polynomial hardness of LWE with a polynomial modulus-to-noise ratio. This is the first broadcast encryption scheme (of any type) from standard lattice assumptions as well as the first based on a standard post-quantum hardness assumption.

Statement on AI use: An initial version of the main broadcast encryption scheme was discovered via an interaction with GPT-6.3 Astra. The authors then simplified the scheme, developed the extension to adaptive security (in the setup-free model), and rewrote major sections of the paper to better convey the ideas. We refer to the end of Section 1 for more details.
