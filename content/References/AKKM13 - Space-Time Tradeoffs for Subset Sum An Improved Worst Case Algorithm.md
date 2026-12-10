---
type: reference
status: stub
title: "AKKM13"
source: https://arxiv.org/abs/1303.0609
authors: Per Austrin, Petteri Kaski, Mikko Koivisto, Jussi Määttä
venue: ICALP 2013
published: 2013
aliases:
  - AKKM13
cryptobib_key: ICALP:AKKM13
---

# [AKKM13] Space-Time Tradeoffs for Subset Sum: An Improved Worst Case Algorithm

**Authors:** Per Austrin, Petteri Kaski, Mikko Koivisto, Jussi Määttä | **Venue:** ICALP 2013 | [Source](https://arxiv.org/abs/1303.0609)

## Abstract

The technique of Schroeppel and Shamir (SICOMP, 1981) has long been the most efficient way to trade space against time for the SUBSET SUM problem. In the random-instance setting, however, improved tradeoffs exist. In particular, the recently discovered dissection method of Dinur et al. (CRYPTO 2012) yields a significantly improved space–time tradeoff curve for instances with strong randomness properties. Our main result is that these strong randomness assumptions can be removed, obtaining the same space–time tradeoffs in the worst case. We also show that for small space usage the dissection algorithm can be almost fully parallelized. Our strategy for dealing with arbitrary instances is to instead inject the randomness into the dissection process itself by working over a carefully selected but random composite modulus, and to introduce explicit space–time controls into the algorithm by means of a "bailout mechanism".
