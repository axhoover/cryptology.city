---
type: reduction
status: draft
title: "SH-QCOM ⇒ QCOM"
aliases: []
id: red-statistically-hiding-quantum-commitment-to-quantum-commitment
kind: implication
hypotheses: [statistically-hiding-quantum-commitment]
conclusion: quantum-commitment
class: fully-black-box
model: quantum
source: folklore
security-loss: "none: the scheme is unchanged"
rationale:
  class: "The construction is the identity on schemes, and the reduction forwards any adversary unchanged."
  model: "The schemes and the adversaries are quantum."
---

# SH-QCOM ⇒ QCOM

## Statement

Every [[quantum-commitment#statistically-hiding-quantum-commitments|statistically hiding quantum bit commitment]] is a [[quantum-commitment|quantum bit commitment]], with the same hiding and honest-binding advantages, since statistical hiding bounds the advantage of every distinguisher and in particular of every efficient one — folklore.
