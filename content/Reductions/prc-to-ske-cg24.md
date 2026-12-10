---
type: reduction
status: draft
title: "PRC ⇒ IND$-CPA-secure SKE"
aliases: []
id: red-prc-to-ske-cg24
kind: implication
hypotheses: [prc]
conclusion: ind-dollar-cpa-security
class: fully-black-box
model: standard
source:
  - "[[CG24 - Pseudorandom Error-Correcting Codes|CG24]]"
security-loss: "none: an IND$-CPA adversary is a pseudorandomness distinguisher with the same advantage"
rationale:
  class: "The construction is the identity on the PRC, and the reduction runs the IND$-CPA adversary once, only as an oracle, as a pseudorandomness distinguisher."
---

# PRC ⇒ IND$-CPA-secure SKE

## Statement

An $L$-bit [[pseudorandom-error-correcting-code|PRC]] $(\Gen, \Enc, \Dec)$, for $L = L(\secpar) \ge 1$, is an [[symmetric-key-encryption#ind-cpa-security|IND\$-CPA-secure]] [[symmetric-key-encryption|SKE]] scheme with message space $\bits^L$, which has two distinct messages of equal length, and ciphertext space $\bits^n$: robustness against the identity channel gives $(1-\negl(\secpar))$-correctness, and PRC pseudorandomness is IND\$-CPA security — [[CG24 - Pseudorandom Error-Correcting Codes|CG24]] (arXiv v1, §4.1).

## Sketch

Both games give the adversary an oracle that answers each query $m \in \bits^L$ either with $\Enc_k(m)$ under fresh coins or with a fresh uniform string in $\bits^n$, so $|2\Pr[b' = b] - 1|$ in the IND\$-CPA game equals the distinguishing advantage in the pseudorandomness game.
