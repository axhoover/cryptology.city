---
type: reduction
status: draft
title: "Search planted clique ⇒ KE"
aliases: []
id: red-pc-search-all-sublinear-sizes-to-ke-cla26g
kind: implication
hypotheses: [pc-search-all-sublinear-sizes]
conclusion: ke
class: unstated
model: standard
source:
  - "[[Cla26g - Key Agreement from Planted Clique|Cla26g]]"
security-loss: ""
---

# Search planted clique ⇒ KE

## Statement

Suppose that [[planted-clique#search-planted-clique-at-every-size-below-the-square-root|search planted clique is hard]] at every size $o(\sqrt{N})$ against circuits, and let $\chi$ be a computable, non-decreasing, unbounded function on the positive integers. Then there is a uniform polynomial-time [[key-exchange|key-agreement]] protocol with at most $\chi(\secpar)$ messages, for security parameter $\secpar$, in which two parties agree on a bit with negligible error, and every polynomial-size circuit that sees the transcript has negligible advantage in guessing the bit — [[Cla26g - Key Agreement from Planted Clique|Cla26g]], Theorem 1.2. Independent copies give a longer key — [[Cla26g - Key Agreement from Planted Clique|Cla26g]].

## Notes

- Bob encodes his bit in a bias of the signed count of a small pattern in random matrices, which is cheap to bias and costly to compute, and over many messages Alice obtains a few numbers whose product is correlated with the bit; a harder pattern costs the parties more messages and the eavesdropper a larger exponent — [[Cla26g - Key Agreement from Planted Clique|Cla26g]].
- The assumption extends the planted clique conjecture up to $\sqrt{N}$, the security is superpolynomial by a narrow margin, and the constants are immense — [[Cla26g - Key Agreement from Planted Clique|Cla26g]]. A variant of the protocol is secure if tensor PCA is hard up to its threshold at every order — [[Cla26g - Key Agreement from Planted Clique|Cla26g]], Theorem 14.1.
- Public-key encryption from planted clique was previously known together with a second assumption ([[noisy-k-lin-and-pc-to-pke-ghjs25|Noisy k-LIN + PC ⇒ PKE]]) — [[GHJS25 - Public-Key Encryption from Planted Clique and Noisy k-LIN Over Expanders|GHJS25]].
