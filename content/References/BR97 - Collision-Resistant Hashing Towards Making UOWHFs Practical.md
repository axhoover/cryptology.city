---
type: reference
status: stub
title: "BR97"
source: https://eprint.iacr.org/1997/009
authors: Mihir Bellare, Phillip Rogaway
venue: CRYPTO 1997
published: 1997
aliases:
  - BR97
cryptobib_key: C:BelRog97
---

# [BR97] Collision-Resistant Hashing: Towards Making UOWHFs Practical

**Authors:** Mihir Bellare, Phillip Rogaway | **Venue:** CRYPTO 1997 | [Source](https://eprint.iacr.org/1997/009)

## Abstract

Recent attacks on the cryptographic hash functions MD4 and MD5 make it clear that (strong) collision-resistance is a hard-to-achieve goal. We look towards a weaker notion, the _universal one-way hash functions_ (UOWHFs) of Naor and Yung, and investigate their practical potential. The goal is to build UOWHFs not based on number theoretic assumptions, but from the primitives underlying current cryptographic hash functions like MD5 and SHA. Pursuing this goal leads us to new questions. The main one is how to extend a compression function to a full-fledged hash function in this new setting. We show that the classic Merkle-Damgard method used in the standard setting fails for these weaker kinds of hash functions, and we present some new methods that work. Our main construction is the "XOR tree." We also consider the problem of input length-variability and present a general solution.

# Notes

The [full version](https://cseweb.ucsd.edu/~mihir/papers/tcr-hash.pdf), dated July 17, 1997, is on Bellare's web page; its Section 7 and Theorem 7.1 treat signing with a target-collision-resistant hash family.
