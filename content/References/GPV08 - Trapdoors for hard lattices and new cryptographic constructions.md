---
type: reference
status: draft
title: "GPV08"
source: https://eprint.iacr.org/2007/432
authors: Craig Gentry, Chris Peikert, Vinod Vaikuntanathan
venue: STOC 2008
published: 2008-05-01
aliases:
  - GPV08
cryptobib_key: STOC:GenPeiVai08
---

# [GPV08] Trapdoors for Hard Lattices and New Cryptographic Constructions

**Authors:** Craig Gentry, Chris Peikert, Vinod Vaikuntanathan | **Venue:** STOC 2008 | [Source](https://eprint.iacr.org/2007/432)

## Abstract

We show how to construct a variety of "trapdoor" cryptographic tools assuming the worst-case hardness of standard lattice problems (such as approximating the length of the shortest nonzero vector to within certain polynomial factors). Our contributions include a new notion of _preimage sampleable_ functions, simple and efficient "hash-and-sign" digital signature schemes, and identity-based encryption.

A core technical component of our constructions is an efficient algorithm that, given a basis of an arbitrary lattice, samples lattice points from a _discrete Gaussian_ probability distribution whose standard deviation is essentially the length of the longest Gram-Schmidt vector of the basis. A crucial security property is that the output distribution of the algorithm is oblivious to the particular geometry of the given basis.

# Notes

- The abstract is that of ePrint 2007/432 as revised on 2010-06-17; the STOC 2008 abstract may differ.
