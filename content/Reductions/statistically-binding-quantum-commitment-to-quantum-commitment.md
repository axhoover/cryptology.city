---
type: reduction
status: draft
title: "SB-QCOM ⇒ QCOM"
aliases: []
id: red-statistically-binding-quantum-commitment-to-quantum-commitment
kind: implication
hypotheses: [statistically-binding-quantum-commitment]
conclusion: quantum-commitment
class: fully-black-box
model: quantum
source: folklore
security-loss: "none: the scheme is unchanged"
rationale:
  class: "The construction is the identity on schemes, and the reduction forwards any adversary unchanged."
  model: "The schemes and the adversaries are quantum."
---

# SB-QCOM ⇒ QCOM

## Statement

Every [[quantum-commitment#statistically-binding-quantum-commitments|statistically binding quantum bit commitment]] is a [[quantum-commitment|quantum bit commitment]], with the same hiding and honest-binding advantages, since statistical honest binding bounds the advantage of every honest-binding adversary and in particular of every efficient one — folklore.
