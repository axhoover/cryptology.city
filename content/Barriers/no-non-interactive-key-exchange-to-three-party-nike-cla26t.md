---
type: barrier
status: draft
title: "No relativizing reduction from NIKE to three-party NIKE"
aliases: []
id: bar-non-interactive-key-exchange-to-three-party-nike-cla26t
hypotheses: [non-interactive-key-exchange]
conclusion: three-party-nike
class: relativizing
consequences:
  - kind: contradiction
    target: ""
    class: relativizing
strength: unconditional
oracle: "an ideal two-party NIKE together with a PSPACE-complete language"
source:
  - "[[Cla26t - No Black-Box Way to Add a Party to Non-Interactive Key Exchange|Cla26t]]"
rationale:
  class: "Relative to the oracle two-party NIKE exists and three-party NIKE does not, so every construction and proof that relativizes, fully-black-box ones included, is ruled out."
---

# No relativizing reduction from NIKE to three-party NIKE

## Statement

For every integer $k \ge 2$ there is an oracle relative to which $k$-party [[non-interactive-key-exchange|non-interactive key exchange]] exists and $(k+1)$-party NIKE does not; the oracle is an ideal $k$-party NIKE together with a $\classPSPACE$-complete language, and all algorithms are classical — [[Cla26t - No Black-Box Way to Add a Party to Non-Interactive Key Exchange|Cla26t]], Theorem 1.1. For $k = 2$ there is no relativizing, and in particular no fully-black-box, construction of [[non-interactive-key-exchange#three-party-nike|three-party NIKE]] from two-party NIKE. The separation holds even if the new protocol has a common reference string, faces only a passive eavesdropper watching one execution, and the given scheme is secure when keys are reused — [[Cla26t - No Black-Box Way to Add a Party to Non-Interactive Key Exchange|Cla26t]].

## Notes

- A secret that the oracle gives to $k$ parties leaves one party out and arrives after the messages are sent, so a key agreed on by all $k+1$ parties cannot depend on it and the eavesdropper can make it up. If the $k+1$ parties agree with probability $\rho$, she finds one party's key with probability about $\rho^k$, and the exponent is optimal — [[Cla26t - No Black-Box Way to Add a Party to Non-Interactive Key Exchange|Cla26t]].
- Constructions that assume more structure get around the barrier: [[bilinear-map-assumptions|DBDH]] gives three-party NIKE ([[dbdh-to-three-party-nike-jou04|DBDH ⇒ three-party NIKE]]) — [[Jou04 - A One Round Protocol for Tripartite Diffie–Hellman|Jou04]], and so do iO and one-way functions for any number of parties ([[io-and-owf-to-multi-party-nike-bz14|iO + OWF ⇒ multi-party NIKE]]) — [[BZ14 - Multiparty Key Exchange, Efficient Traitor Tracing, and More from Indistinguishability Obfuscation|BZ14]].
