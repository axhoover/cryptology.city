---
type: reference
status: draft
title: "AK07"
source: https://arxiv.org/abs/quant-ph/0604056
authors: Scott Aaronson, Greg Kuperberg
venue: CCC 2007
published: 2006-04-10
aliases:
  - AK07
bibtex: |
  @article{AK07,
    author  = {Scott Aaronson and Greg Kuperberg},
    title   = {Quantum versus Classical Proofs and Advice},
    journal = {Theory of Computing},
    volume  = {3},
    pages   = {129--157},
    year    = {2007},
    note    = {Preliminary version in CCC 2007},
    url     = {https://arxiv.org/abs/quant-ph/0604056}
  }
---

# [AK07] Quantum versus Classical Proofs and Advice

**Authors:** Scott Aaronson, Greg Kuperberg | **Venue:** CCC 2007 | [Source](https://arxiv.org/abs/quant-ph/0604056)

## Abstract

This paper studies whether quantum proofs are more powerful than classical proofs, or in complexity terms, whether QMA=QCMA. We prove three results about this question. First, we give a "quantum oracle separation" between QMA and QCMA. More concretely, we show that any quantum algorithm needs $\Omega(\sqrt{2^n/(m+1)})$ queries to find an $n$-qubit "marked state" $\lvert\psi\rangle$, even if given an $m$-bit classical description of $\lvert\psi\rangle$ together with a quantum black box that recognizes $\lvert\psi\rangle$. Second, we give an explicit QCMA protocol that nearly achieves this lower bound. Third, we show that, in the one previously-known case where quantum proofs seemed to provide an exponential advantage, classical proofs are basically just as powerful. In particular, Watrous gave a QMA protocol for verifying non-membership in finite groups. Under plausible group-theoretic assumptions, we give a QCMA protocol for the same problem. Even with no assumptions, our protocol makes only polynomially many queries to the group oracle. We end with some conjectures about quantum versus classical oracles, and about the possibility of a classical oracle separation between QMA and QCMA.
