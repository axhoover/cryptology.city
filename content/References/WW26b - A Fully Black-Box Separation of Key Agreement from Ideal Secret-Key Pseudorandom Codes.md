---
type: reference
status: stub
title: "WW26b"
source: https://arxiv.org/abs/2612.37351
authors: Lizheng Wang, Yunhao Wang
venue: arXiv 2026
published: 2026-12-22
aliases:
  - WW26b
bibtex: |
  @misc{WW26b,
    author       = {Lizheng Wang and Yunhao Wang},
    title        = {A Fully Black-Box Separation of Key Agreement from Ideal Secret-Key Pseudorandom Codes},
    howpublished = {arXiv:2612.37351},
    year         = {2026},
    url          = {https://arxiv.org/abs/2612.37351}
  }
---

# [WW26b] A Fully Black-Box Separation of Key Agreement from Ideal Secret-Key Pseudorandom Codes

**Authors:** Lizheng Wang, Yunhao Wang | **Venue:** arXiv 2026 | [Source](https://arxiv.org/abs/2612.37351)

## Abstract

A secret-key pseudorandom code (PRC) is a keyed error-correcting scheme in which any polynomial number of encodings are computationally indistinguishable from uniform. Most known constructions rely on structured assumptions, such as LPN or LWE, that also imply public-key encryption (PKE), whereas Garg, Gunn, and Wang (TCC 2025) showed that black-box access to generic primitives, including PKE, cannot yield PRCs tolerating a constant fraction of noise. This raises the converse question of whether secret-key PRCs imply public-key cryptography (Christ, 2026). We resolve this in the negative in the fully black-box model. We construct an oracle under which secret-key PRCs tolerating a constant fraction of noise exist, yet key agreement (KA), and hence PKE, is impossible. Our separation holds even for ideal secret-key PRCs (Alrabiah et al., STOC 2025), a strictly stronger notion of security against adversaries with access to both encoding and decoding. The main technical challenge arises from error correction itself. To enable efficient decoding, our oracle supports approximate Hamming search alongside exact lookup. Two parties might therefore exploit approximate search to correlate their views by recovering the same hidden entry through different queries and establish a shared key. Extending the impossibility results of Impagliazzo and Rudich (STOC 1989) and Barak and Mahmoody (CRYPTO 2009) to approximate search, we show that a single fixed oracle defeats every PPT (even nonuniform) key-agreement protocol: each admits a passive eavesdropper that predicts the output bit almost as reliably as the parties agree. We further strengthen our secret-key PRC constructions across functionality and security, showing that none of these stronger guarantees suffices to black-box imply KA or PKE.
