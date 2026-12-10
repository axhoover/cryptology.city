---
type: reference
status: draft
title: "BDE+11"
source: https://eprint.iacr.org/2011/191
authors: Johannes Buchmann, Erik Dahmen, Sarah Ereth, Andreas Hülsing, Markus Rückert
venue: AFRICACRYPT 2011
published: 2011
aliases:
  - BDE+11
cryptobib_key: AFRICACRYPT:BDEHR11
---

# [BDE+11] On the Security of the Winternitz One-Time Signature Scheme

**Authors:** Johannes Buchmann, Erik Dahmen, Sarah Ereth, Andreas Hülsing, Markus Rückert | **Venue:** AFRICACRYPT 2011 | [Source](https://eprint.iacr.org/2011/191)

## Abstract

We show that the Winternitz one-time signature scheme is existentially unforgeable under adaptive chosen message attacks when instantiated with a family of pseudo random functions. Compared to previous results, which require a collision resistant hash function, our result provides significantly smaller signatures at the same security level. We also consider security in the strong sense and show that the Winternitz one-time signature scheme is strongly unforgeable assuming additional properties of the pseudo random function. In this context we formally define several key-based security notions for function families and investigate their relation to pseudorandomness. All our reductions are exact and in the standard model and can directly be used to estimate the output length of the hash function required to meet a certain security level.

# Notes

AFRICACRYPT 2011, LNCS 6737, pages 363–378. ePrint 2011/191 is the full version; section numbers cited on this wiki follow the full version on [Hülsing's page](https://huelsing.net/wordpress/wp-content/uploads/2013/05/winterleak.pdf).

The ePrint page carries the authors' note: "Eprint report 2017/938 reports a flaw in the security reduction of the proposed construction as well as an issue with the estimation of the exact security which we can confirm. As stated in the report, this flaw does not concern any other variants of WOTS. As we do not see any straight forward way to fix this we suggest to not use the scheme proposed in this work anymore but to use WOTS+." Report 2017/938 is Lafrance and Menezes, [On the security of the WOTS-PRF signature scheme](https://eprint.iacr.org/2017/938).
