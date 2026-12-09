---
type: reference
status: stub
title: "KR01"
source: https://doi.org/10.1007/s001450010015
authors: Joe Kilian, Phillip Rogaway
venue: Journal of Cryptology 2001
published: 2001
aliases:
  - KR01
cryptobib_key: JC:KilRog01
---

# [KR01] How to Protect DES Against Exhaustive Key Search (an Analysis of DESX)

**Authors:** Joe Kilian, Phillip Rogaway | **Venue:** Journal of Cryptology 2001 | [Source](https://doi.org/10.1007/s001450010015)

## Abstract

The block cipher DESX is defined by $\mathrm{DESX}_{k.k1.k2}(x) = k2 \oplus \mathrm{DES}_k(k1 \oplus x)$, where $\oplus$ denotes bitwise exclusive-or. This construction was first suggested by Rivest as a computationally-cheap way to protect DES against exhaustive key-search attacks. This paper proves, in a formal model, that the DESX construction is sound. We show that, when $F$ is an idealized block cipher, $FX_{k.k1.k2}(x) = k2 \oplus F_k(k1 \oplus x)$ is substantially more resistant to key search than is $F$. In fact, our analysis says that $FX$ has an effective key length of at least $\kappa + n - 1 - \lg m$ bits, where $\kappa$ is the key length of $F$, $n$ is the block length, and $m$ bounds the number of $\langle x, FX_K(x)\rangle$ pairs the adversary can obtain.

# Notes

Journal version of [[KR96 - How to Protect DES Against Exhaustive Key Search|KR96]], which the title page calls an earlier version; the authors' copy is at https://web.cs.ucdavis.edu/~rogaway/papers/desx.pdf.
