---
type: reference
status: stub
title: "LPR13"
source: https://eprint.iacr.org/2013/293
authors: Vadim Lyubashevsky, Chris Peikert, Oded Regev
venue: EUROCRYPT 2013
published: 2013
aliases:
  - LPR13
cryptobib_key: EC:LyuPeiReg13
---

# [LPR13] A Toolkit for Ring-LWE Cryptography

**Authors:** Vadim Lyubashevsky, Chris Peikert, Oded Regev | **Venue:** EUROCRYPT 2013 | [Source](https://eprint.iacr.org/2013/293)

## Abstract

Recent advances in lattice cryptography, mainly stemming from the development of ring-based primitives such as ring-LWE, have made it possible to design cryptographic schemes whose efficiency is competitive with that of more traditional number-theoretic ones, along with entirely new applications like fully homomorphic encryption. Unfortunately, realizing the full potential of ring-based cryptography has so far been hindered by a lack of practical algorithms and analytical tools for working in this context. As a result, most previous works have focused on very special classes of rings such as power-of-two cyclotomics, which significantly restricts the possible applications.

We bridge this gap by introducing a toolkit of fast, modular algorithms and analytical techniques that can be used in a wide variety of ring-based cryptographic applications, particularly those built around ring-LWE. Our techniques yield applications that work in arbitrary cyclotomic rings, with no loss in their underlying worst-case hardness guarantees, and very little loss in computational efficiency, relative to power-of-two cyclotomics. To demonstrate the toolkit's applicability, we develop two illustrative applications: a public-key cryptosystem and a "somewhat homomorphic" symmetric-key cryptosystem, both of which work in arbitrary cyclotomics and have tight parameters.
