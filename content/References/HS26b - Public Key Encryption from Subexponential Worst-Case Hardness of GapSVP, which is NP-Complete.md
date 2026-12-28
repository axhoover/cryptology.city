---
type: reference
status: stub
title: "HS26b"
source: https://arxiv.org/abs/2612.40922
authors: Isaac M Hair, Amit Sahai
venue: arXiv 2026
published: 2026-12-24
aliases:
  - HS26b
bibtex: |
  @misc{HS26b,
    author       = {Isaac M Hair and Amit Sahai},
    title        = {Public Key Encryption from Subexponential Worst-Case Hardness of $n^{1/2-\varepsilon}$-{GapSVP}, which is {NP}-Complete},
    howpublished = {arXiv:2612.40922},
    year         = {2026},
    url          = {https://arxiv.org/abs/2612.40922}
  }
---

# [HS26b] Public Key Encryption from Subexponential Worst-Case Hardness of $n^{1/2-\varepsilon}$-GapSVP, which is NP-Complete

**Authors:** Isaac M Hair, Amit Sahai | **Venue:** arXiv 2026 | [Source](https://arxiv.org/abs/2612.40922)

## Abstract

We base public-key encryption on the worst-case hardness of a natural NP-complete promise problem. The problem is $n^{1/2-\varepsilon}$-GapSVP in the Euclidean norm, where $n$ is the lattice rank and $0<\varepsilon<1/2$ is any fixed rational. We recently proved this problem NP-hard under deterministic polynomial-time reductions. Our encryption scheme is Regev's scheme with an exponential modulus, and it is perfectly correct. We prove that it is secure against polynomial-time adversaries provided that no classical randomized algorithm running in time $2^{n^{1/2+\varepsilon}(\ln n)^{C}}\mathsf{poly}(b)$ solves this problem with bounded error at infinitely many ranks, where $b$ is the input length and $C$ is an absolute constant. More generally, for every fixed rational $0<κ<1$, security follows from the hardness of $n^κ$-GapSVP for algorithms running in time $2^{n^{1-κ}(\ln n)^{C}}\mathsf{poly}(b)$. The main results of this paper were discovered by Codex / ChatGPT 6.3 Astra (Max Persistent) using harness components built in part for the UCLA Moonshot effort, in response to a long series of conversations with the authors. This manuscript is a preliminary draft; we have opted to share our result with the community as quickly as possible given the significance of the result, and we will revise the manuscript in the coming weeks. See the end of the introduction for a discussion.
